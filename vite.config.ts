import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { site } from "./src/config/site";

function seoPlugin(origin: string, indexable: boolean): Plugin {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: site.name,
        jobTitle: "Software Engineer",
        url: origin,
        sameAs: [site.github, site.linkedin],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${origin}/#profile`,
        url: `${origin}/`,
        mainEntity: { "@id": `${origin}/#person` },
      },
      {
        "@type": "WebSite",
        name: `${site.name} — Portfolio`,
        url: `${origin}/`,
      },
    ],
  };
  return {
    name: "portfolio-homepage-seo",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html
          .replaceAll("__SITE_URL__", origin)
          .replaceAll(
            "__ROBOTS__",
            indexable ? "index,follow" : "noindex,nofollow",
          )
          .replace(
            "__PROFILE_JSON_LD__",
            JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          );
      },
    },
    writeBundle(options) {
      const outDir = options.dir || "dist";
      writeFileSync(
        resolve(outDir, "robots.txt"),
        `User-agent: *\n${indexable ? "Allow: /" : "Disallow: /"}\n\nSitemap: ${origin}/sitemap.xml\n`,
      );
      writeFileSync(
        resolve(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`,
      );
    },
  };
}
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ""), ...process.env };
  const parsed = new URL(env.VITE_SITE_URL || site.url);
  if (!["http:", "https:"].includes(parsed.protocol))
    throw new Error("VITE_SITE_URL must be an HTTP(S) origin.");
  const origin = parsed.origin;
  const indexable =
    env.VITE_SITE_INDEXABLE === "true" &&
    parsed.protocol === "https:" &&
    !["localhost", "127.0.0.1"].includes(parsed.hostname) &&
    env.VERCEL_ENV !== "preview";
  return {
    plugins: [react(), seoPlugin(origin, indexable)],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    build: { target: "es2022", sourcemap: false },
  };
});
