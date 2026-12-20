import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Social previews and canonical links need an absolute URL. Set SITE_URL to
// override; on Vercel the production domain is picked up automatically.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '');

function siteMeta(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      const absolute = siteUrl
        ? `<link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />`
        : '';
      return html.replace('<!--site-url-->', absolute).replaceAll('%OG_IMAGE%', `${siteUrl}/og.png`);
    },
  };
}

export default defineConfig({
  plugins: [react(), siteMeta()],
  // The server-rendered page and the first client render must agree on "now".
  define: { __BUILD_TIME__: JSON.stringify(Date.now()) },
  server: { port: 5173 },
  build: { outDir: 'dist' },
});
