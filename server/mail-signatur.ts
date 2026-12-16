// ⛔ ERZEUGT von /root/projekte/technik-websites/websites/webseiten/mail_signatur_erzeugen.py aus email/mail_entwurf.py
// (FIRMEN_SIGNATUR["renodex"]). Nicht von Hand ändern: Anschrift, Telefon und Pflichtangaben stehen nur
// dort. Stand der Quelle: 181a14c6921d
import fs from "fs";
import path from "path";

export const SIGNATUR = {
  "marke": "renodex",
  "sprache": "de",
  "name": [
    "Ihr Renodex Team"
  ],
  "firma": "Renodex München",
  "adresse": [
    "Renodex UG (haftungsbeschränkt)",
    "Tal 44",
    "80331 München"
  ],
  "telefon": "+49 89 381684766",
  "email": "info@renodex.de",
  "web": "https://renodex.de",
  "datenschutz": "https://renodex.de/datenschutz",
  "pflichtangaben": [
    "Zuständiges Amtsgericht: München",
    "Sitz der Gesellschaft: München",
    "Geschäftsführer: Robert-Daniel Bucur",
    "Registernummer: HRB 308842",
    "Steuernummer: 27/138/05593"
  ],
  "sprachen": {
    "de": {
      "gruss": "Mit freundlichen Grüßen",
      "tel": "Tel:",
      "mail": "E-Mail:",
      "web": "Web:",
      "datenschutz": "Datenschutz:"
    },
    "hr": {
      "gruss": "S poštovanjem",
      "tel": "Tel:",
      "mail": "E-pošta:",
      "web": "Web:",
      "datenschutz": "Zaštita podataka:"
    },
    "tr": {
      "gruss": "Saygılarımla",
      "tel": "Tel:",
      "mail": "E-posta:",
      "web": "Web:",
      "datenschutz": "Gizlilik Politikası:"
    },
    "es": {
      "gruss": "Un cordial saludo",
      "tel": "Tel:",
      "mail": "Correo:",
      "web": "Web:",
      "datenschutz": "Protección de datos:"
    },
    "ro": {
      "gruss": "Cu stimă",
      "tel": "Tel:",
      "mail": "E-mail:",
      "web": "Web:",
      "datenschutz": "Protecția datelor:"
    },
    "en": {
      "gruss": "Kind regards,",
      "tel": "Phone:",
      "mail": "Email:",
      "web": "Web:",
      "datenschutz": "Privacy policy:"
    },
    "ru": {
      "gruss": "С уважением",
      "tel": "Тел.:",
      "mail": "Эл. почта:",
      "web": "Сайт:",
      "datenschutz": "Защита данных:"
    },
    "uk": {
      "gruss": "З повагою",
      "tel": "Тел.:",
      "mail": "Ел. пошта:",
      "web": "Сайт:",
      "datenschutz": "Захист даних:"
    },
    "zh": {
      "gruss": "此致 敬礼",
      "tel": "电话：",
      "mail": "电子邮件：",
      "web": "网站：",
      "datenschutz": "隐私政策："
    },
    "ar": {
      "gruss": "مع أطيب التحيات",
      "tel": "الهاتف:",
      "mail": "البريد الإلكتروني:",
      "web": "الموقع الإلكتروني:",
      "datenschutz": "حماية البيانات:"
    }
  },
  "logoDatei": "logo-mail.png",
  "logoCid": "renodexlogo",
  "logoBreite": 60,
  "logoHoehe": 50
} as const;

const esc = (wert: string): string =>
  wert.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Gruß und Beschriftungen einer Sprache; unbekannte oder fehlende Angabe = Sprache der Marke. */
function worte(lang?: string) {
  const alle = SIGNATUR.sprachen as Record<string, { gruss: string; tel: string; mail: string; web: string; datenschutz: string }>;
  return (lang && alle[lang]) || alle[SIGNATUR.sprache] || alle["de"];
}

/**
 * Schluss jeder Kunden-Mail als Text: Gruß, Name, Firma, Anschrift, Kontakt, Pflichtangaben.
 * `lang`: Sprache der Mail, wenn die Website mehrsprachig schreibt. `name`: Team-Zeile(n) in dieser Sprache.
 */
export function signaturText(lang?: string, name?: string[]): string {
  const s = SIGNATUR;
  const w = worte(lang);
  const kontakt = [
    s.telefon ? `${w.tel} ${s.telefon}` : "",
    s.email ? `${w.mail} ${s.email}` : "",
    s.web ? `${w.web} ${s.web}` : "",
    s.datenschutz ? `${w.datenschutz} ${s.datenschutz}` : "",
  ].filter(Boolean);
  return [
    w.gruss,
    ...(name ?? s.name),
    "",
    "_______________________",
    "",
    s.firma,
    ...s.adresse,
    "",
    ...kontakt,
    ...(s.pflichtangaben.length ? ["", ...s.pflichtangaben] : []),
  ].join("\n");
}

/** Derselbe Schluss als HTML: Aptos 10 pt an jedem Knoten, Trennlinie, Logo, Firmenblock. */
export function signaturHtml(lang?: string, name?: string[]): string {
  const s = SIGNATUR;
  // 17.10.2026 (Betreiber: „signatur ist zu nah aneinander“ · „inkl bild mit abstand logo“ · „passend zu
  // aptos 10“ · „soll mit der einstellung der emails gleich sein“): Aufbau, Schrift und Abstände sind jetzt
  // dieselben wie in der Signatur der Mail-Entwürfe (email/mail_entwurf.py `_text_zu_html`): Aptos 10 pt,
  // schwarz, Zeilenhöhe 1.4, Trennlinie als Unterstriche, Logo 0.677 × 0.375 in, Firma und Anschrift fett,
  // je eine Leerzeile vor Kontakt und Pflichtangaben. Vorher: eigene Farben (#222/#555), 9 pt, kaum Abstand.
  const stil = 'font-family:Aptos,sans-serif;font-size:10pt;color:#000;line-height:1.4';
  const w = worte(lang);
  // Nr. 1937 (Betreiber 04.11.2026: „Firmenname fett, drunter normal“ · „dazu Tel: usw immer fett“): wie die Entwürfe,
  // Bezeichnung fett, Wert normal; beide escaped
  const kontakt = [
    s.telefon ? `<b>${esc(w.tel)}</b> ${esc(s.telefon)}` : "",
    s.email ? `<b>${esc(w.mail)}</b> ${esc(s.email)}` : "",
    s.web ? `<b>${esc(w.web)}</b> ${esc(s.web)}` : "",
    s.datenschutz ? `<b>${esc(w.datenschutz)}</b> ${esc(s.datenschutz)}` : "",
  ].filter(Boolean);
  const logo = signaturLogoPfad()
    ? `<p style="${stil};margin:6px 0"><img src="cid:${s.logoCid}" width="${s.logoBreite}" height="${s.logoHoehe}" alt="${esc(s.firma)}" style="width:0.677in;height:0.375in;border:0;display:block;"></p><br>`
    : "";
  const bloecke = [
    [`<b>${esc(s.firma)}</b>`, ...s.adresse.map(esc)].join("<br>"),
    kontakt.join("<br>"),
    // Nr. 1937 („immer die vorderen bis : immer fett“ · „Rest normal dahinter“): wie die Entwürfe
    s.pflichtangaben.map((z) => { const i = z.indexOf(":"); return i > 0 && i <= 60
      ? `<b>${esc(z.slice(0, i + 1))}</b>${esc(z.slice(i + 1))}` : esc(z); }).join("<br>"),
  ].filter(Boolean);
  return [
    `<div style="${stil};margin-top:14px">`,
    [`<b>${esc(w.gruss)}</b>`, ...(name ?? s.name).map(esc)].join("<br>"),   // Nr. 1937: Gruß fett
    `</div>`,
    `<p style="${stil};margin:6px 0">_______________________</p>`,
    logo,
    `<p style="${stil};margin:0">${bloecke.join("<br><br>")}</p>`,
  ].join("");
}

/** Das Logo liegt im Container nur unter dist/public; lokal unter client/public. Zur Laufzeit gesucht. */
export function signaturLogoPfad(): string | null {
  if (!SIGNATUR.logoDatei) return null;
  const kandidaten = [
    path.join(process.cwd(), "dist", "public", SIGNATUR.logoDatei),
    path.join(process.cwd(), "public", SIGNATUR.logoDatei),
    path.join(process.cwd(), "client", "public", SIGNATUR.logoDatei),
  ];
  return kandidaten.find((p) => fs.existsSync(p)) ?? null;
}

/** Anhang für nodemailer; leer, wenn das Logo fehlt — eine Mail scheitert nie am Logo (BUG-04-67). */
export function signaturAnhaenge(): { filename: string; path: string; cid: string; contentDisposition: "inline" }[] {
  const pfad = signaturLogoPfad();
  return pfad ? [{ filename: SIGNATUR.logoDatei, path: pfad, cid: SIGNATUR.logoCid, contentDisposition: "inline" }] : [];
}
