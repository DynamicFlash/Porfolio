import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Normalizes `VITE_BASE_PATH` so root and GitHub Pages subpaths end with `/`. */
function resolveBasePath(rawBase?: string): string {
  const normalized = rawBase?.trim().replace(/^\/+|\/+$/g, '');
  return normalized ? `/${normalized}/` : '/';
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: resolveBasePath(process.env.VITE_BASE_PATH),
});
