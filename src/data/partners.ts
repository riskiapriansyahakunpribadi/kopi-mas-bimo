/*
 * JUDUL: src/data/partners.ts menyimpan daftar petani, koperasi kopi, dan pemasok lokal karangan untuk halaman Mitra.
 * BOLEH DIUBAH: Nama koperasi, daerah asal, atau uraian kerja sama.
 * JANGAN DIHAPUS: Ekspor partnersData (berpengaruh ke src/app/mitra/page.tsx).
 * BERPENGARUH KE: Halaman Mitra (/mitra) yang terhubung dari footer dan menu hamburger.
 */

import type { PartnerItem } from "@/types/content";

export const partnersData: PartnerItem[] = [
  {
    id: "mitra-gayo",
    name: "Koperasi Tani Lereng Takengon",
    region: "Aceh Tengah",
    contribution: "Biji Arabika Gayo proses basah",
    description:
      "Kelompok petani dataran tinggi yang memasok biji utama untuk Blend Mpok Siti dan campuran espresso rumah kami sejak 2018.",
  },
  {
    id: "mitra-manggarai",
    name: "Kebun Kopi Wae Rebo Hulu",
    region: "Manggarai, Flores",
    contribution: "Biji Arabika proses honey",
    description:
      "Petani keluarga yang memetik ceri kopi merah secara bertahap dan menjemurnya di para-para kayu untuk karakter manis madu alami pada Blend Cak Dul.",
  },
  {
    id: "mitra-kintamani",
    name: "Kelompok Kebun Subak Kopi Catur",
    region: "Kintamani, Bali",
    contribution: "Biji Arabika proses natural",
    description:
      "Kebun tumpang sari kopi dan jeruk yang menjaga pengolahan pascapanen bersih untuk menghasilkan aroma buah cerah pada Blend Mas Joko.",
  },
  {
    id: "mitra-pangan",
    name: "Dapur Roti dan Gula Aren Cikini",
    region: "Jakarta dan Lebak",
    contribution: "Roti tawar panggang dan gula aren cetak",
    description:
      "Pemasok roti tawar potong tebal yang dikirim setiap subuh dan perajin gula aren murni dari Lebak untuk sirup Kopi Susu Mas Bimo.",
  },
];