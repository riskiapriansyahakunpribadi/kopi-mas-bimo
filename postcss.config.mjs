/*
 * JUDUL: postcss.config.mjs untuk memuat plugin Tailwind CSS dan Autoprefixer saat kompilasi CSS.
 * BOLEH DIUBAH: Umumnya tidak perlu diubah selama proyek memakai Tailwind CSS v3.4.
 * JANGAN DIHAPUS: Plugin tailwindcss karena seluruh kelas utilitas di komponen tidak akan diproses (berpengaruh ke src/app/globals.css).
 * BERPENGARUH KE: Seluruh tampilan visual pada semua halaman.
 */

/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;