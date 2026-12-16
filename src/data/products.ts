/*
 * JUDUL: src/data/products.ts menyimpan enam produk biji kopi 250 gram bertema tokoh tetangga fiktif lengkap dengan asal, tingkat sangrai, proses, catatan rasa, warna pita label berstandar kontras AA, dan pilihan gilingan.
 * BOLEH DIUBAH: Harga kemasan 250 gram, catatan rasa, saran seduh, atau deskripsi cerita tokoh tetangga.
 * JANGAN DIHAPUS: Keenam slug produk, daftar grindOptions, serta fungsi getProductBySlug (berpengaruh ke halaman /toko, /toko/[slug], dan fitur keranjang belanja).
 * BERPENGARUH KE: Katalog toko, filter asal dan sangrai, halaman detail biji kopi, kemasan SVG, dan pesan keranjang WhatsApp.
 */

import type { GrindOption, ProductItem, RoastLevel } from "@/types/content";

export const grindOptions: GrindOption[] = [
  "Biji Utuh",
  "Giling Halus (Espresso)",
  "Giling Sedang (V60 dan Filter)",
  "Giling Kasar (Tubruk dan French Press)",
];

export const roastLevelFilters: ("Semua" | RoastLevel)[] = [
  "Semua",
  "Ringan",
  "Sedang",
  "Gelap",
];

export const productsData: ProductItem[] = [
  {
    slug: "blend-bu-ratna",
    name: "Blend Bu Ratna",
    characterRole: "Tetangga sebelah gang yang selalu bangun pukul lima",
    characterVariant: "ratna",
    weightLabel: "250 gram",
    price: 112000,
    origin: "Jawa Barat dan Aceh",
    roastLevel: "Sedang",
    process: "Basah (Full Washed)",
    tastingNotes: ["Cokelat susu", "Kacang panggang", "Gula merah ringan"],
    shortDescription:
      "Campuran andalan meja bar Kopi Mas Bimo. Seimbang untuk kopi susu harian maupun americano pagi.",
    story:
      "Dinamai dari Bu Ratna, tetangga pertama yang rajin menyapa tiap pagi sambil menanyakan apakah mesin espresso sudah panas. Karakternya ramah, tidak terlalu asam, dan mudah disukai siapa saja di rumah.",
    brewSuggestion:
      "Gunakan 18 gram kopi untuk 36 gram hasil espresso dalam 27 detik, atau rasio 1 banding 15 untuk seduh saring dengan air 90 derajat Celsius.",
    bagAccentColor: "#E9C23A",
  },
  {
    slug: "blend-pak-rt",
    name: "Blend Pak RT",
    characterRole: "Penggemar kopi hitam mantap di pos ronda sore",
    characterVariant: "pak-rt",
    weightLabel: "250 gram",
    price: 95000,
    origin: "Lampung dan Jawa Timur",
    roastLevel: "Gelap",
    process: "Natural dan Basah",
    tastingNotes: ["Cokelat hitam", "Karamil pekat", "Rempah tipis"],
    shortDescription:
      "Sangrai gelap bertubuh tebal dengan rasa pahit bersih. Paling pas untuk kopi tubruk dan kopi susu gula aren.",
    story:
      "Pak RT selalu bilang kopi harus terasa mantap meski sudah ditambah es batu penuh. Racikan ini memadukan robusta pilihan dan arabika agar aromanya tetap kuat dari tegukan pertama sampai akhir.",
    brewSuggestion:
      "Seduh 15 gram gilingan kasar dengan 180 mililiter air mendidih 94 derajat Celsius untuk tubruk klasik, aduk perlahan lalu diamkan 3 menit.",
    bagAccentColor: "#B5524A",
  },
  {
    slug: "blend-cak-dul",
    name: "Blend Cak Dul",
    characterRole: "Penjaga bengkel sepeda yang hobi ngobrol sampai malam",
    characterVariant: "cak-dul",
    weightLabel: "250 gram",
    price: 124000,
    origin: "Flores Manggarai",
    roastLevel: "Sedang",
    process: "Semi Basah (Honey)",
    tastingNotes: ["Madu hutan", "Jeruk manis", "Kacang mede"],
    shortDescription:
      "Biji dari lereng Manggarai dengan manis madu alami dan tubuh sedang yang bersih di lidah.",
    story:
      "Cak Dul mampir tiap habis menutup bengkel sepedanya dan selalu minta kopi hitam tanpa gula. Profil manis alami dari proses honey membuatnya enak diminum hangat maupun dingin.",
    brewSuggestion:
      "Cocok untuk V60 atau mokapot. Gunakan 15 gram kopi giling sedang dengan 240 mililiter air bersuhu 91 derajat Celsius dalam tiga kali tuangan.",
    bagAccentColor: "#8C6239",
  },
  {
    slug: "blend-mpok-siti",
    name: "Blend Mpok Siti",
    characterRole: "Pembuat kue rumahan yang paling peka soal aroma",
    characterVariant: "mpok-siti",
    weightLabel: "250 gram",
    price: 138000,
    origin: "Aceh Gayo",
    roastLevel: "Ringan",
    process: "Basah (Full Washed)",
    tastingNotes: ["Bunga melati", "Apel hijau", "Teh hitam manis"],
    shortDescription:
      "Sangrai ringan yang wangi dan segar dengan keasaman rapi. Dirancang khusus untuk seduh manual di rumah.",
    story:
      "Setiap kali Mpok Siti membawa kue talam ke kedai, ia memilih kopi yang ringan dan harum agar tidak menutupi rasa kue buatannya. Racikan Gayo ini menjaga aroma bunga tetap muncul jelas.",
    brewSuggestion:
      "Seduh dengan V60 atau Kalita memakai 14 gram kopi dan 225 mililiter air 92 derajat Celsius. Targetkan waktu seduh selesai sekitar 2 menit 30 detik.",
    bagAccentColor: "#5E7153",
  },
  {
    slug: "blend-koh-aming",
    name: "Blend Koh Aming",
    characterRole: "Pemilik toko kelontong lama sebelum kedai ini berdiri",
    characterVariant: "koh-aming",
    weightLabel: "250 gram",
    price: 105000,
    origin: "Sumatra Utara",
    roastLevel: "Gelap",
    process: "Giling Basah",
    tastingNotes: ["Kakao panggang", "Gula kelapa", "Kayu manis halus"],
    shortDescription:
      "Gaya kopitiam tradisional dengan aroma cokelat tua yang hangat dan sisa rasa manis lembut.",
    story:
      "Koh Aming adalah pemilik lama bangunan toko kelontong di Tebet yang kami sewa pada 2016. Racikan ini dibuat sebagai pengingat pada secangkir kopi pekat hangat yang dulu ia seduh dengan saringan kain.",
    brewSuggestion:
      "Nikmat diseduh dengan saringan kain, French press, atau mokapot. Tambahkan sedikit susu kental atau susu segar bila suka gaya kopitiam.",
    bagAccentColor: "#6B4E3D",
  },
  {
    slug: "blend-mas-joko",
    name: "Blend Mas Joko",
    characterRole: "Arsitek tetangga yang doyan coba metode seduh baru",
    characterVariant: "mas-joko",
    weightLabel: "250 gram",
    price: 148000,
    origin: "Bali Kintamani",
    roastLevel: "Ringan",
    process: "Natural",
    tastingNotes: ["Jeruk keprok", "Beri merah", "Sirup tebu"],
    shortDescription:
      "Lot pilihan proses natural dari dataran tinggi Kintamani dengan rasa buah segar dan manis panjang.",
    story:
      "Mas Joko selalu datang membawa buku sketsa dan bertanya biji apa yang paling beda minggu ini. Proses jemur utuh memberi karakter buah cerah yang menyenangkan diminum sebagai es kopi saring.",
    brewSuggestion:
      "Coba metode Japanese iced coffee: 16 gram kopi, 110 gram es batu di wadah bawah, dan 140 mililiter air 92 derajat Celsius dituang bertahap.",
    bagAccentColor: "#9A5B1F",
  },
];

export const originFilters: string[] = [
  "Semua",
  ...Array.from(new Set(productsData.map((product) => product.origin))),
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsData.find((product) => product.slug === slug);
}