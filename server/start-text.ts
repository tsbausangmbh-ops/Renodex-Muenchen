// Nr. 3003 (18.12.2026): jede Seite aus der Sitemap liefert den gerenderten Seitentext schon im HTML, auch ohne Bot-Kennung.
// Der Text stammt vom eigenen Prerender und steht in #root; React ersetzt ihn beim Laden. Fällt der Prerender aus, bleibt alles wie bisher.
import type { Express } from "express";

const PRERENDER = process.env.START_TEXT_PRERENDER || "http://187.127.70.129:3033/render?url=";
const ALLE_MS = 60 * 60 * 1000;

// Inhalt von <div id="root">…</div>: [Anfang, Ende] oder null
function rootBereich(html: string): [number, number] | null {
  const a = html.indexOf('<div id="root"');
  if (a < 0) return null;
  const start = html.indexOf(">", a) + 1;
  const re = /<script\b[\s\S]*?<\/script>|<!--[\s\S]*?-->|<(\/?)div\b[^>]*>/gi;
  re.lastIndex = start;
  let tiefe = 1;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    if (m[1] === undefined) continue;
    tiefe += m[1] ? -1 : 1;
    if (!tiefe) return [start, m.index];
  }
  return null;
}

// Dialoge (Cookie-Banner) gehören nicht in den Vorab-Text, sie würden bei Wiederkehrern kurz aufblitzen.
function ohneDialoge(h: string): string {
  const auf = /<div\b[^>]*(?:role="(?:alert)?dialog"|class="[^"]*(?:cookie[-_]?(?:banner|consent)|\bfixed (?:inset-0|bottom-0)\b))[^>]*>/i;
  let m: RegExpExecArray | null;
  while ((m = auf.exec(h))) {
    const re = /<(\/?)div\b[^>]*>/gi;
    re.lastIndex = m.index + m[0].length;
    let tiefe = 1;
    let n: RegExpExecArray | null = null;
    while (tiefe && (n = re.exec(h))) tiefe += n[1] ? -1 : 1;
    if (tiefe || !n) break;
    h = h.slice(0, m.index) + h.slice(re.lastIndex);
  }
  return h;
}

const textLaenge = (h: string) =>
  h.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().length;

export function mitStartText(shell: string, gerendert: string): string {
  const ziel = rootBereich(shell);
  const quelle = rootBereich(gerendert);
  if (!ziel || !quelle) return shell;
  const inhalt = ohneDialoge(gerendert.slice(quelle[0], quelle[1]).replace(/<script\b[\s\S]*?<\/script>/gi, ""));
  if (!/<h1[\s>]/i.test(inhalt) || textLaenge(inhalt) <= textLaenge(shell.slice(ziel[0], ziel[1]))) return shell;
  return shell.slice(0, ziel[0]) + inhalt + shell.slice(ziel[1]);
}

// Pfade der Website aus ihrer Sitemap (auch Sitemap-Index), genau so geschrieben wie dort (mit oder ohne "/")
export async function sitemapPfade(seite: string): Promise<string[]> {
  const basis = seite.replace(/\/+$/, "");
  const offen = [basis + "/sitemap.xml"];
  const gesehen = new Set<string>();
  const pfade = new Map<string, string>([["/", "/"]]);
  while (offen.length && gesehen.size < 50) {
    const u = offen.pop()!;
    if (gesehen.has(u)) continue;
    gesehen.add(u);
    const xml = await (await fetch(u, { headers: { "User-Agent": "StartText/1.0" }, signal: AbortSignal.timeout(30000) })).text();
    for (const m of Array.from(xml.matchAll(/<loc>\s*([^<]*?)\s*<\/loc>/g))) {
      const z = new URL(m[1].replace(/&amp;/g, "&"));
      if (z.pathname.endsWith(".xml")) offen.push(basis + z.pathname);
      else pfade.set(schluessel(z.pathname), z.pathname);
    }
  }
  return Array.from(pfade.values());
}

export function schluessel(pfad: string): string {
  let p = pfad;
  try { p = decodeURIComponent(pfad); } catch { /* bleibt roh */ }
  return p.replace(/\/+$/, "") || "/";
}

// Gerenderter Inhalt einer Seite als <div id="root">…</div>
export async function gerenderterInhalt(seite: string, pfad: string, warten = 60000): Promise<string> {
  const ziel = new URL(pfad, seite).href;
  const r = await fetch(PRERENDER + encodeURIComponent(ziel), { headers: { "User-Agent": "StartText/1.0" }, signal: AbortSignal.timeout(warten) });
  if (!r.ok) throw new Error("Status " + r.status);
  const html = await r.text();
  const b = rootBereich(html);
  if (!b) throw new Error("kein root");
  // Ohne H1 ist die Seite nicht fertig gerendert (z. B. Prerender arbeitet sie gerade): später erneut holen
  if (!/<h1[\s>]/i.test(html.slice(b[0], b[1]))) throw new Error("ohne H1");
  return '<div id="root">' + html.slice(b[0], b[1]) + "</div>";
}

export function startText(app: Express, seite: string): void {
  const inhalte = new Map<string, string>(); // Sitemap-Pfade und intern verlinkte Seiten
  const bekannt = new Set<string>(); // alle Pfade, auch die noch nicht geladenen
  const fuellen = async () => {
    let fehler = 0;
    try {
      const ausSitemap = await sitemapPfade(seite);
      const offen = ausSitemap.slice();
      const gesehen = new Set<string>(offen.map(schluessel));
      gesehen.forEach((k) => bekannt.add(k));
      // vier Abrufe gleichzeitig; verlinkte Seiten kommen hinten an die Liste
      let naechste = 0;
      let laufend = 0;
      await new Promise<void>((fertig) => {
        const weiter = () => {
          while (laufend < 4 && naechste < offen.length && naechste < 800) {
            const i = naechste++;
            const pfad = offen[i];
            laufend++;
            gerenderterInhalt(seite, pfad)
              .then((inhalt) => {
                inhalte.set(schluessel(pfad), inhalt);
                // Verlinkte Seiten, die nicht in der Sitemap stehen (Impressum, AGB …), auch aufnehmen
                for (const m of Array.from(inhalt.matchAll(/<a\b[^>]*\bhref="(\/(?!\/)[^"#?]*)/g))) {
                  const z = m[1];
                  if (/\.(jpe?g|png|webp|pdf|svg|xml|txt|ico)$/i.test(z) || /^\/api\//.test(z) || gesehen.has(schluessel(z))) continue;
                  gesehen.add(schluessel(z));
                  bekannt.add(schluessel(z));
                  offen.push(z);
                }
              })
              .catch((e) => {
                fehler++;
                console.error("[StartText]", seite, pfad, e);
              })
              .finally(() => {
                laufend--;
                weiter();
              });
          }
          if (!laufend) fertig();
        };
        weiter();
      });
    } catch (e) {
      console.error("[StartText]", seite, "Sitemap", e);
    }
    console.log("[StartText]", seite, inhalte.size, "Seiten mit Text,", fehler, "Fehler");
    setTimeout(fuellen, inhalte.size && !fehler ? ALLE_MS : 5 * 60 * 1000).unref();
  };
  setTimeout(fuellen, 3000).unref();
  app.use(async (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    const k = schluessel(req.path);
    let inhalt = inhalte.get(k);
    // Noch nicht geladen (kurz nach dem Neustart): jetzt holen. Der Prerender selbst ist ausgenommen.
    if (!inhalt && bekannt.has(k) && !/Prerender|StartText/i.test(String(req.headers["user-agent"] || ""))) {
      try {
        inhalt = await gerenderterInhalt(seite, req.path, 5000);
        inhalte.set(k, inhalt);
      } catch (e) {
        console.error("[StartText]", seite, req.path, e);
      }
    }
    if (!inhalt) return next();
    const senden = res.send.bind(res);
    res.send = (body: any) =>
      senden(typeof body === "string" && res.statusCode === 200 ? mitStartText(body, inhalt) : body);
    next();
  });
}
