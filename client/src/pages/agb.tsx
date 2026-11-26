import { FIRMA } from "@shared/firma";
import { Phone, Wrench, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import BackButton from "@/components/BackButton";
import { useSEO } from "@/hooks/useSEO";
import Breadcrumb, { SERVICE_BREADCRUMBS } from "@/components/Breadcrumb";
import AgbText from "@/components/recht/AgbText";
import KiBildHinweis from "@/components/KiBildHinweis";

const PHONE_NUMBER = "+49 89 381684766";

export default function AGB() {
  useSEO({
    title: "AGB – Allgemeine Geschäftsbedingungen | Renodex",
    description: "AGB: verbindliches Angebot nach Besichtigung, Vertrag mit Renodex als Generalunternehmer oder direkt mit der ausführenden Fachfirma.",
    canonical: "https://renodex.de/agb"
  });

  return (
    <div className="min-h-screen bg-background">
      <Header phoneNumber={PHONE_NUMBER} />
      
      <div className="max-w-7xl mx-auto px-4 py-3">
        <Breadcrumb items={SERVICE_BREADCRUMBS["/agb"]} />
      </div>
      
      <main>
        <section
          className="py-10 md:py-12 relative bg-zinc-900 bg-cover bg-center"
          style={{ backgroundImage: `linear-gradient(rgba(24,24,27,0.75), rgba(24,24,27,0.85)), url(/images/optimized/werkzeuglager-handwerksbetrieb.webp)` }}
        >
          <KiBildHinweis />
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h1 id="hero-h1-agb" className="text-3xl md:text-4xl font-bold mb-3 text-white" data-testid="heading-agb">
              AGB – Renodex München
            </h1>
            <p className="text-zinc-300 max-w-2xl">
              Allgemeine Geschäftsbedingungen für Sanierung, Renovierung und Umbau von Haus und Wohnung in München – mit Renodex als Generalunternehmer oder mit Vertrag direkt bei der Fachfirma | <a href="https://renodex.de" target="_blank" rel="noopener noreferrer" className="text-white">Renodex</a>
            </p>
          </div>
        </section>

        <BackButton />

        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="space-y-8 text-foreground">

              <AgbText />

              <section className="pt-6 border-t">
                <p className="text-muted-foreground text-sm">
                  <strong>Renodex</strong><br />
                  {FIRMA.rechtstraeger}<br />
                  {FIRMA.strasse}<br />
                  {FIRMA.plz} {FIRMA.ort}<br />
                  Tel: <span className="text-foreground">+49 89 381684766</span><br />
                  E-Mail: <a href="mailto:info@renodex.de" className="text-foreground">info@renodex.de</a><br />
                  Web: <a href="https://renodex.de" target="_blank" rel="noopener noreferrer" className="text-foreground">renodex.de</a>
                </p>
              </section>

            </div>
          </div>
        </section>

        <section className="bg-muted/20 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl font-bold mb-6 text-center">Weitere Informationen</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
              <Link href="/leistungen" data-testid="link-agb-leistungen">
                <Card className="hover-elevate cursor-pointer h-full">
                  <CardContent className="p-4 flex items-start gap-3">
                    <Wrench className="w-5 h-5 text-marine shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Alle Leistungen</h3>
                      <p className="text-xs text-muted-foreground mt-1">Komplettsanierung im Überblick</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/kontakt" data-testid="link-agb-kontakt">
                <Card className="hover-elevate cursor-pointer h-full">
                  <CardContent className="p-4 flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-marine shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Kontakt</h3>
                      <p className="text-xs text-muted-foreground mt-1">Jetzt Beratung anfragen</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <div className="max-w-3xl mx-auto px-4 py-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          Hinweis zum Vertragsschluss: Inhalte und Preisangaben dieser Website sind kein verbindliches Angebot. Über die Website wird kein Vertrag geschlossen. Nach Ihrer Anfrage mit Angaben und Fotos besichtigt Renodex das Objekt; die Besichtigung ist kostenlos und unverbindlich. Danach erhalten Sie ein verbindliches Angebot. Es nennt Ihren Vertragspartner für die Bauarbeiten: Renodex als Generalunternehmer oder die ausführende Fachfirma. Der Vertrag kommt erst zustande, wenn Sie dieses Angebot ausdrücklich annehmen. Über die Website erfolgen keine Bestellung, keine Buchung und keine Zahlung.
        </p>
      </div>

      <Footer phoneNumber={PHONE_NUMBER} />
      <FloatingCallButton phoneNumber={PHONE_NUMBER} />
    </div>
  );
}
