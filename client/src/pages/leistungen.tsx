import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Weiterlesen from "@/components/Weiterlesen";
import FloatingCallButton from "@/components/FloatingCallButton";
import BackButton from "@/components/BackButton";
import { useSEO } from "@/hooks/useSEO";
import Breadcrumb from "@/components/Breadcrumb";
import { mainPagesKeywords } from "@/content/mainPages";
import { LEISTUNGEN_THEMEN } from "@/content/leistungenThemen";
import KiBildHinweis from "@/components/KiBildHinweis";

const PHONE_NUMBER = "+49 89 381684766";
const pageData = mainPagesKeywords.leistungen;

export default function Leistungen() {
  useSEO({
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    canonical: "https://renodex.de/leistungen",
    keywords: pageData.keywords,
    schemaType: "Service",
  });

  return (
    <div className="min-h-screen bg-background" data-testid="page-leistungen">
      <Header phoneNumber={PHONE_NUMBER} />

      <main>
        <section
          className="relative bg-zinc-900 py-10 md:py-14 bg-cover bg-center"
          style={{ backgroundImage: `linear-gradient(rgba(24,24,27,0.88), rgba(24,24,27,0.94)), url(/images/optimized/drei-gewerke-wohnungssanierung.webp)` }}
        >
          <KiBildHinweis />
          <div className="max-w-5xl mx-auto px-4">
            <Breadcrumb items={[{ label: "Leistungen" }]} className="mb-4 text-white/60" dark />
            <h1 id="hero-h1-leistungen" className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Haus sanieren in München: Komplettsanierung aus einer Hand
            </h1>
            <p className="text-lg text-white/85 leading-relaxed max-w-2xl mb-8">
              Haus sanieren in München heißt oft, viele Gewerke zu verbinden: Sanierung, Renovierung, Elektro, Sanitär, Heizung, Wärmepumpe, Photovoltaik, Böden, Malerarbeiten
              und Fassade – Renodex koordiniert alle Gewerke einer Sanierung in München und Umgebung (u.a. Puchheim, Untermenzing) im
              Umkreis von 25 km, damit Sie nur einen Ansprechpartner brauchen.
            </p>
            <a href="mailto:info@renodex.de" data-testid="link-hero-email">
              <Button size="lg" className="btn-glanz gap-2">
                <Mail className="w-5 h-5" />
                Jetzt per E-Mail anfragen
              </Button>
            </a>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Unsere Leistungen im Überblick: Haus sanieren aus einer Hand</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LEISTUNGEN_THEMEN.map((thema) => (
                <Link key={thema.slug} href={`/leistungen/${thema.slug}`}>
                  <Card
                    className="h-full hover-elevate cursor-pointer"
                    data-testid={`card-leistung-${thema.slug}`}
                  >
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2">{thema.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                        {thema.heroLead.slice(0, 110)}…
                      </p>
                      <span className="inline-flex items-center gap-1 text-primary text-sm font-medium">
                        Mehr erfahren <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Alle Gewerke, ein Ansprechpartner</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Egal ob Sie ein einzelnes Gewerk beauftragen oder Ihr Haus sanieren wollen – Renodex übernimmt die
              Koordination, damit Sie sich nicht selbst um jeden einzelnen Handwerker kümmern müssen.
            </p>
            <p className="text-muted-foreground mb-8">
              Für die Reinigung nach der Renovierung finden Sie weitere Informationen auf{" "}
              <a href="https://089cleaner.de" className="underline" data-testid="link-089cleaner">089cleaner.de</a>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@renodex.de" data-testid="link-bottom-email">
                <Button size="lg" className="btn-glanz w-full sm:w-auto gap-2">
                  <Mail className="w-5 h-5" />
                  Kostenlose Beratung anfragen
                </Button>
              </a>
            </div>
          </div>
        </section>
        <Weiterlesen seite="/leistungen" />
      </main>

      <Footer phoneNumber={PHONE_NUMBER} />
      <FloatingCallButton phoneNumber={PHONE_NUMBER} />
      <BackButton />
    </div>
  );
}
