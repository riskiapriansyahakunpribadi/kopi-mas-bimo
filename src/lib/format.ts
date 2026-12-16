/*
 * JUDUL: src/lib/format.ts menyediakan pemformat angka Rupiah Indonesia dan pembuat tautan WhatsApp terpusat.
 * BOLEH DIUBAH: Format tampilan teks awalan mata uang jika suatu saat diperlukan.
 * JANGAN DIHAPUS: Fungsi formatRupiah dan buildWhatsAppUrl (berpengaruh ke seluruh tampilan harga menu, toko, voucher, keranjang belanja, dan formulir kontak).
 * BERPENGARUH KE: Konsistensi harga dan fungsi pembukaan WhatsApp di seluruh halaman.
 */

import { siteConfig } from "@/config/site";

// Pemformatan deterministik mencegah perbedaan output antara server Node dan peramban klien.
export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = rounded
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp ${formatted}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  const finalMessage =
    message && message.trim().length > 0
      ? message.trim()
      : siteConfig.defaultWhatsAppMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(finalMessage)}`;
}