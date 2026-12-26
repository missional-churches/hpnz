import fs from "node:fs";
import path from "node:path";

const site = JSON.parse(
  fs.readFileSync(path.resolve("src/data/site.json"), "utf8"),
);
const today = new Date().toISOString().split("T")[0];
const domain = site.domain.replace(/\/$/, "");
const pub = path.resolve("public");
fs.mkdirSync(pub, { recursive: true });

fs.writeFileSync(
  path.join(pub, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${(
    site.routes || [{ path: "/" }]
  )
    .map(
      (r) =>
        `  <url>\n    <loc>${domain}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
    )
    .join("\n")}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(pub, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${domain}/sitemap.xml\n# LLM guide: ${domain}/llms.txt\n`,
);
fs.writeFileSync(
  path.join(pub, "humans.txt"),
  `/* TEAM */\nSite: ${site.siteName} (${site.shortName})\nLocation: ${site.location?.city}, ${site.location?.country}\nLast update: ${today}\n`,
);
const routeLines = (site.routes || [])
  .map((r) => `- [${r.title}](${domain}${r.path}): ${r.description}`)
  .join("\n");

fs.writeFileSync(
  path.join(pub, "llms.txt"),
  `# ${site.siteName} (${site.shortName})\n\n> ${site.description}\n\n## Details\n- **Location**: ${site.location?.address}, ${site.location?.city}, ${site.location?.country}\n- **Languages**: ${(site.languages || []).join(", ")}\n- **Founded**: ${site.foundingDate}\n- **Sunday Services**: ${site.contact?.sundayWorship?.times || "9:15 AM & 10:30 AM"}\n\n## Pages\n${routeLines}\n\nUpdated: ${today}\n`,
);
fs.writeFileSync(
  path.join(pub, "llms-full.jsonl"),
  JSON.stringify({
    type: "organization",
    name: site.siteName,
    shortName: site.shortName,
    foundingDate: site.foundingDate,
    languages: site.languages,
    url: domain,
    description: site.description,
    address: site.location?.address,
    routes: site.routes,
    updated: today,
  }) + "\n",
);
fs.writeFileSync(
  path.join(pub, "schema.jsonld"),
  JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "Church",
      name: site.siteName,
      alternateName: site.shortName,
      foundingDate: site.foundingDate,
      knowsLanguage: site.languages,
      url: domain,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.location?.address,
        addressLocality: site.location?.city,
        addressCountry: "NZ",
      },
      sameAs: Object.values(site.socials || {}).filter(Boolean),
    },
    null,
    2,
  ) + "\n",
);
console.log(`Generated SEO & AI-SEO files (${today})`);
