/*
 * JUDUL: src/data/outlets.ts menyimpan data lengkap tiga outlet Kopi Mas Bimo (Tebet, Cipete, Bintaro) termasuk alamat, jam buka, cerita, tiga foto, dan pesan WhatsApp.
 * BOLEH DIUBAH: Alamat jalan umum, jam operasional, paragraf cerita outlet, atau teks tombol WhatsApp.
 * JANGAN DIHAPUS: Ekspor outletsData karena dirujuk di beranda dan halaman Lokasi (berpengaruh ke OutletsPreview.tsx dan src/app/lokasi/page.tsx).
 * BERPENGARUH KE: Ringkasan tiga outlet di beranda dan halaman Lokasi (/lokasi).
 */

import type { OutletItem } from "@/types/content";

export const outletsData: OutletItem[] = [
  {
    slug: "tebet",
    name: "Kopi Mas Bimo Tebet",
    areaLabel: "Jakarta Selatan (Outlet Pertama)",
    sinceYear: "Sejak 2016",
    address:
      "Jalan Tebet Barat Dalam IV No. 14, Tebet, Jakarta Selatan 12810",
    phone: "+62 800 0000 0000",
    hours: "Setiap hari, 07.00 hingga 21.00 WIB",
    shortNote:
      "Bekas toko kelontong di gang tenang dengan meja bar kayu dan empat kursi awal.",
    stories: [
      "Di sinilah Kopi Mas Bimo bermula pada pertengahan 2016. Awalnya hanya ruang depan bekas toko kelontong milik Koh Aming yang kami cat ulang sendiri, diisi satu mesin espresso bekas dan empat kursi kayu jati.",
      "Meski sekarang bangkunya sudah bertambah sampai ke teras depan, suasananya masih sama: warga sekitar mampir sehabis lari pagi, karyawan membeli kopi sebelum masuk kantor, dan obrolan di depan mesin kasir jarang benar-benar sepi.",
    ],
    coverImageId: "outlet-tebet-1",
    galleryImageIds: ["outlet-tebet-1", "outlet-tebet-2", "outlet-tebet-3"],
    whatsappMessage:
      "Halo Kopi Mas Bimo Tebet, saya ingin menanyakan menu atau ketersediaan tempat hari ini.",
    ctaLabel: "Chat Outlet Tebet",
  },
  {
    slug: "cipete",
    name: "Kopi Mas Bimo Cipete",
    areaLabel: "Jakarta Selatan",
    sinceYear: "Sejak 2019",
    address:
      "Jalan Cipete Raya No. 63, Cipete Selatan, Jakarta Selatan 12410",
    phone: "+62 800 0000 0000",
    hours: "Setiap hari, 07.00 hingga 21.00 WIB",
    shortNote:
      "Meja panjang terang untuk bekerja santai, lengkap dengan bar seduh manual.",
    stories: [
      "Dibuka karena banyak langganan dari arah selatan yang mengeluh terlalu jauh bila harus ke Tebet setiap pagi. Outlet Cipete punya jendela lebar dengan cahaya alami yang nyaman dari pagi sampai sore.",
      "Di sudut bar ada rak khusus biji sangrai ringan untuk seduh manual. Banyak pekerja lepas dan warga sekitar duduk di meja kayu panjangnya sambil menikmati roti bakar srikaya dan flat white.",
    ],
    coverImageId: "outlet-cipete-1",
    galleryImageIds: ["outlet-cipete-1", "outlet-cipete-2", "outlet-cipete-3"],
    whatsappMessage:
      "Halo Kopi Mas Bimo Cipete, saya ingin menanyakan menu atau ketersediaan tempat hari ini.",
    ctaLabel: "Chat Outlet Cipete",
  },
  {
    slug: "bintaro",
    name: "Kopi Mas Bimo Bintaro",
    areaLabel: "Tangerang Selatan (Halaman Belakang)",
    sinceYear: "Sejak 2022",
    address:
      "Jalan Bintaro Utama 3A No. 27, Pondok Karya, Tangerang Selatan 15225",
    phone: "+62 800 0000 0000",
    hours: "Setiap hari, 07.00 hingga 21.00 WIB",
    shortNote:
      "Outlet terbesar kami dengan halaman belakang teduh dan sudut rak biji sangrai.",
    stories: [
      "Outlet Bintaro adalah rumah terbesar Kopi Mas Bimo. Selain ruang dalam yang lega untuk keluarga, bagian belakangnya berupa halaman terbuka berpagar bata merah yang teduh dinaungi pohon ketapang.",
      "Akhir pekan di Bintaro biasanya dipenuhi rombongan pesepeda pagi dan keluarga yang sarapan nasi telur serta pisang goreng keju. Di sudut ruangan juga tersedia rak lengkap kemasan 250 gram yang bisa langsung digiling di tempat.",
    ],
    coverImageId: "outlet-bintaro-1",
    galleryImageIds: ["outlet-bintaro-1", "outlet-bintaro-2", "outlet-bintaro-3"],
    whatsappMessage:
      "Halo Kopi Mas Bimo Bintaro, saya ingin menanyakan menu atau ketersediaan tempat hari ini.",
    ctaLabel: "Chat Outlet Bintaro",
  },
];