/*
 * JUDUL: src/lib/motion.ts menyimpan kurva animasi dan durasi standar untuk menjaga keseragaman gerak di seluruh situs.
 * BOLEH DIUBAH: Angka durasi atau jeda bila ingin menyesuaikan ritme animasi saat pemolesan di Tahap 10.
 * JANGAN DIHAPUS: Ekspor BIMO_EASE, BIMO_DURATION, BIMO_STAGGER, dan BIMO_VIEWPORT (berpengaruh ke seluruh komponen Framer Motion di Tahap 4 hingga Tahap 10).
 * BERPENGARUH KE: Transisi header, menu hamburger, lightbox, keranjang belanja, dan animasi gulir.
 */

export const BIMO_EASE = [0.22, 1, 0.36, 1] as const;

export const BIMO_DURATION = {
  fast: 0.22,
  header: 0.3,
  base: 0.48,
} as const;

export const BIMO_STAGGER = {
  menu: 0.04,
  photos: 0.07,
} as const;

export const BIMO_VIEWPORT = {
  once: true,
  amount: 0.08,
} as const;