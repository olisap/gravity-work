import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function apiPreconnectPlugin(apiOrigin) {
  return {
    name: 'api-preconnect',
    transformIndexHtml(html) {
      if (!apiOrigin) return html;
      const tags = [
        `<link rel="dns-prefetch" href="${apiOrigin}">`,
        `<link rel="preconnect" href="${apiOrigin}" crossorigin>`
      ].join('\n    ');
      return html.replace('</head>', `    ${tags}\n  </head>`);
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  let apiOrigin = '';
  try {
    const raw = env.VITE_API_BASE || process.env.VITE_API_BASE || '';
    if (raw) apiOrigin = new URL(raw).origin;
  } catch {}

  return {
    plugins: [react(), apiPreconnectPlugin(apiOrigin)],
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true
        }
      }
    }
  };
});
