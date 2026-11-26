import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { districts } from "../client/src/content/districts.js";
import { LEISTUNGEN_THEMEN } from "../client/src/content/leistungenThemen.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const DOMAIN = "https://renodex.de";

// Feste Routen, 1:1 aus client/src/App.tsx uebernommen -- bei einer neuen Route dort
// IMMER auch hier ergaenzen (Regel "Sitemap immer aktuell", projekte/webseiten/CLAUDE.md).
const STATIC_ROUTES: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/leistungen", priority: "0.9", changefreq: "weekly" },
  { path: "/ratgeber", priority: "0.7", changefreq: "monthly" },
  { path: "/faq", priority: "0.7", changefreq: "monthly" },
  { path: "/preise", priority: "0.8", changefreq: "monthly" },
  { path: "/kontakt", priority: "0.9", changefreq: "weekly" },
  { path: "/ueber-uns", priority: "0.6", changefreq: "monthly" },
  { path: "/sofort-hilfe", priority: "0.9", changefreq: "weekly" },
  { path: "/wasserschaden", priority: "0.8", changefreq: "weekly" },
  { path: "/heizung-ausfall", priority: "0.8", changefreq: "weekly" },
  { path: "/sanierung-reparatur", priority: "0.8", changefreq: "weekly" },
  { path: "/komplettsanierung-kosten", priority: "0.8", changefreq: "monthly" },
  { path: "/waermepumpe-photovoltaik", priority: "0.8", changefreq: "monthly" },
  { path: "/impressum", priority: "0.3", changefreq: "yearly" },
  { path: "/datenschutz", priority: "0.3", changefreq: "yearly" },
  { path: "/agb", priority: "0.3", changefreq: "yearly" },
  { path: "/widerruf", priority: "0.3", changefreq: "yearly" },
  { path: "/cookie", priority: "0.3", changefreq: "yearly" },
  { path: "/barrierefreiheit", priority: "0.3", changefreq: "yearly" },
  { path: "/eu-ai-act", priority: "0.3", changefreq: "yearly" },
];

async function generateSitemap() {
  const today = new Date().toISOString().split("T")[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const route of STATIC_ROUTES) {
    xml += `  <url>\n    <loc>${DOMAIN}${route.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>\n`;
  }

  // Leistungs-Themenseiten dynamisch aus leistungenThemen.ts -- nie hardcoded, damit ein
  // neues Thema automatisch in der Sitemap landet.
  for (const t of LEISTUNGEN_THEMEN) {
    xml += `  <url>
    <loc>${DOMAIN}/leistungen/${t.slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
`;
  }

  // Bezirksseiten dynamisch aus districts.ts -- nie hardcoded, damit ein neuer
  // Bezirkseintrag im Content automatisch in der Sitemap landet.
  for (const d of districts) {
    xml += `  <url>\n    <loc>${DOMAIN}/bezirk/${d.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
  }

  xml += `</urlset>`;

  // geo-sitemap.xml: Orts-/Bezirksseiten fuer GEO-Crawler (nur eigene Domain).
  let geo = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  geo += `  <url>\n    <loc>${DOMAIN}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;
  for (const d of districts) {
    geo += `  <url>\n    <loc>${DOMAIN}/bezirk/${d.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
  }
  geo += `</urlset>`;

  // ai-sitemap.xml: kuratierte Liste fuer KI-Crawler (llms, Kernseiten, Leistungen).
  const aiPfade = [
    "/llms.txt", "/llms-full.txt", "/", "/leistungen", "/preise", "/faq", "/ratgeber",
    "/kontakt", "/ueber-uns", "/sofort-hilfe", "/komplettsanierung-kosten",
    "/waermepumpe-photovoltaik",
    ...LEISTUNGEN_THEMEN.map((t) => `/leistungen/${t.slug}`),
  ];
  let ai = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const pf of aiPfade) {
    ai += `  <url>\n    <loc>${DOMAIN}${pf}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  }
  ai += `</urlset>`;

  const index = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${DOMAIN}/sitemap.xml</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>\n  <sitemap>\n    <loc>${DOMAIN}/geo-sitemap.xml</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>\n  <sitemap>\n    <loc>${DOMAIN}/ai-sitemap.xml</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>\n</sitemapindex>`;

  for (const dir of ["client/public", "dist/public"]) {
    await mkdir(path.resolve(rootDir, dir), { recursive: true });
    await writeFile(path.resolve(rootDir, dir, "geo-sitemap.xml"), geo);
    await writeFile(path.resolve(rootDir, dir, "ai-sitemap.xml"), ai);
    await writeFile(path.resolve(rootDir, dir, "sitemap-index.xml"), index);
  }

  await writeFile(path.resolve(rootDir, "client/public/sitemap.xml"), xml);

  console.log(`Sitemap generated: ${STATIC_ROUTES.length} feste Routen + ${LEISTUNGEN_THEMEN.length} Leistungs-Themenseiten + ${districts.length} Bezirksseiten`);
}

generateSitemap().catch((err) => {
  console.error("Sitemap generation failed:", err);
  process.exit(1);
});
