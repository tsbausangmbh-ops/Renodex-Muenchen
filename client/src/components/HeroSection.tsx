import { Mail, FileText, Shield, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import KiBildHinweis from "@/components/KiBildHinweis";

interface HeroSectionProps {
  phoneNumber: string;
  onRequestQuote: () => void;
}

export default function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section
      className="relative min-h-[70vh] flex items-center bg-zinc-900"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        role="img"
        aria-label="Handwerkerteam für Sanitär, Heizung, Elektro und Modernisierung vor Firmentransportern auf dem Betriebshof"
        style={{ backgroundImage: `url(/images/optimized/handwerker-team-sanierung-muenchen.webp)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
      <KiBildHinweis />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24 w-full">
        <div className="max-w-2xl">
          <p className="inline-block bg-primary text-white font-bold rounded-md px-3 py-1 mb-4">Renodex: die Problemlöser für Haus und Wohnung</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">Sanitär, Heizung, Elektro und Modernisierung in München – aus einer Hand</h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Etwas tropft, streikt oder soll endlich neu werden? Sie schildern Ihr Problem einmal, wir kümmern uns um den Weg zur Lösung: von der kleinen Reparatur bis zur Komplettmodernisierung, mit einem Ansprechpartner in München.
          </p>

          <div className="mb-10">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={onRequestQuote}
                className="w-full sm:w-auto gap-2 min-h-[44px]"
                data-testid="button-online-anfragen"
              >
                <FileText className="w-5 h-5" />
                Problem schildern und anfragen
              </Button>
            </div>
            <p className="mt-4 text-base text-white/85">
              Lieber per E-Mail?{" "}
              <a href="mailto:info@renodex.de" className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-white" data-testid="link-hero-email">
                <Mail className="w-4 h-4" aria-hidden="true" />
                info@renodex.de
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Von klein bis groß</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>München & Umgebung</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
