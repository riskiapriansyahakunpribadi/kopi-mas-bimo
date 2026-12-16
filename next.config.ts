/*
 * JUDUL: next.config.ts untuk mengatur konfigurasi dasar Next.js dan sumber gambar eksternal Unsplash.
 * BOLEH DIUBAH: Array remotePatterns bila suatu saat menambah domain foto resmi selain Unsplash.
 * JANGAN DIHAPUS: Entri hostname images.unsplash.com karena seluruh foto proyek berasal dari Unsplash (berpengaruh ke src/components/ui/SafeImage.tsx).
 * BERPENGARUH KE: Seluruh halaman yang merender gambar dengan next/image dan proses npm run build.
 */

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;