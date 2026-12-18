import { FIRMA } from "@shared/firma";
import { useEffect } from "react";
import { META } from "@/content/metaSeo";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  /** Seite nicht indexieren (z. B. 404): setzt robots noindex und entfernt den Canonical. */
  noindex?: boolean;
  keywords?: string;
  geoRegion?: string;
  geoPlacename?: string;
  schemaType?: "LocalBusiness" | "FAQPage" | "Service" | "Article";
  districtData?: {
    name: string;
    slug: string;
    mainKeyword: string;
    isCity: boolean;
  };
}

const COMPANY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://renodex.de/#organization",
  "name": "Renodex",
  "alternateName": ["Renodex München", "Renodex Sanierung"],
  "description": "Renodex saniert Haus und Wohnung komplett aus einer Hand: Sanierung, Renovierung, Elektro, Sanitär, Heizung, Wärmepumpe, Photovoltaik, Bodenverlegung und Malerarbeiten in München und Umgebung im Umkreis von 5 km.",
  "url": "https://renodex.de",
  "logo": "https://renodex.de/renodex-logo.png",
  "image": "https://renodex.de/images/optimized/handwerker-team-sanierung-muenchen.jpg",
  "telephone": "+49 89 381684766",
  "email": "info@renodex.de",
  "priceRange": "€€",
  "currenciesAccepted": "EUR",
  "paymentAccepted": ["Cash", "Bank Transfer", "Credit Card"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": FIRMA.strasse,
    "addressLocality": "München",
    "addressRegion": "Bayern",
    "postalCode": FIRMA.plz,
    "addressCountry": "DE"
  },
  "serviceArea": {
    "@type": "GeoCircle",
    "geoMidpoint": { "@type": "GeoCoordinates", "latitude": FIRMA.lat, "longitude": FIRMA.lng },
    "geoRadius": "5000"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "München",
      "sameAs": "https://de.wikipedia.org/wiki/M%C3%BCnchen"
    },
    { "@type": "Place", "name": "München-Schwabing" },
    { "@type": "Place", "name": "München-Bogenhausen" },
    { "@type": "Place", "name": "München-Sendling" },
    { "@type": "Place", "name": "München-Pasing" },
    { "@type": "Place", "name": "München-Laim" },
    { "@type": "Place", "name": "München-Trudering" },
    { "@type": "Place", "name": "München-Neuhausen" },
    { "@type": "Place", "name": "München-Maxvorstadt" },
    { "@type": "Place", "name": "München-Au-Haidhausen" },
    { "@type": "Place", "name": "München-Giesing" },
    { "@type": "Place", "name": "München-Moosach" },
    { "@type": "Place", "name": "München-Milbertshofen" },
    { "@type": "Place", "name": "München-Feldmoching" },
    { "@type": "Place", "name": "München-Allach" },
    { "@type": "Place", "name": "München-Aubing" },
    { "@type": "Place", "name": "München-Obermenzing" },
    { "@type": "Place", "name": "München-Nymphenburg" },
    { "@type": "Place", "name": "München-Thalkirchen" },
    { "@type": "Place", "name": "München-Solln" },
    { "@type": "Place", "name": "München-Forstenried" },
    { "@type": "City", "name": "Germering" },
    { "@type": "City", "name": "Unterschleißheim" },
    { "@type": "City", "name": "Garching" },
    { "@type": "City", "name": "Ismaning" },
    { "@type": "City", "name": "Grünwald" },
    {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": FIRMA.lat,
        "longitude": FIRMA.lng
      },
      "geoRadius": 5000
    }
  ],
  "openingHours": ["Mo-Fr 08:00-16:30", "Sa 10:00-14:00"],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "16:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday"],
      "opens": "10:00",
      "closes": "14:00"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Komplettsanierung München",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Komplettsanierung Haus und Wohnung", "description": "Sanierung aus einer Hand: alle Gewerke koordiniert" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Haussanierung München", "description": "Sanierung von Einfamilien- und Bestandshäusern" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Wohnungssanierung München", "description": "Renovierung und Sanierung von Wohnungen" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Badsanierung München", "description": "Komplette Badsanierung inklusive Sanitär und Fliesen" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Elektroinstallation München", "description": "Elektroarbeiten für Sanierung" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Sanitär und Heizung München", "description": "Sanitärinstallation, Heizungstausch, Wärmepumpe" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bodenverlegung München", "description": "Verlegung von Böden bei Sanierung und Renovierung" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Malerarbeiten und Fassade München", "description": "Malerarbeiten innen und außen, Fassadenanstrich" } }
    ]
  },
  "sameAs": [
    "https://renodex.de"
  ]
};



function generateDistrictSchema(districtData: { name: string; slug: string; mainKeyword: string; isCity: boolean }, description: string) {
  const locationName = districtData.isCity ? districtData.name : `München-${districtData.name}`;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `https://renodex.de/bezirk/${districtData.slug}#business`,
    "name": `Renodex - ${districtData.mainKeyword}`,
    "description": description,
    "url": `https://renodex.de/bezirk/${districtData.slug}`,
    "telephone": "+49 89 381684766",
    "email": "info@renodex.de",
    "priceRange": "€€",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": FIRMA.strasse,
      "addressLocality": "München",
      "addressRegion": "Bayern",
      "postalCode": FIRMA.plz,
      "addressCountry": "DE"
    },
    "areaServed": {
      "@type": "Place",
      "name": locationName,
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": FIRMA.lat,
        "longitude": FIRMA.lng
      }
    },
    "parentOrganization": {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://renodex.de/#organization",
      "name": "Renodex"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `Komplettsanierung in ${locationName}`,
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": `Komplettsanierung ${districtData.name}`,
            "description": `Sanierung von Haus und Wohnung aus einer Hand in ${locationName}`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": `Renovierung ${districtData.name}`,
            "description": `Renovierung und Modernisierung in ${locationName}`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": `Sanitär und Heizung ${districtData.name}`,
            "description": `Sanitär-, Heizungs- und Elektroarbeiten in ${locationName}`
          }
        }
      ]
    }
  };
}

export function useSEO(eingabe: SEOProps) {
  const m = typeof window !== "undefined" ? META[window.location.pathname] : undefined;
  const { title, description, canonical, noindex, keywords, geoRegion, geoPlacename, schemaType, districtData } = m ? { ...eingabe, title: m[0], description: m[1] } : eingabe;
  useEffect(() => {
    document.title = title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    }

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", title);
    }

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute("content", description);
    }

    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute("content", title);
    }

    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute("content", description);
    }

    if (noindex) {
      let robotsMeta = document.querySelector('meta[name="robots"][data-seo="noindex"]');
      if (!robotsMeta) {
        robotsMeta = document.createElement("meta");
        robotsMeta.setAttribute("name", "robots");
        robotsMeta.setAttribute("data-seo", "noindex");
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute("content", "noindex, follow");
      document.querySelector('link[rel="canonical"]')?.remove();
    } else if (canonical) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", canonical);
    }

    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement("meta");
        metaKeywords.setAttribute("name", "keywords");
        document.head.appendChild(metaKeywords);
      }
      // Anweisung 427: Firmenname höchstens 1× je Meta-Angabe – weitere Begriffe mit „Renodex“ werden gestrichen
      let markeGesehen = false;
      const keywordsBereinigt = keywords
        .split(",")
        .map((k) => k.trim())
        .filter((k) => {
          if (!k) return false;
          if (!/renodex/i.test(k)) return true;
          if (markeGesehen) return false;
          markeGesehen = true;
          return true;
        })
        .join(", ");
      metaKeywords.setAttribute("content", keywordsBereinigt);
    }

    if (geoRegion) {
      let metaGeoRegion = document.querySelector('meta[name="geo.region"]');
      if (!metaGeoRegion) {
        metaGeoRegion = document.createElement("meta");
        metaGeoRegion.setAttribute("name", "geo.region");
        document.head.appendChild(metaGeoRegion);
      }
      metaGeoRegion.setAttribute("content", geoRegion);
    }

    if (geoPlacename) {
      let metaGeoPlacename = document.querySelector('meta[name="geo.placename"]');
      if (!metaGeoPlacename) {
        metaGeoPlacename = document.createElement("meta");
        metaGeoPlacename.setAttribute("name", "geo.placename");
        document.head.appendChild(metaGeoPlacename);
      }
      metaGeoPlacename.setAttribute("content", geoPlacename);
    }

    // SSR handles main schemas (RoofingContractor, LocalBusiness, Service, FAQPage)
    // Client-side only adds district-specific LocalBusiness schema for district pages
    let existingDistrictSchema = document.querySelector('script[type="application/ld+json"][data-seo="district"]');
    if (existingDistrictSchema) {
      existingDistrictSchema.remove();
    }
    
    if (districtData) {
      const districtSchemaScript = document.createElement("script");
      districtSchemaScript.type = "application/ld+json";
      districtSchemaScript.setAttribute("data-seo", "district");
      districtSchemaScript.textContent = JSON.stringify(generateDistrictSchema(districtData, description));
      document.head.appendChild(districtSchemaScript);
    }
    return () => {
      document.title = 'Renodex – Sanitär, Heizung, Elektro und Modernisierung München';
      document.querySelector('meta[name="robots"][data-seo="noindex"]')?.remove();
      const districtSchemaToRemove = document.querySelector('script[type="application/ld+json"][data-seo="district"]');
      if (districtSchemaToRemove) {
        districtSchemaToRemove.remove();
      }
    };
  }, [title, description, canonical, noindex, keywords, geoRegion, geoPlacename, schemaType, districtData]);
}
