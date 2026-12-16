/*
 * JUDUL: tailwind.config.ts untuk menghubungkan token desain warna berbasis kanal RGB, huruf, dan bentuk ke kelas Tailwind.
 * BOLEH DIUBAH: Penambahan utilitas jarak atau ukuran layar jika dibutuhkan pada pengembangan lanjutan.
 * JANGAN DIHAPUS: Pemetaan warna (mustard, paper, mist, charcoal, stone, espresso, brick, mortar) dan fontFamily karena dipakai di seluruh komponen (berpengaruh ke semua file di src/components dan src/app).
 * BERPENGARUH KE: Seluruh antarmuka halaman desktop dan ponsel.
 */

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mustard: "rgb(var(--color-mustard-rgb) / <alpha-value>)",
        paper: "rgb(var(--color-white-rgb) / <alpha-value>)",
        mist: "rgb(var(--color-mist-rgb) / <alpha-value>)",
        charcoal: "rgb(var(--color-text-primary-rgb) / <alpha-value>)",
        stone: "rgb(var(--color-text-secondary-rgb) / <alpha-value>)",
        espresso: "rgb(var(--color-espresso-rgb) / <alpha-value>)",
        brick: "rgb(var(--color-brick-rgb) / <alpha-value>)",
        "brick-dark": "rgb(var(--color-brick-dark-rgb) / <alpha-value>)",
        mortar: "rgb(var(--color-mortar-rgb) / <alpha-value>)",
        line: "var(--color-border)",
      },
      fontFamily: {
        serif: ["var(--font-young-serif)", "Georgia", "serif"],
        sans: ["var(--font-hanken-grotesk)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sharp: "2px",
        crisp: "4px",
      },
      maxWidth: {
        sheet: "1140px",
      },
      transitionTimingFunction: {
        bimo: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;