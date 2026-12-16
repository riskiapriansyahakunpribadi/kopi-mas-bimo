/*
 * JUDUL: src/data/navigation.ts menyimpan susunan tautan bilah navigasi utama, dropdown Kontak, menu geser hamburger, dan tautan footer.
 * BOLEH DIUBAH: Urutan tautan atau penambahan halaman baru selama rute yang dituju tersedia di src/app.
 * JANGAN DIHAPUS: Ekspor desktopNavLinks, contactDropdownLinks, hamburgerMenuLinks, dan footerLegalLinks (berpengaruh ke src/components/layout/Header.tsx dan Footer.tsx).
 * BERPENGARUH KE: Bilah navigasi abu terang desktop, menu geser ponsel, dan footer seluruh halaman.
 */

import type { NavLinkItem } from "@/types/content";

// Mengikuti struktur bilah navigasi abu terang pada referensi sebelum dropdown "+ Kontak"
export const desktopNavLinks: NavLinkItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Lokasi", href: "/lokasi" },
  { label: "Kenalan", href: "/kenalan" },
  { label: "Toko", href: "/toko" },
  { label: "Voucher", href: "/voucher" },
  { label: "Katering dan Acara", href: "/katering-acara" },
];

export const contactDropdownLabel = "+ Kontak";

export const contactDropdownLinks: NavLinkItem[] = [
  { label: "Pertanyaan Umum", href: "/kontak" },
  { label: "Karier", href: "/karier" },
];

export const hamburgerMenuLinks: NavLinkItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Menu Hari Ini", href: "/menu" },
  { label: "Lokasi", href: "/lokasi" },
  { label: "Kenalan", href: "/kenalan" },
  { label: "Toko Biji Kopi", href: "/toko" },
  { label: "Voucher", href: "/voucher" },
  { label: "Katering dan Acara", href: "/katering-acara" },
  { label: "Pertanyaan Umum", href: "/kontak" },
  { label: "Karier", href: "/karier" },
  { label: "Mitra Petani", href: "/mitra" },
];

export const footerQuickLinks: NavLinkItem[] = [
  { label: "Menu", href: "/menu" },
  { label: "Lokasi", href: "/lokasi" },
  { label: "Toko", href: "/toko" },
  { label: "Kontak", href: "/kontak" },
];

export const footerLegalLinks: NavLinkItem[] = [
  { label: "Mitra", href: "/mitra" },
  { label: "Syarat dan Ketentuan", href: "/syarat-ketentuan" },
  { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
];