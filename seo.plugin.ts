import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { runnerImport, type Plugin } from "vite";

// Restates the parts of src/content/types.ts used here: importing it pulls browser code into the Node type-check.
type Project = {
  title: string;
  description?: string;
  seoDescription?: string;
  live?: string;
  components?: { type: string; props: { title?: string; items?: string[] } }[];
};
type Writing = { title: string; description: string; date: string; url: string; mediumUrl?: string };

const SITE = "https://pratikneupane.dev";
const NAME = "Pratik Neupane";

const toText = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const escapeHtml = (s: string) =>
  toText(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Fails the build when index.html changes shape, instead of silently shipping pages with the wrong tags.
const swap = (html: string, from: string, to: string) => {
  if (!html.includes(from)) throw new Error(`seo-pages: "${from}" not found in index.html`);
  return html.replaceAll(from, () => to);
};

const withBody = (html: string, body: string) => swap(html, '<div id="app"></div>', `<div id="app">${body}</div>`);
const withJsonLd = (html: string, graph: object[]) => {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return swap(html, "</head>", `<script type="application/ld+json">${json}</script>\n  </head>`);
};

const list = (items: readonly string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
const link = (href: string, text: string) => `<a href="${href}">${escapeHtml(text)}</a>`;

// The app renders everything with JavaScript. This writes the same content into the built HTML for crawlers
// and link previews that don't run it; Vue replaces it when it mounts, behind the preloader.
// GitHub Pages serves /project/x from project/x.html, so each project is a real page with its own tags.
export const seoPages = (): Plugin => ({
  name: "seo-pages",
  apply: "build",
  async closeBundle() {
    const [{ module: projects }, { module: articles }, { module: contact }] = await Promise.all([
      runnerImport<{
        projectIds: string[];
        projectModules: { en: Record<string, { default: Project }> };
      }>("./src/content/projects/index.ts"),
      runnerImport<{ writing: Writing[] }>("./src/content/writing.ts"),
      runnerImport<{ social: { url: string; name: string }[] }>("./src/content/social.ts"),
    ]);
    const copy: Record<string, string> = JSON.parse(
      readFileSync("src/i18n/messages/namespaces/common/en.json", "utf8"),
    );
    const html = readFileSync("dist/index.html", "utf8");
    const title = html.match(/<title>(.*?)<\/title>/)![1]!;
    const description = html.match(/name="description"\s+content="([^"]*)"/)![1]!;
    const canonical = `<link rel="canonical" href="${SITE}/" />`;
    const robots = 'content="index, follow, max-image-preview:large"';

    const pages = projects.projectIds.map((id) => {
      const project = projects.projectModules.en[id]!.default;
      if (!project.seoDescription) throw new Error(`seo-pages: ${id} has no seoDescription`);
      return {
        ...project,
        seoDescription: project.seoDescription,
        path: `/project/${id}`,
        url: `${SITE}/project/${id}`,
      };
    });

    mkdirSync("dist/project", { recursive: true });
    for (const page of pages) {
      const sections = (page.components ?? []).flatMap((component) =>
        component.props.items
          ? `<h2>${escapeHtml(component.props.title ?? "")}</h2>${list(component.props.items.map(escapeHtml))}`
          : [],
      );
      let out = swap(html, title, escapeHtml(`${page.title} | ${NAME}`));
      out = swap(out, description, escapeHtml(page.seoDescription));
      out = swap(out, canonical, `<link rel="canonical" href="${page.url}" />`);
      out = swap(out, `property="og:url" content="${SITE}/"`, `property="og:url" content="${page.url}"`);
      out = withJsonLd(out, [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: NAME, item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: toText(page.title), item: page.url },
          ],
        },
      ]);
      out = withBody(
        out,
        `<main><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.description ?? "")}</p>${sections.join("")}` +
          `${page.live ? `<p>${link(page.live, copy["live-view"]!)}</p>` : ""}<p>${link("/", copy["back-to-home"]!)}</p></main>`,
      );
      writeFileSync(`dist${page.path}.html`, out);
    }

    // Same app, but unknown addresses must not be indexed or claim to be the home page
    writeFileSync("dist/404.html", swap(swap(html, canonical, ""), robots, 'content="noindex, follow"'));

    const home = withJsonLd(html, [
      { "@type": "WebSite", "@id": `${SITE}/#website`, name: NAME, url: `${SITE}/`, inLanguage: ["en", "ne"] },
      {
        "@type": "ProfilePage",
        "@id": `${SITE}/#profile`,
        url: `${SITE}/`,
        name: title,
        isPartOf: { "@id": `${SITE}/#website` },
        mainEntity: { "@id": `${SITE}/#person` },
      },
      ...articles.writing.map((item) => ({
        "@type": "Article",
        headline: item.title,
        description: item.description,
        url: item.url,
        datePublished: item.date,
        author: { "@type": "Person", "@id": `${SITE}/#person`, name: NAME, url: `${SITE}/` },
        ...(item.mediumUrl && { sameAs: item.mediumUrl }),
      })),
    ]);
    writeFileSync(
      "dist/index.html",
      withBody(
        home,
        `<main><h1>${NAME}</h1><p>${escapeHtml(copy["job-title"]!)}</p><p>${escapeHtml(copy["about-intro"]!)}</p>` +
          `<h2>${escapeHtml(copy["projects"]!)}</h2>${list(pages.map((page) => `${link(page.path, page.title)}: ${escapeHtml(page.seoDescription)}`))}` +
          `<h2>${escapeHtml(copy["writing"]!)}</h2>${list(articles.writing.map((item) => `${link(item.url, item.title)}: ${escapeHtml(item.description)}`))}` +
          `<h2>${escapeHtml(copy["contact"]!)}</h2>${list(contact.social.map((item) => link(item.url, item.name)))}</main>`,
      ),
    );

    writeFileSync(
      "dist/sitemap.xml",
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[
        `${SITE}/`,
        ...pages.map((page) => page.url),
      ]
        .map((url) => `  <url><loc>${url}</loc></url>`)
        .join("\n")}\n</urlset>\n`,
    );
  },
});
