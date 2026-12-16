/*
 * JUDUL: src/app/page.tsx merender halaman beranda lengkap Kopi Mas Bimo dan memeriksa ketersediaan file video hero di sisi server.
 * BOLEH DIUBAH: Urutan komponen bagian beranda jika suatu saat ingin ditata ulang.
 * JANGAN DIHAPUS: Pengecekan existsSync untuk public/videos/hero.mp4 dan lima komponen beranda utama (berpengaruh ke halaman akar /).
 * BERPENGARUH KE: Tampilan utama situs pada alamat akar (/).
 */

import fs from "node:fs";
import path from "node:path";
import { HeroVideo } from "@/components/home/HeroVideo";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { KitchenFeed } from "@/components/home/KitchenFeed";
import { OutletsPreview } from "@/components/home/OutletsPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  const heroVideoFile = path.join(
    process.cwd(),
    "public",
    "videos",
    "hero.mp4"
  );
  const hasHeroVideo = fs.existsSync(heroVideoFile);

  return (
    <>
      <HeroVideo hasHeroVideo={hasHeroVideo} />
      <WelcomeSection />
      <KitchenFeed />
      <OutletsPreview />
      <TestimonialsSection />
    </>
  );
}