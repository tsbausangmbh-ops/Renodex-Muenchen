// Bilder mit 800px-Variante (Name: Originalbreite)
const BREITEN: Record<string, number> = {
  "asbestsanierung-schutzanzug-atemschutz": 1200,
  "aussenanlagen-terrasse-pflaster-muenchen": 1200,
  "badsanierung-armatur-montage-muenchen": 1200,
  "elektroinstallation-sicherungskasten-altbau": 1200,
  "fassade-streichen-maler-geruest": 1200,
  "handwerker-vier-gewerke-haussanierung-muenchen": 1200,
  "heizung-erneuern-heizungskeller": 1200,
  "innenausbau-leitungen-verlegen-rohbau": 1200,
  "komplettsanierung-elektro-sanitaer-boden-muenchen": 1200,
  "mauerwerk-abdichten-feuchte-ziegelwand": 1200,
  "parkett-fischgraet-verlegen": 1200,
  "photovoltaik-montage-ziegeldach-muenchen": 1200,
  "renovierung-waende-streichen": 1200,
  "sanitaer-wasserleitung-waschbecken": 1200,
  "trockenbau-gipskarton-metallstaender": 1200,
  "tuer-einbauen-zarge-ausrichten": 1200,
  "waermepumpe-aussengeraet-montage": 1200,
  "wohnungssanierung-trockenbau-altbau-muenchen": 1200,
};

export function bildsatz(src?: string): string | undefined {
  const name = src?.match(/\/images\/optimized\/([\w-]+)\.webp$/)?.[1];
  const breite = name ? BREITEN[name] : undefined;
  return breite ? `/images/optimized/${name}-800.webp 800w, ${src} ${breite}w` : undefined;
}
