/*
 * JUDUL: src/data/home.ts menyimpan teks hero video, sambutan beranda, tombol utama, dan 8 foto kisi "Dari Dapur Kami".
 * BOLEH DIUBAH: Kalimat sambutan, teks tombol, atau keterangan pada tiap foto dapur.
 * JANGAN DIHAPUS: Ekspor heroVideoData, welcomeContent, dan kitchenFeedItems (berpengaruh ke seluruh komponen di src/components/home/).
 * BERPENGARUH KE: Halaman beranda (src/app/page.tsx).
 */

import type { KitchenPhotoItem } from "@/types/content";

export const heroVideoData = {
  videoSrc: "/videos/hero.mp4",
  posterImageId: "hero-poster",
  captionLabel: "Suasana pagi di bar Kopi Mas Bimo",
};

export const welcomeContent = {
  heading:
    "Selamat datang di Kopi Mas Bimo, kedai kopi tetangga di Jakarta Selatan.",
  paragraph:
    "Berawal dari bekas toko kelontong di Tebet pada 2016 dengan satu mesin espresso bekas dan empat kursi kayu. Pintu kami buka sejak pukul tujuh pagi untuk obrolan singkat, kopi yang konsisten, dan roti bakar hangat sebelum berangkat kerja.",
  featuredImageId: "home-welcome-shop",
  primaryCta: {
    label: "Lihat Menu Hari Ini",
    href: "/menu",
  },
  secondaryCta: {
    label: "Cari Outlet Terdekat",
    href: "/lokasi",
  },
};

export const kitchenFeedSection = {
  eyebrow: "Catatan Harian Kedai",
  title: "Dari Dapur Kami",
  subtitle:
    "Potongan keseharian di balik meja bar, rak toples biji sangrai, hingga meja kayu dekat jendela. Klik foto mana saja untuk melihat ukuran penuh.",
};

export const kitchenFeedItems: KitchenPhotoItem[] = [
  {
    id: "dapur-01",
    imageId: "kitchen-01",
    caption: "Flat white pagi dengan susu segar yang baru dikukus pelan.",
    locationTag: "Bar Tebet",
  },
  {
    id: "dapur-02",
    imageId: "kitchen-02",
    caption: "Biji Blend Bu Ratna yang baru turun dari pendingin sangrai.",
    locationTag: "Ruang Sangrai",
  },
  {
    id: "dapur-03",
    imageId: "kitchen-03",
    caption: "Roti bakar cokelat keju hangat pesanan rutin sebelum pukul sembilan.",
    locationTag: "Dapur Cipete",
  },
  {
    id: "dapur-04",
    imageId: "kitchen-04",
    caption: "Kopi Susu Mas Bimo siap dinikmati hangat di meja kayu depan.",
    locationTag: "Teras Tebet",
  },
  {
    id: "dapur-05",
    imageId: "kitchen-05",
    caption: "Kalibrasi tarikan espresso setiap pagi sebelum pintu dibuka.",
    locationTag: "Bar Cipete",
  },
  {
    id: "dapur-06",
    imageId: "kitchen-06",
    caption: "Deretan cangkir kopi hangat yang baru keluar dari meja bar.",
    locationTag: "Bar Bintaro",
  },
  {
    id: "dapur-07",
    imageId: "kitchen-07",
    caption: "Seduh manual pelan untuk yang tidak sedang diburu jadwal rapat.",
    locationTag: "Bar Tebet",
  },
  {
    id: "dapur-08",
    imageId: "kitchen-08",
    caption: "Meja kayu dekat jendela yang paling cepat terisi saat sore hujan.",
    locationTag: "Halaman Bintaro",
  },
];