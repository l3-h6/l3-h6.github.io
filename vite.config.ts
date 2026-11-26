import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig, runnerImport, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import glsl from "vite-plugin-glsl";

const SITE = "https://pratikneupane.dev";
const escapeAttr = (s: string) =>
  s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// GitHub Pages serves /project/x from project/x.html with status 200, so each project gets its own
// indexable page with its own title/description/canonical instead of the 404.html SPA fallback.
const projectPages = (): Plugin => ({
  name: "project-pages",
  apply: "build",
  async closeBundle() {
    const { module } = await runnerImport<{
      projectIds: string[];
      projectModules: { en: Record<string, { default: { title: string; description: string } }> };
    }>("./src/content/projects/index.ts");
    const html = readFileSync("dist/index.html", "utf8");
    const title = html.match(/<title>(.*?)<\/title>/)![1]!;
    const description = html.match(/name="description"\s+content="([^"]*)"/)![1]!;
    const urls = [`${SITE}/`];

    mkdirSync("dist/project", { recursive: true });
    for (const id of module.projectIds) {
      const project = module.projectModules.en[id].default;
      const url = `${SITE}/project/${id}`;
      urls.push(url);
      writeFileSync(
        `dist/project/${id}.html`,
        html
          .replaceAll(title, escapeAttr(`${project.title} | Pratik Neupane`))
          .replaceAll(description, escapeAttr(`${project.title}: ${project.description}`))
          .replace(`<link rel="canonical" href="${SITE}/"`, `<link rel="canonical" href="${url}"`)
          .replace(`<meta property="og:url" content="${SITE}/"`, `<meta property="og:url" content="${url}"`),
      );
    }

    writeFileSync(
      "dist/sitemap.xml",
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${u}</loc></url>`)
        .join("\n")}\n</urlset>\n`,
    );
  },
});

export default defineConfig({
  plugins: [
    projectPages(),
    vue(),
    glsl({
      include: ["**/*.glsl", "**/*.vert", "**/*.frag"],
      defaultExtension: "glsl",
      warnDuplicatedImports: false,
    }),
  ],
  server: {
    port: 3000,
    strictPort: true,
    host: true,
  },
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx", ".json", ".ogg", ".wav", ".glsl", ".ktx2"],
  },
  assetsInclude: ["**/*.svg", "**/*.gltf", "**/*.glb", "**/*.png", "**/*.jpg", "**/*.ktx2"],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "/src/assets/styles/mixins.scss";`,
      },
    },
  },
  build: {
    outDir: "./dist",
    sourcemap: false,
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        inlineDynamicImports: false,
        assetFileNames: "assets/[hash].[ext]",
        entryFileNames: "chunks/[name]-[hash].js",
        chunkFileNames: "chunks/[hash].js",
      },
    },
  },
});
