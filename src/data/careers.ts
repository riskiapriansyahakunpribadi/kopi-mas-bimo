/*
 * JUDUL: src/data/careers.ts menyimpan ajakan "Gabung Keluarga" dan daftar posisi kerja terbuka di Kopi Mas Bimo.
 * BOLEH DIUBAH: Posisi yang dibuka, lokasi penempatan outlet, syarat kerja, atau isi pesan lamaran WhatsApp.
 * JANGAN DIHAPUS: Ekspor careerIntro dan openPositions (berpengaruh ke src/app/karier/page.tsx).
 * BERPENGARUH KE: Halaman Karier (/karier).
 */

import type { CareerItem } from "@/types/content";

export const careerIntro = {
  eyebrow: "Karier di Kopi Mas Bimo",
  title: "Gabung Keluarga",
  description:
    "Kami mencari orang-orang yang senang menyapa pagi, rapi menjaga meja kerja, dan mau belajar menyeduh kopi dengan sabar. Pengalaman di bar sangat membantu, tetapi kemauan belajar dan sikap ramah kepada tetangga jauh lebih utama.",
};

export const openPositions: CareerItem[] = [
  {
    id: "pos-barista-cipete",
    title: "Barista Penuh Waktu",
    outlet: "Outlet Cipete",
    type: "Penuh Waktu (5 hari kerja)",
    summary:
      "Bertanggung jawab menyiapkan minuman espresso, seduh manual, menjaga kebersihan bar, dan melayani pelanggan di meja kasir.",
    requirements: [
      "Senang berinteraksi dengan pelanggan secara ramah dan santai",
      "Bersedia bekerja pada sif pagi mulai pukul 06.30 atau sif sore",
      "Pernah mengoperasikan mesin espresso menjadi nilai tambah, pelatihan tetap disediakan",
    ],
    whatsappMessage:
      "Halo Kopi Mas Bimo, saya ingin melamar posisi Barista Penuh Waktu untuk Outlet Cipete.",
  },
  {
    id: "pos-dapur-bintaro",
    title: "Kru Dapur dan Kudapan",
    outlet: "Outlet Bintaro",
    type: "Penuh Waktu (5 hari kerja)",
    summary:
      "Menyiapkan roti bakar, pisang goreng, nasi telur, serta menjaga stok bahan segar dan kebersihan dapur sepanjang jam buka.",
    requirements: [
      "Teliti menjaga takaran resep dan kebersihan peralatan masak",
      "Terbiasa bekerja sigap saat jam sarapan akhir pekan ramai",
      "Domisili sekitar Bintaro atau Tangerang Selatan diutamakan",
    ],
    whatsappMessage:
      "Halo Kopi Mas Bimo, saya ingin melamar posisi Kru Dapur dan Kudapan untuk Outlet Bintaro.",
  },
  {
    id: "pos-barista-paruh-waktu",
    title: "Barista Akhir Pekan",
    outlet: "Outlet Tebet dan Bintaro",
    type: "Paruh Waktu (Sabtu dan Minggu)",
    summary:
      "Membantu tim bar pada jam ramai akhir pekan, mulai dari penyajian kopi hingga pengemasan biji kopi giling untuk dibawa pulang.",
    requirements: [
      "Terbuka untuk mahasiswa atau pekerja yang luang pada hari Sabtu dan Minggu",
      "Komunikatif, tepat waktu, dan suka bekerja dalam tim kecil",
      "Bersedia mengikuti dua hari pengenalan resep di Outlet Tebet",
    ],
    whatsappMessage:
      "Halo Kopi Mas Bimo, saya ingin melamar posisi Barista Akhir Pekan di Kopi Mas Bimo.",
  },
];