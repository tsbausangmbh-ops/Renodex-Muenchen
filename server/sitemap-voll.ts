// geo-sitemap.xml (GEO) und ai-sitemap.xml (KI) enthalten immer alle Seiten der sitemap.xml (Nr. 3003).
// Die vorhandenen Einträge bleiben, fehlende Seiten kommen dazu. Schlägt etwas fehl, wird die alte Datei geliefert.
import type { Express } from "express";

const ROH = "x-sitemap-roh"; // eigener Abruf der unveränderten Datei
const EINE_STUNDE = 60 * 60 * 1000;

async function lies(url: string): Promise<string> {
  const r = await fetch(url, { headers: { "User-Agent": "SitemapVoll/1.0", [ROH]: "1" }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error("Status " + r.status + " " + url);
  return r.text();
}

const adressen = (xml: string) => Array.from(xml.matchAll(/<loc>\s*([^<\s]+)/g)).map((m) => m[1]);
const gleich = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

async function alleSeiten(basis: string): Promise<string[]> {
  const haupt = await lies(basis + "/sitemap.xml");
  if (!haupt.includes("<sitemapindex")) return adressen(haupt);
  const teile = await Promise.all(adressen(haupt).map((u) => lies(u)));
  return teile.flatMap(adressen);
}

export function sitemapsAngleichen(app: Express, seite: string): void {
  const basis = seite.replace(/\/+$/, "");
  const merker = new Map<string, { bis: number; xml: string }>();
  app.use(async (req, res, next) => {
    if ((req.path !== "/geo-sitemap.xml" && req.path !== "/ai-sitemap.xml") || req.headers[ROH]) return next();
    try {
      let e = merker.get(req.path);
      if (!e || e.bis < Date.now()) {
        const [alt, alle] = await Promise.all([lies(basis + req.path), alleSeiten(basis)]);
        if (!alt.includes("</urlset>")) return next();
        const da = new Set(adressen(alt).map(gleich));
        const fehlt = alle.filter((u) => !da.has(gleich(u)));
        e = { bis: Date.now() + EINE_STUNDE, xml: alt.replace("</urlset>", fehlt.map((u) => "  <url><loc>" + u + "</loc></url>\n").join("") + "</urlset>") };
        merker.set(req.path, e);
      }
      res.type("application/xml").send(e.xml);
    } catch (err) {
      console.error("[SitemapVoll]", req.path, err);
      next();
    }
  });
}
