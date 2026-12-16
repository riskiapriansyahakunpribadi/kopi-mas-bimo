/*
 * JUDUL: src/data/voucher.ts menyimpan pilihan nominal Voucher Kopi Mas Bimo serta paket singkat Katering dan Acara.
 * BOLEH DIUBAH: Pilihan nominal voucher, masa berlaku, atau uraian paket katering kopi keliling.
 * JANGAN DIHAPUS: Ekspor voucherAmounts, voucherTerms, dan cateringPackages (berpengaruh ke halaman /voucher dan /katering-acara).
 * BERPENGARUH KE: Halaman Voucher (/voucher) dan Katering dan Acara (/katering-acara).
 */

export const voucherAmounts: { value: number; note: string }[] = [
  {
    value: 100000,
    note: "Pas untuk tiga hingga empat gelas kopi dan camilan ringan.",
  },
  {
    value: 250000,
    note: "Cocok untuk hadiah ulang tahun teman kantor atau dua bungkus biji kopi.",
  },
  {
    value: 500000,
    note: "Bisa dipakai berkali-kali untuk ngopi santai maupun belanja stok bulanan.",
  },
];

export const voucherTerms: string[] = [
  "Voucher dapat ditukarkan untuk seluruh menu minuman, makanan, dan biji kopi di outlet Tebet, Cipete, serta Bintaro.",
  "Tersedia versi kartu cetak di amplop bata merah (diambil di outlet) atau kode digital lewat WhatsApp.",
  "Masa berlaku voucher adalah 6 bulan sejak tanggal pembelian dikonfirmasi admin.",
];

export const cateringPackages: {
  name: string;
  capacity: string;
  description: string;
}[] = [
  {
    name: "Kopi Galon dan Kotak Kudapan",
    capacity: "20 hingga 60 orang",
    description:
      "Botol kopi literan (Kopi Susu Mas Bimo, Americano, Teh Tarik) lengkap dengan gelas kertas, es batu terpisah, dan roti bakar potong untuk rapat kantor atau arisan.",
  },
  {
    name: "Meja Bar Kopi Keliling",
    capacity: "60 hingga 250 orang",
    description:
      "Dua barista kami datang membawa mesin espresso portabel dan pilihan menu kopi serta non kopi segar yang diseduh langsung di lokasi acara Anda.",
  },
  {
    name: "Bingkisan Biji Kopi Acara",
    capacity: "Minimal 25 bungkus",
    description:
      "Kemasan biji kopi 100 gram atau 250 gram dengan label ucapan khusus untuk suvenir pernikahan, syukuran, atau acara komunitas.",
  },
];