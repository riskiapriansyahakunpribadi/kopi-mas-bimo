/*
 * JUDUL: src/app/menu/page.tsx merender halaman Menu Hari Ini Kopi Mas Bimo dengan papan harga bertab dan tautan ke outlet serta toko biji kopi.
 * BOLEH DIUBAH: Paragraf pengantar atau bagian catatan tambahan di bawah papan menu.
 * JANGAN DIHAPUS: Pemanggilan komponen MenuBoard dari src/components/pages/MenuBoard.tsx (berpengaruh ke rute /menu).
 * BERPENGARUH KE: Tampilan rute /menu.
 */

import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/format";
import { MenuBoard } from "@/components/pages/MenuBoard";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
  SectionTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Menu Hari Ini",
  description:
    "Daftar harga kopi, non kopi, dan makanan rumahan harian di Kopi Mas Bimo Tebet, Cipete, dan Bintaro.",
};

export default function MenuPage() {
  const orderAskHref = buildWhatsAppUrl(
    "Halo Kopi Mas Bimo, saya ingin menanyakan ketersediaan menu dan biji seduh manual hari ini."
  );

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Pengantar halaman Menu */}
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Tersedia di Tiga Outlet</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Menu Hari Ini
          </PageTitle>
          <BodyText size="lg" className="mt-4">
            Racikan harian dari meja bar dan dapur kecil kami. Gunakan tab di bawah (atau tombol panah kiri dan kanan di keyboard) untuk melihat daftar Kopi, Non Kopi, dan Makanan.
          </BodyText>
        </div>

        {/* Papan tulis menu interaktif */}
        <div className="mt-10 sm:mt-12">
          <MenuBoard />
        </div>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Ajakan seduh di rumah dan cek lokasi */}
        <Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-sharp border border-line bg-mist p-6 sm:p-8">
              <div>
                <Eyebrow>Bawa Pulang ke Rumah</Eyebrow>
                <SectionTitle as="h2" className="mt-2">
                  Biji Kopi Sangrai 250 Gram
                </SectionTitle>
                <BodyText size="sm" className="mt-3">
                  Suka rasa Kopi Susu Mas Bimo atau seduh manual pagi tadi? Enam racikan biji sangrai kami tersedia dalam kemasan 250 gram dan bisa digiling sesuai alat seduh di rumah.
                </BodyText>
              </div>
              <div className="mt-6">
                <Button href="/toko" variant="espresso">
                  Buka Toko Biji Kopi
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-sharp border border-line bg-paper p-6 sm:p-8">
              <div>
                <Eyebrow>Pesan Rombongan Kantor</Eyebrow>
                <SectionTitle as="h2" className="mt-2">
                  Tanya Stok atau Pesan Dulu
                </SectionTitle>
                <BodyText size="sm" className="mt-3">
                  Ingin pesan beberapa gelas sekaligus supaya langsung siap ambil saat tiba di kedai? Hubungi admin kami di jam operasional ({siteConfig.operatingHours}).
                </BodyText>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={orderAskHref} external variant="mustard">
                  Tanya Menu via WhatsApp
                </Button>
                <Button href="/lokasi" variant="outline">
                  Lihat Tiga Outlet
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}