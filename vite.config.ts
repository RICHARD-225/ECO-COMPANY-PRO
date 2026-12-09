import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss()],
    define: {
      // Cette clé est destinée à être utilisée côté navigateur par Web3Forms.
      'import.meta.env.WEB3FORMS_ACCESS_KEY': JSON.stringify(env.WEB3FORMS_ACCESS_KEY ?? ''),
    },
    build: {
      rolldownOptions: {
        output: {
          // Bibliothèques dans des fichiers séparés : mieux mises en cache entre deux déploiements.
          codeSplitting: {
            groups: [
              { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
              { name: 'router', test: /node_modules[\\/]react-router/ },
              { name: 'gsap', test: /node_modules[\\/](gsap|@gsap|lenis)[\\/]/ },
              { name: 'icons', test: /node_modules[\\/]lucide-react/ },
            ],
          },
        },
      },
    },
  };
});
