export const SITE = {
  ad: "ALKEV'in Sesi",
  slogan: 'ALKEV Öğrenci Birliği Meclisi destekli öğrenci haber kanalı',
  instagram: 'https://www.instagram.com/alkevinsesi/', // TODO: gerçek hesap
  eposta: 'alkevinsesi@example.com', // TODO: gerçek e-posta
  youtube: '', // YouTube açılınca buraya bağlantı yazın
};

// İçerikte "/uploads/..." diye yazılan yolları site köküne (base) göre düzeltir.
export const u = (p?: string) =>
  !p ? '' : /^https?:/.test(p) ? p : import.meta.env.BASE_URL.replace(/\/$/, '') + (p.startsWith('/') ? p : '/' + p);
export const tarih = (d: Date) => d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
