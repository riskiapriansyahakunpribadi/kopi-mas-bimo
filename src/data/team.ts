/*
 * JUDUL: src/data/team.ts menyimpan cerita awal Kopi Mas Bimo, nilai kedai, dan deretan empat potret tim dengan nama depan karangan.
 * BOLEH DIUBAH: Paragraf cerita Mas Bimo, nilai kedai, atau biodata singkat tiap anggota tim.
 * JANGAN DIHAPUS: Ekspor aboutStory, shopValues, dan teamMembers (berpengaruh ke src/app/kenalan/page.tsx).
 * BERPENGARUH KE: Halaman Kenalan (/kenalan).
 */

import type { TeamMember } from "@/types/content";

export const aboutStory = {
  eyebrow: "Kenalan Dulu",
  title: "Dari Bekas Toko Kelontong ke Ruang Kumpul Tiga Lingkungan",
  lead: "Mas Bimo membuka kedai pertama pada 2016 di bekas toko kelontong di sebuah gang tenang di Tebet, berbekal satu mesin espresso bekas dan empat kursi kayu.",
  paragraphs: [
    "Tidak ada rencana muluk saat pintu pertama dibuka. Niat awalnya cuma satu: membuat kedai kopi di dekat rumah yang kopinya enak, harganya masuk akal untuk diminum setiap hari, dan orang tidak canggung datang memakai sandal jepit.",
    "Minggu pertama yang datang hanya tetangga sebelah pagar. Lama kelamaan tetangga mengajak rekan kantor, rekan kantor membawa keluarga di akhir pekan, dan kebiasaan menyapa pelanggan dengan nama depan tetap kami jaga sampai sekarang di tiga outlet.",
  ],
};

export const shopValues: { number: string; title: string; description: string }[] = [
  {
    number: "01",
    title: "Kopi Harian yang Jujur",
    description:
      "Kami menyangrai biji segar setiap minggu agar rasa di cangkir konsisten, tanpa menumpuk sirup manis untuk menutupi kualitas kopi.",
  },
  {
    number: "02",
    title: "Duduk Santai Tanpa Sungkan",
    description:
      "Mau mampir lima menit beli kopi bawa pulang atau duduk dua jam menyelesaikan tulisan, semua tamu disambut dengan hangat yang sama.",
  },
  {
    number: "03",
    title: "Dekat dengan Petani dan Tetangga",
    description:
      "Sebagian besar bahan pangan kami ambil dari pemasok lokal dan koperasi petani kopi langsung agar perputaran manfaat tetap terasa di sekitar.",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "tim-bimo",
    name: "Bimo",
    role: "Pendiri dan Tukang Sangrai",
    bio: "Masih paling senang datang paling pagi di Tebet untuk mencicipi tarikan espresso pertama dan mengobrol dengan langganan lama.",
    imageId: "team-01",
  },
  {
    id: "tim-sari",
    name: "Sari",
    role: "Kepala Bar dan Pelatihan",
    bio: "Menjaga resep kopi susu dan kalibrasi mesin di tiga outlet agar rasa segelas flat white di Bintaro sama persis dengan di Tebet.",
    imageId: "team-02",
  },
  {
    id: "tim-bagas",
    name: "Bagas",
    role: "Koordinator Seduh Manual dan Biji",
    bio: "Orang yang paling bersemangat mencicipi sampel panen baru dari kebun mitra dan membantu tamu memilih biji untuk diseduh di rumah.",
    imageId: "team-03",
  },
  {
    id: "tim-nanda",
    name: "Nanda",
    role: "Penanggung Jawab Dapur dan Katering",
    bio: "Peracik selai srikaya pandan, gula aren dapur, sekaligus pengatur bar kopi keliling untuk acara pernikahan maupun rapat kantor.",
    imageId: "team-04",
  },
];