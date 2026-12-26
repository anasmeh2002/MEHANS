import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** After the normal build, writes one ready-made HTML file per page, plus the sitemap. */
function prerender(): Plugin {
  let root = '';
  let outDir = '';
  return {
    name: 'prerender',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const ssrDir = resolve(root, '.prerender');
      await build({
        root,
        configFile: false,
        logLevel: 'warn',
        plugins: [react()],
        ssr: { noExternal: true },
        build: {
          ssr: 'src/entry-server.tsx',
          outDir: ssrDir,
          emptyOutDir: true,
          copyPublicDir: false,
          rollupOptions: { output: { entryFileNames: 'entry.mjs' } },
        },
      });
      const site = await import(pathToFileURL(resolve(ssrDir, 'entry.mjs')).href);
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');

      for (const page of site.pages) {
        const html = template
          .replace('<html lang="en">', () => `<html lang="${page.lang}"${page.lang === 'ar' ? ' dir="rtl" class="rtl"' : ''}>`)
          .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => site.headTags(page))
          .replace('<div id="root"></div>', () => `<div id="root">${site.render(page)}</div>`);
        const file = resolve(outDir, page.path === '/' ? 'index.html' : `.${page.path}.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
      writeFileSync(resolve(outDir, 'sitemap.xml'), site.sitemap());
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), prerender()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
