/*
 * JUDUL: src/config/site.ts sebagai pusat konfigurasi identitas kedai, alamat pusat, jam operasional, dan nomor WhatsApp.
 * BOLEH DIUBAH: Nilai whatsappNumber, phoneDisplay, headOfficeAddress, operatingHours, email, dan defaultWhatsAppMessage.
 * JANGAN DIHAPUS: Nama ekspor siteConfig beserta properti whatsappNumber, name, headOfficeAddress, dan operatingHours (berpengaruh ke src/lib/format.ts, Header.tsx, Footer.tsx, CartDrawer.tsx, dan seluruh formulir WhatsApp).
 * BERPENGARUH KE: Seluruh tautan WhatsApp, metadata halaman, footer, halaman Lokasi, Toko, Voucher, Katering, dan Kontak.
 */

export const siteConfig = {
  name: "Kopi Mas Bimo",
  shortName: "KOPI MAS BIMO",
  tagline: "Kedai Kopi Tetangga di Jakarta Selatan",
  description:
    "Kopi Mas Bimo adalah kedai kopi tetangga yang bermula dari bekas toko kelontong di Tebet sejak 2016. Menyajikan kopi harian, makanan rumahan, dan biji kopi sangrai segar.",
  siteUrl: "https://kopimasbimo.id",
  /*
   * Cara mengganti nomor WhatsApp:
   * Ubah nilai di bawah dengan kode negara Indonesia (62) diikuti nomor tanpa angka 0 di depan, tanpa spasi atau tanda baca.
   * Contoh untuk 0812-3456-7890, tulis: "6281234567890"
   */
  whatsappNumber: "6280000000000",
  phoneDisplay: "+62 800 0000 0000",
  email: "halo@kopimasbimo.id",
  headOfficeArea: "Tebet, Jakarta Selatan",
  headOfficeAddress:
    "Jalan Tebet Barat Dalam IV No. 14, Tebet, Jakarta Selatan 12810",
  operatingHours: "Setiap hari, 07.00 hingga 21.00 WIB",
  defaultWhatsAppMessage:
    "Halo Kopi Mas Bimo, saya ingin menanyakan info menu dan outlet hari ini.",
  copyrightYear: 2026,
} as const;