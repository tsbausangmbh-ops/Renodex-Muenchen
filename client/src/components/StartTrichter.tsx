// Startseite als Anfrage-Trichter (Betreiber 13.12.2026, 21:19 Uhr, „NLP Technik“, „Problemlöser der Kunden“,
// „von klein bis groß“): Lage spiegeln, Lösung wählen, Weg zeigen, Vertrauen belegen. Drei Farben: Rot,
// Anthrazit, Hellgrau (index.css, body.start-3f). Keine Preise, keine Zahlen, keine Zusagen.
import { Link } from "wouter";
import { ArrowRight, Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

type Anfragen = (betreff?: string) => void;

const lagen = [
  {
    id: "klein",
    groesse: "Kleine Arbeit",
    lage: "Reparatur und einzelne Arbeiten",
    text: "Tropfender Hahn, tote Steckdose oder Geräusche an der Heizung – auch kleine Arbeiten übernehmen wir.",
    loesung: "Sie zeigen uns die Stelle per Foto. Wir klären mit der passenden Fachfirma, was zu tun ist.",
    betreff: "Reparatur / kleine Arbeit",
  },
  {
    id: "bereich",
    groesse: "Ein Bereich wird neu",
    lage: "Bad, Heizung oder Elektrik erneuern",
    text: "Wenn ein Bereich in die Jahre gekommen ist, klären wir, womit man anfängt und welche Gewerke dazugehören.",
    loesung: "Sie beschreiben, was stört und wie es werden soll. Wir stimmen die Gewerke aufeinander ab.",
    betreff: "Erneuerung eines Bereichs",
  },
  {
    id: "komplett",
    groesse: "Haus oder Wohnung komplett",
    lage: "Alle Gewerke, ein Ansprechpartner",
    text: "Bei Haus oder Wohnung komplett greifen Sanitär, Heizung, Elektro und Ausbau ineinander.",
    loesung: "Sie haben einen Ansprechpartner. Er koordiniert die Gewerke von der Planung bis zur Abnahme.",
    betreff: "Komplettsanierung",
  },
];

export function StartLage({ onAnfragen }: { onAnfragen: Anfragen }) {
  return (
    <section className="bg-muted py-12 md:py-16" id="ihr-anliegen" data-testid="section-lage">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Welche Arbeit steht bei Ihnen an?</h2>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-8">
          Egal ob einzelne Reparatur, ein neuer Bereich oder das ganze Haus – Renodex koordiniert die passenden Gewerke.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {lagen.map((l) => (
            <article key={l.id} className="flex flex-col bg-card rounded-md border-t-4 border-t-primary p-6" data-testid={`lage-${l.id}`}>
              <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground mb-2">{l.groesse}</p>
              <h3 className="font-semibold text-lg mb-3">{l.lage}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">{l.text}</p>
              <p className="flex items-start gap-2 text-sm font-medium leading-relaxed mb-5">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{l.loesung}</span>
              </p>
              <Button className="mt-auto w-full whitespace-normal" onClick={() => onAnfragen(l.betreff)} data-testid={`button-lage-${l.id}`}>
                Das ist meine Lage
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const BILD = "/images/optimized/";
const srcSet = (name: string) => `${BILD}${name}-480.webp 480w, ${BILD}${name}-800.webp 800w, ${BILD}${name}.webp 1200w`;
const leistungen = [
  { id: "sanitaer", titel: "Sanitär", text: "Leitungen, Armaturen, Wasserschaden: reparieren oder erneuern.", href: "/leistungen/sanitaer", bild: "sanitaer-wasserleitung-waschbecken", alt: "Installateur schließt Wasserleitungen unter einem Waschbecken an" },
  { id: "badsanierung", titel: "Badsanierung", text: "Vom Austausch einzelner Teile bis zum neuen Bad, auf Wunsch barrierefrei.", href: "/leistungen/badsanierung", bild: "badsanierung-armatur-montage-muenchen", alt: "Montage einer Armatur bei der Badsanierung" },
  { id: "heizung", titel: "Heizung", text: "Reparatur und Wartung bestehender Anlagen oder eine neue Heizung.", href: "/leistungen/heizung", bild: "heizung-erneuern-heizungskeller", alt: "Heizungsbauer arbeitet an einem Wandheizgerät im Heizungskeller" },
  { id: "elektro", titel: "Elektro", text: "Elektroinstallation im Altbau, Zählerschrank, Sicherungskasten.", href: "/leistungen/elektroinstallation", bild: "elektroinstallation-sicherungskasten-altbau", alt: "Elektriker verdrahtet einen neuen Sicherungskasten in einer Altbauwohnung" },
  { id: "modernisierung", titel: "Modernisierung", text: "Haus oder Wohnung renovieren und ausbauen, einzeln oder komplett.", href: "/leistungen/renovierung", bild: "handwerker-dachgeschoss-ausbau-holzstaender", alt: "Handwerker montiert Holzständer beim Ausbau eines Dachgeschosses" },
  { id: "waermepumpe", titel: "Wärmepumpe", text: "Einschätzung zu Aufwand und Förderung, Einbau und Abstimmung mit Elektro.", href: "/leistungen/waermepumpe", bild: "waermepumpe-aussengeraet-montage", alt: "Montage des Außengeräts einer Wärmepumpe" },
  { id: "photovoltaik", titel: "PV-Anlage", text: "Beratung und Installation von Photovoltaik, passend zu Strom und Heizung.", href: "/leistungen/photovoltaik", bild: "photovoltaik-montage-ziegeldach-muenchen", alt: "Montage von Solarmodulen auf einem Ziegeldach" },
];

export function StartLeistungen({ onAnfragen }: { onAnfragen: Anfragen }) {
  return (
    <section className="bg-zinc-900 anthrazit-glanz py-12 md:py-16" id="leistungen" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">Heizung, Sanitär, Elektro oder Modernisierungen aus einer Hand</h2>
        <p className="text-white/80 text-lg leading-relaxed max-w-2xl mb-8">
          Wählen Sie, wobei wir helfen sollen. Mehrere Themen auf einmal sind kein Problem, wir koordinieren sie als einen Auftrag.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leistungen.map((l) => (
            <article key={l.id} className="flex flex-col bg-card text-foreground rounded-md overflow-hidden" data-testid={`leistung-${l.id}`}>
              <img src={`${BILD}${l.bild}.webp`} srcSet={srcSet(l.bild)} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" alt={l.alt} className="w-full h-36 object-cover" loading="lazy" decoding="async" width={1200} height={655} />
              <div className="flex flex-col flex-1 p-4">
                <h3 className="font-semibold text-lg mb-1">{l.titel}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">{l.text}</p>
                <Button className="mt-auto w-full" onClick={() => onAnfragen(l.titel)} data-testid={`button-leistung-${l.id}`}>
                  {l.titel} anfragen
                </Button>
                <Link href={l.href} className="inline-flex items-center justify-center min-h-11 mt-1 text-sm underline underline-offset-4">
                  Mehr zu {l.titel}
                </Link>
              </div>
            </article>
          ))}
          <article className="flex flex-col justify-center rounded-md bg-primary text-white p-6" data-testid="leistung-unsicher">
            <h3 className="font-semibold text-lg mb-2">Nicht sicher, was Sie brauchen?</h3>
            <p className="text-sm leading-relaxed mb-4">Beschreiben Sie einfach das Problem. Die Zuordnung zum Gewerk übernehmen wir.</p>
            <button type="button" onClick={() => onAnfragen()} className="min-h-11 rounded-md border-2 border-white text-white font-bold px-4" data-testid="button-leistung-unsicher">
              Problem schildern
            </button>
            <Link href="/leistungen/komplettsanierung" className="inline-flex items-center justify-center min-h-11 mt-1 text-sm underline underline-offset-4">
              Zur Komplettsanierung
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

const schritte = [
  { titel: "Problem zeigen", text: "Sie schreiben uns, was los ist, und laden Fotos hoch. Das geht am Handy, ohne App." },
  { titel: "Besichtigung abstimmen", text: "Wir melden uns per E-Mail mit einem Terminvorschlag und sehen uns die Lage vor Ort an." },
  { titel: "Angebot erhalten", text: "Nach der Besichtigung erhalten Sie von Renodex ein Angebot, bei mehreren Gewerken als Gesamtpaket." },
  { titel: "Arbeiten koordinieren", text: "Die Fachfirma führt aus. Wir stimmen die Termine ab und bleiben Ihr Ansprechpartner bis zur Abnahme." },
];

export function StartAblauf({ onAnfragen }: { onAnfragen: Anfragen }) {
  return (
    <section className="bg-muted py-12 md:py-16" id="ablauf" data-testid="section-ablauf">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">So läuft Ihre Anfrage ab</h2>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-8">
          Sie beschreiben Ihr Anliegen einmal. Danach stimmen wir Besichtigung, Angebot und Ausführung mit Ihnen ab.
        </p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {schritte.map((s, i) => (
            <li key={s.titel} className="bg-card rounded-md p-5">
              <span className="flex w-10 h-10 items-center justify-center rounded-full bg-primary text-white font-bold mb-3" aria-hidden="true">{i + 1}</span>
              <h3 className="font-semibold text-lg mb-1">{s.titel}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
        <Button size="lg" onClick={() => onAnfragen()} data-testid="button-ablauf-anfragen">Ersten Schritt machen</Button>
      </div>
    </section>
  );
}

const orte = ["München-Stadt", "München-Allach", "München-Untermenzing", "München-Pasing", "München-Schwabing", "München-Bogenhausen", "Unterschleißheim", "Germering"];

export function StartVertrauen() {
  return (
    <section className="bg-zinc-900 anthrazit-glanz py-12 md:py-16 text-white" id="referenzen" data-testid="section-trust">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8" data-testid="heading-trust-reviews">Woran Sie bei Renodex sind</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="rounded-md border border-white/20 p-5">
            <h3 className="font-semibold text-lg mb-2">Ein Ansprechpartner</h3>
            <p className="text-white/80 text-sm leading-relaxed">Renodex übernimmt die Koordination. Sie müssen die Gewerke nicht selbst abstimmen.</p>
          </div>
          <div className="rounded-md border border-white/20 p-5">
            <h3 className="font-semibold text-lg mb-2">Fachfirmen je Gewerk</h3>
            <p className="text-white/80 text-sm leading-relaxed">Alle meisterpflichtigen Gewerke führen eingetragene Fachfirmen aus. Renodex übernimmt die Koordination.</p>
          </div>
          <div className="rounded-md border border-white/20 p-5">
            <h3 className="font-semibold text-lg mb-2">Klarer Vertrag</h3>
            <p className="text-white/80 text-sm leading-relaxed">Sie schließen ihn wahlweise mit Renodex oder direkt mit der ausführenden Fachfirma. Die gesetzliche Gewährleistung besteht gegenüber Ihrem Vertragspartner.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <img src={`${BILD}schluesseluebergabe-abnahme-sanierung.webp`} srcSet={srcSet("schluesseluebergabe-abnahme-sanierung")} sizes="(min-width: 1280px) 612px, (min-width: 768px) 50vw, 100vw" alt="Handschlag und Schlüsselübergabe bei der Abnahme einer sanierten Wohnung" className="w-full h-full max-h-72 object-cover rounded-md" loading="lazy" decoding="async" width={1200} height={655} />
          <div id="einsatzgebiet">
            <h3 className="font-semibold text-lg mb-2">Einsatzgebiet München</h3>
            <p className="text-white/80 text-sm leading-relaxed mb-3">Im Umkreis von 5 km um München koordinieren wir Ihr Vorhaben vor Ort.</p>
            <ul className="flex flex-wrap gap-2 mb-4">
              {orte.map((o) => <li key={o} className="rounded-md border border-white/20 px-3 py-1 text-sm">{o}</li>)}
            </ul>
            <p className="text-white/80">
              Renodex ansehen:{" "}
              <a href="https://www.provenexpert.com/de-de/renodex-muenchen/" target="_blank" rel="noopener" className="inline-flex items-center min-h-11 underline underline-offset-4" data-testid="link-trust-provenexpert">ProvenExpert</a>
              {" · "}
              <a href="https://www.facebook.com/profile.php?id=61594976524870" target="_blank" rel="noopener" className="inline-flex items-center min-h-11 underline underline-offset-4" data-testid="link-trust-facebook">Facebook</a>
              {" · "}
              <a href="mailto:info@renodex.de" className="inline-flex items-center gap-1 min-h-11 underline underline-offset-4" data-testid="link-trust-email">
                <Mail className="w-4 h-4" aria-hidden="true" />info@renodex.de
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
