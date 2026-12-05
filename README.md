# ALKEV'in Sesi web sitesi

ALKEV Öğrenci Birliği Meclisi destekli öğrenci haber kanalının arşiv ve vitrin sitesi (Astro, GitHub Pages).

- **İçerik ekleme:** [Pages CMS](https://app.pagescms.org) ile GitHub hesabınızdan girip bülten, podcast, Instagram paylaşımı ve ekip kaydı ekleyin. Kaydedince site birkaç dakikada güncellenir.
- **Yerel çalıştırma:** `npm install && npm run dev`
- **Ayarlar:** hesap bağlantıları ve e-posta `src/site.ts` içindedir.
- **Alan adı değişimi:** Settings → Secrets and variables → Actions → Variables bölümüne `SITE` (ör. `https://sesi.okul.k12.tr`) ve `BASE` (boş bırakın) ekleyin; Pages → Custom domain'e alan adını yazın.
