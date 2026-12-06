import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolveSiteUrl } from './src/seo/siteUrl.js';

const siteUrl = resolveSiteUrl(globalThis.process?.env?.VITE_SITE_URL);

function siteOriginHtml() {
  return {
    name: 'site-origin-html',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl);
    },
  };
}

export default defineConfig({
  plugins: [siteOriginHtml(), react(), tailwindcss()],
  ssr: {
    noExternal: ["lucide-react"],
  },
});
