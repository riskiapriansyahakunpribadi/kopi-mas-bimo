/*
 * JUDUL: src/data/menu.ts menyimpan daftar menu harian bergaya papan tulis kedai dalam tiga kategori (Kopi, Non Kopi, Makanan).
 * BOLEH DIUBAH: Nama minuman, deskripsi singkat, atau harga satuan menu.
 * JANGAN DIHAPUS: Ekspor menuCategories dan menuItems (berpengaruh ke src/components/pages/MenuBoard.tsx dan src/app/menu/page.tsx).
 * BERPENGARUH KE: Halaman Menu Hari Ini (/menu).
 */

import type { MenuCategoryId, MenuItem } from "@/types/content";

export const menuCategories: { id: MenuCategoryId; label: string; note: string }[] = [
  {
    id: "kopi",
    label: "Kopi",
    note: "Tersedia pilihan panas dan es. Bisa minta tambahan susu oat di meja kasir.",
  },
  {
    id: "non-kopi",
    label: "Non Kopi",
    note: "Pilihan hangat dan dingin untuk teman nongkrong yang sedang mengurangi kafein.",
  },
  {
    id: "makanan",
    label: "Makanan",
    note: "Dimasak dan dipanggang langsung saat dipesan dari dapur kecil kami.",
  },
];

export const menuItems: MenuItem[] = [
  // Kategori Kopi (Rp 20.000 sampai Rp 34.000)
  {
    id: "kopi-espresso",
    category: "kopi",
    name: "Espresso",
    description: "Ekstraksi ganda Blend Bu Ratna, pekat dengan sisa rasa cokelat hitam.",
    price: 20000,
  },
  {
    id: "kopi-americano",
    category: "kopi",
    name: "Americano",
    description: "Espresso ganda dipadu air mineral panas atau es batu bersih.",
    price: 22000,
  },
  {
    id: "kopi-susu-mas-bimo",
    category: "kopi",
    name: "Kopi Susu Mas Bimo",
    description: "Racikan rumah sejak 2016: espresso, susu segar, dan gula aren cair buatan dapur.",
    price: 24000,
  },
  {
    id: "kopi-tubruk-pak-rt",
    category: "kopi",
    name: "Kopi Tubruk Pak RT",
    description: "Seduhan klasik bubuk kasar tanpa saring, manis tipis atau pahit sesuai selera.",
    price: 22000,
  },
  {
    id: "kopi-cappuccino",
    category: "kopi",
    name: "Cappuccino",
    description: "Espresso dengan busa susu lembut dan seimbang untuk diminum hangat.",
    price: 28000,
  },
  {
    id: "kopi-flat-white",
    category: "kopi",
    name: "Flat White",
    description: "Rasio kopi lebih terasa dengan tekstur susu halus di cangkir 180 mililiter.",
    price: 30000,
  },
  {
    id: "kopi-cafe-latte",
    category: "kopi",
    name: "Cafe Latte",
    description: "Espresso halus dengan porsi susu segar lebih banyak, tersedia panas atau dingin.",
    price: 30000,
  },
  {
    id: "kopi-seduh-manual",
    category: "kopi",
    name: "Seduh Manual V60",
    description: "Pilihan biji sangrai ringan berganti setiap minggu sesuai panen petani mitra.",
    price: 34000,
  },

  // Kategori Non Kopi (Rp 24.000 sampai Rp 36.000)
  {
    id: "non-teh-tarik",
    category: "non-kopi",
    name: "Teh Tarik Kampung",
    description: "Teh hitam pekat ditarik bersama susu kental dan sedikit rempah hangat.",
    price: 24000,
  },
  {
    id: "non-es-teh-sereh",
    category: "non-kopi",
    name: "Teh Sereh Jeruk Nipis",
    description: "Seduhan teh wangi dengan rebusan sereh segar dan perasan jeruk nipis.",
    price: 24000,
  },
  {
    id: "non-coklat-panas",
    category: "non-kopi",
    name: "Coklat Panas Tebet",
    description: "Bubuk kakao pekat diaduk dengan susu segar panas tanpa pemanis berlebih.",
    price: 28000,
  },
  {
    id: "non-matcha-susu",
    category: "non-kopi",
    name: "Matcha Susu",
    description: "Bubuk teh hijau diseduh kocok tangan bersama susu dingin atau panas.",
    price: 34000,
  },
  {
    id: "non-susu-jahe-aren",
    category: "non-kopi",
    name: "Susu Jahe Gula Aren",
    description: "Jahe bakar geprek, susu hangat, dan gula aren untuk sore mendung.",
    price: 26000,
  },
  {
    id: "non-coklat-hazelnut",
    category: "non-kopi",
    name: "Es Coklat Kacang Panggang",
    description: "Coklat pekat dingin dengan sirup kacang panggang buatan dapur sendiri.",
    price: 36000,
  },

  // Kategori Makanan (Rp 18.000 sampai Rp 38.000)
  {
    id: "makan-roti-bakar-kaya",
    category: "makanan",
    name: "Roti Bakar Srikaya Mentega",
    description: "Dua lembar roti tawar tebal dipanggang mentega asin dengan selai srikaya pandan.",
    price: 18000,
  },
  {
    id: "makan-roti-bakar-coklat",
    category: "makanan",
    name: "Roti Bakar Cokelat Keju",
    description: "Roti panggang renyah isi meses cokelat dan parutan keju gurih.",
    price: 22000,
  },
  {
    id: "makan-pisang-goreng",
    category: "makanan",
    name: "Pisang Goreng Keju Gula Aren",
    description: "Pisang kepok digoreng garing saat dipesan, ditaburi keju parut dan gula aren.",
    price: 24000,
  },
  {
    id: "makan-singkong-bawang",
    category: "makanan",
    name: "Singkong Goreng Bawang Putih",
    description: "Singkong rebus empuk lalu digoreng renyah, disajikan bersama sambal kecap.",
    price: 22000,
  },
  {
    id: "makan-nasi-telur",
    category: "makanan",
    name: "Nasi Telur Pontianak Mas Bimo",
    description: "Nasi hangat, telur ceplok pinggiran garing, kecap manis bawang, dan kerupuk.",
    price: 28000,
  },
  {
    id: "makan-nasi-ayam-suwir",
    category: "makanan",
    name: "Nasi Ayam Suwir Kemangi",
    description: "Ayam suwir berbumbu rumahan pedas sedang dengan nasi putih dan timun segar.",
    price: 38000,
  },
];