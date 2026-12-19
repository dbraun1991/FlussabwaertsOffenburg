import { defineConfig } from 'vite';

// ADR 0006: relativer base, damit dist/ auch unter einem Unterpfad (GitHub Pages) läuft
export default defineConfig({
  base: './',
});
