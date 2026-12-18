// Je Ortsseite eigener Title, Description, H1 und Fragen mit Antworten (Anweisung 1301, 18.12.2026).
// Badsanierung steht vorn, wo sie zu den Schwerpunkten gehört: danach wird laut Search Console je Ort gesucht.
const HAUS: Record<string, string> = {
  allach: "Häuser der 1950er bis 1980er", aubing: "Reihenhäuser im Westen", "berg-am-laim": "Altbau und Wohnanlagen",
  bogenhausen: "Villen und Wohnanlagen", feldmoching: "ältere Einfamilienhäuser", hadern: "Nachkriegssiedlungen",
  haidhausen: "Gründerzeit-Wohnungen", laim: "Mehrfamilien- und Reihenhäuser", lehel: "Stuck-Altbauten",
  maxvorstadt: "Altbauten um 1900", milbertshofen: "Nachkriegsgebäude", moosach: "Siedlungen der 1950er bis 1970er",
  neuhausen: "hohe Altbauwohnungen", nymphenburg: "Altbauvillen am Schlosspark", obermenzing: "Villen und Einfamilienhäuser",
  obergiesing: "Blockrand-Altbauten", pasing: "Altbau und Nachkriegshäuser", perlach: "Wohnungen in Neuperlach",
  ramersdorf: "Genossenschaftssiedlungen", schwabing: "Jugendstil-Altbauten", schwanthalerhoehe: "Altbauten auf der Höhe",
  sendling: "Altbau im Arbeiterviertel", solln: "Sollner Villen", trudering: "Siedlungshäuser im Osten",
  riem: "Wohnungen der Messestadt", untermenzing: "Ein- und Reihenhäuser", germering: "Häuser seit den 1960ern",
  unterschleissheim: "Häuser in Lohhof und Umgebung", garching: "Haus und Reihenhaus", ottobrunn: "gewachsene Einfamilienhäuser",
  unterhaching: "Häuser der 1960er bis 1990er", haar: "Haus und Geschosswohnung", taufkirchen: "Wohnbau seit den 1960ern",
  graefelfing: "Villen im Münchner Westen", planegg: "Häuser im Würmtal", pullach: "Villen am Isarhang",
  gruenwald: "Villen und große Häuser", ismaning: "Ortskern und Einfamilienhaus", oberschleissheim: "Parksiedlung und Ertl-Siedlung",
  vaterstetten: "Gartenstadt-Häuser", olching: "Ampersiedlung und Neubaugebiete", groebenzell: "Reihenhäuser der EIWO-Zeit",
  kirchheim: "Ortskern und Wohngebiete", aschheim: "jüngere Familienhäuser", feldkirchen: "Hofgebäude und Wohnhäuser",
  neubiberg: "Häuser der Gartenstadt", putzbrunn: "individuell gebaute Häuser", dachau: "Altstadt und neuere Viertel",
};

type Thema = { kurz: string; lang: string; frage: (ort: string, haus: string) => string; antwort: string };
const THEMA: Record<string, Thema> = {
  "Badsanierung": { kurz: "Bad", lang: "Badsanierung", frage: (o, h) => `Wie läuft eine Badsanierung in ${o} ab (${h})?`, antwort: "Sie schicken Fotos und Maße, danach folgt die Besichtigung und ein schriftliches Angebot. Abbruch, Leitungen, Abdichtung, Fliesen und Montage koordinieren wir über Fachfirmen." },
  "Elektroinstallation": { kurz: "Elektrik", lang: "Elektrosanierung", frage: (o, h) => `Wann muss die Elektrik in ${o} erneuert werden (${h})?`, antwort: "Bei alten Leitungen ohne Schutzleiter, zu wenigen Stromkreisen oder fehlendem Fehlerstromschutz. Ein Elektrofachbetrieb prüft den Bestand." },
  "Energetische Sanierung": { kurz: "Energie", lang: "Energetische Sanierung", frage: (o, h) => `Womit beginnt eine energetische Sanierung in ${o} (${h})?`, antwort: "Mit dem Blick auf Dach, Fassade, Fenster und Heizung zusammen. Die Reihenfolge entscheidet, was später nicht doppelt geöffnet werden muss." },
  "Heizungsmodernisierung": { kurz: "Heizung", lang: "Heizung erneuern", frage: (o, h) => `Wie lässt sich die Heizung in ${o} erneuern (${h})?`, antwort: "Zuerst werden Wärmebedarf, Heizkörper und vorhandener Anschluss aufgenommen. Danach steht fest, welches System passt." },
  "Fenstertausch": { kurz: "Fenster", lang: "Fenstertausch", frage: (o, h) => `Was ist beim Fenstertausch in ${o} zu beachten (${h})?`, antwort: "Maße, Anschlüsse an die Fassade und die Lüftung. Bei Gemeinschaftseigentum braucht es vorher einen Beschluss." },
  "Fassadenarbeiten": { kurz: "Fassade", lang: "Fassadensanierung", frage: (o, h) => `Welche Fassadenarbeiten sind in ${o} möglich (${h})?`, antwort: "Risse ausbessern, neu verputzen, streichen oder dämmen. Gestaltungsvorgaben und Denkmalschutz werden vorher geklärt." },
  "Bodenverlegung": { kurz: "Boden", lang: "Bodenverlegung", frage: (o, h) => `Welcher Boden passt bei der Sanierung in ${o} (${h})?`, antwort: "Das hängt von Untergrund, Feuchte, Fußbodenheizung und Nutzung ab: Parkett, Vinyl, Laminat oder Fliesen." },
  "Trockenbau/Innenausbau": { kurz: "Trockenbau", lang: "Innenausbau", frage: (o, h) => `Was lässt sich in ${o} mit Trockenbau lösen (${h})?`, antwort: "Neue Trennwände, abgehängte Decken, Vorsatzschalen für Leitungen und der Ausbau unter dem Dach." },
  "Wärmepumpe": { kurz: "Wärmepumpe", lang: "Wärmepumpe", frage: (o, h) => `Eignet sich eine Wärmepumpe in ${o} (${h})?`, antwort: "Entscheidend sind Dämmstand, Heizflächen, Aufstellort und Stromanschluss. Das wird vor einem Angebot aufgenommen." },
};

export function districtSeo(slug: string, name: string, fullName: string, issues: string[]) {
  const sortiert = [...issues].sort((a, b) => Number(b === "Badsanierung") - Number(a === "Badsanierung"));
  const [a, b, c] = sortiert.map((x) => THEMA[x]);
  const haus = HAUS[slug] || "Haus und Wohnung";
  const passt = (t: string[]) => t.find((x) => x.length <= 65) || t[t.length - 1];
  const title = passt([`${a.lang} ${name}: ${b.kurz} & ${c.kurz} | Renodex`, `${a.lang} ${name} & ${b.kurz} | Renodex`, `${a.lang} ${name} | Renodex`]);
  const d = [
    `${a.lang}, ${b.lang} und ${c.lang} in ${fullName}: ${haus} sanieren mit einem Ansprechpartner. Anfrage mit Fotos.`,
    `${a.lang} und ${b.lang} in ${fullName}: ${haus} sanieren mit einem Ansprechpartner. Anfrage mit Fotos.`,
    `${a.lang} in ${fullName}: ${haus} sanieren, Anfrage mit Fotos.`,
  ];
  return {
    title,
    description: d.find((x) => x.length <= 160) || d[2],
    h1: `${a.lang} in ${name}: ${haus} sanieren`,
    h2: `Was fragen Eigentümer in ${name} zu ${a.lang} und ${b.lang}?`,
    fragen: [a, b, c].map((t) => ({ frage: t.frage(name, haus), antwort: t.antwort })),
  };
}
