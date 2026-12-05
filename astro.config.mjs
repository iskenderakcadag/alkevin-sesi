import { defineConfig } from 'astro/config';

// Okul alan adına geçince Actions'ta SITE ve BASE değişkenlerini değiştirmek yeterli.
// Varsayılan: https://iskenderakcadag.github.io/alkevin-sesi
export default defineConfig({
  site: process.env.SITE || 'https://iskenderakcadag.github.io',
  base: process.env.BASE ?? '/alkevin-sesi',
  trailingSlash: 'always',
});
