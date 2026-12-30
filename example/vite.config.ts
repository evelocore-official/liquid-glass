import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const npm = (file: string) => fileURLToPath(new URL(`../npm/${file}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()], // tailwind compiles ../npm/styles.css
  resolve: {
    // use the package source in ../npm, so you can check it before publishing
    alias: [
      { find: /^@evelocore\/liquid-glass$/, replacement: npm('index.ts') },
      { find: /^@evelocore\/liquid-glass\/styles\.css$/, replacement: npm('styles.css') },
    ],
    dedupe: ['react', 'react-dom', 'lucide-react'],
  },
  server: { fs: { allow: ['..'] } },
  base: '/liquid-glass/',
});
