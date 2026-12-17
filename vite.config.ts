import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const n8nTarget = env.VITE_N8N_TARGET || 'https://mritunjay17.app.n8n.cloud';
  const basePath = env.VITE_BASE_PATH || '/';

  return {
    base: basePath,
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      proxy: {
        '/n8n': {
          target: n8nTarget,
          changeOrigin: true,
          secure: true,
          rewrite: (path) => path.replace(/^\/n8n/, ''),
        },
      },
    },
  };
});
