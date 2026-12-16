/*
 * JUDUL: src/types/content.ts berisi definisi tipe TypeScript bersama untuk seluruh data konten dan fitur keranjang belanja.
 * BOLEH DIUBAH: Menambah properti opsional jika struktur konten diperluas pada masa mendatang.
 * JANGAN DIHAPUS: Interface utama (ImageAsset, MenuItem, ProductItem, OutletItem, TeamMember, TestimonialItem, PartnerItem, CareerItem, CartItem) karena diimpor di seluruh folder src/data dan src/components.
 * BERPENGARUH KE: Pemeriksaan tipe TypeScript di seluruh file data dan halaman.
 */

export interface ImageAsset {
  id: string;
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  ratio: string;
  unsplashKeyword: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export type MenuCategoryId = "kopi" | "non-kopi" | "makanan";

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
}

export type RoastLevel = "Ringan" | "Sedang" | "Gelap";

export type GrindOption =
  | "Biji Utuh"
  | "Giling Halus (Espresso)"
  | "Giling Sedang (V60 dan Filter)"
  | "Giling Kasar (Tubruk dan French Press)";

export interface ProductItem {
  slug: string;
  name: string;
  characterRole: string;
  characterVariant: "ratna" | "pak-rt" | "cak-dul" | "mpok-siti" | "koh-aming" | "mas-joko";
  weightLabel: string;
  price: number;
  origin: string;
  roastLevel: RoastLevel;
  process: string;
  tastingNotes: string[];
  shortDescription: string;
  story: string;
  brewSuggestion: string;
  bagAccentColor: string;
}

export interface CartItem {
  productSlug: string;
  productName: string;
  price: number;
  grind: GrindOption;
  quantity: number;
}

export interface OutletItem {
  slug: string;
  name: string;
  areaLabel: string;
  sinceYear: string;
  address: string;
  phone: string;
  hours: string;
  shortNote: string;
  stories: string[];
  coverImageId: string;
  galleryImageIds: [string, string, string];
  whatsappMessage: string;
  ctaLabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageId: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  outletVisited: string;
  quote: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  region: string;
  contribution: string;
  description: string;
}

export interface CareerItem {
  id: string;
  title: string;
  outlet: string;
  type: string;
  summary: string;
  requirements: string[];
  whatsappMessage: string;
}

export interface KitchenPhotoItem {
  id: string;
  imageId: string;
  caption: string;
  locationTag: string;
}