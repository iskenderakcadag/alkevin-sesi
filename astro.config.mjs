import { defineConfig } from 'astro/config';

// Okul alan adına geçince Actions değişkenlerinde SITE=https://sesi.okul.k12.tr ve BASE=/ yazmak yeterli.
// Varsayılan: https://iskenderakcadag.github.io/alkevin-sesi
export default defineConfig({
  site: process.env.SITE || 'https://iskenderakcadag.github.io',
  base: process.env.BASE || '/alkevin-sesi',
  trailingSlash: 'always',
});
