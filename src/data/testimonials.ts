/*
 * JUDUL: src/data/testimonials.ts menyimpan tiga kutipan singkat pelanggan untuk bagian "Kata Mereka" di halaman beranda.
 * BOLEH DIUBAH: Nama depan dengan inisial, nama outlet, atau isi kutipan pelanggan.
 * JANGAN DIHAPUS: Ekspor testimonialsData karena digunakan pada src/components/home/TestimonialsSection.tsx.
 * BERPENGARUH KE: Bagian kelima pada halaman beranda.
 */

import type { TestimonialItem } from "@/types/content";

export const testimonialsData: TestimonialItem[] = [
  {
    id: "kata-1",
    authorName: "Andi R.",
    outletVisited: "Langganan Outlet Tebet",
    quote:
      "Kopi Susu Mas Bimo tidak pernah berubah rasanya sejak pertama saya pindah ke Tebet. Baristanya hafal pesanan saya tanpa gula tambahan, jadi mampir pagi selalu cepat dan menyenangkan.",
  },
  {
    id: "kata-2",
    authorName: "Laras M.",
    outletVisited: "Langganan Outlet Cipete",
    quote:
      "Meja kayunya lega, cahayanya terang, dan tidak berisik berlebihan. Roti bakar srikaya plus flat white hangat jadi paket wajib setiap kali butuh tempat tenang untuk kerja.",
  },
  {
    id: "kata-3",
    authorName: "Hendra K.",
    outletVisited: "Langganan Outlet Bintaro",
    quote:
      "Halaman belakang di Bintaro nyaman sekali buat sarapan bareng keluarga di hari Minggu. Pulangnya saya hampir selalu bawa satu bungkus Blend Bu Ratna yang langsung digiling buat stok di rumah.",
  },
];