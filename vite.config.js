import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Vite bundles and fingerprints index.html, style.css, script.js, favicon.svg,
 * and profile.jpeg into dist/assets/ automatically — so only resume.pdf needs
 * to be copied to dist/ to preserve its stable ./resume.pdf download path and
 * avoid duplicate image files in production output.
 */
function copyResumeToDist() {
  return {
    name: 'copy-resume-to-dist',
    closeBundle() {
      const source = resolve(__dirname, 'resume.pdf');
      if (!existsSync(source)) return;
      const distDir = resolve(__dirname, 'dist');
      mkdirSync(distDir, { recursive: true });
      cpSync(source, resolve(distDir, 'resume.pdf'));
    },
  };
}

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 4096,
  },
  plugins: [copyResumeToDist()],
  server: {
    port: 5173,
    open: true,
  },
});
