import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { normalizeSiteUrl } from './src/seo/paths.js';

function siteOriginPlugin(siteUrl) {
  return {
    name: 'site-origin',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, 'VITE_');
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL);
  return {
    plugins: [react(), tailwindcss(), siteOriginPlugin(siteUrl)],
    ssr: {
      noExternal: ["lucide-react"],
    },
  };
});
