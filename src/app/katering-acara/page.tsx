/*
 * JUDUL: src/app/katering-acara/page.tsx merender halaman Katering dan Acara Kopi Mas Bimo berisi ringkasan tiga paket dan formulir lengkap permintaan acara.
 * BOLEH DIUBAH: Pengantar halaman atau susunan kartu paket katering.
 * JANGAN DIHAPUS: Pembacaan cateringPackages dari src/data/voucher.ts dan pemanggilan komponen CateringForm (berpengaruh ke menu navigasi Katering dan Acara).
 * BERPENGARUH KE: Tampilan rute /katering-acara.
 */

import type { Metadata } from "next";
import { cateringPackages } from "@/data/voucher";
import { BIMO_STAGGER } from "@/lib/motion";
import { CateringForm } from "@/components/pages/CateringForm";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Reveal } from "@/components/ui/Reveal";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
  SectionTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Katering dan Acara",
  description:
    "Layanan kopi literan, meja bar kopi keliling dengan barista, dan bingkisan biji kopi untuk rapat kantor, pernikahan, dan acara komunitas.",
};

export default function KateringAcaraPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Bawa Kedai ke Acara Anda</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Katering dan Acara
          </PageTitle>
          <BodyText size="lg" className="mt-4">
            Dari kopi literan untuk rapat pagi di kantor sampai meja bar espresso lengkap dengan dua barista untuk pernikahan dan kumpul keluarga. Sebaiknya hubungi kami minimal lima hari sebelum tanggal acara.
          </BodyText>
        </div>

        {/* Tiga pilihan paket singkat */}
        <section
          aria-labelledby="judul-paket-katering"
          className="mt-10 sm:mt-12"
        >
          <h2 id="judul-paket-katering" className="sr-only">
            Pilihan Paket Katering Kopi Mas Bimo
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {cateringPackages.map((pkg, index) => (
              <Reveal
                key={pkg.name}
                delay={index * BIMO_STAGGER.photos}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-sharp border border-line bg-mist p-6">
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brick">
                    {pkg.capacity}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-charcoal">
                    {pkg.name}
                  </h3>
                  <BodyText size="sm" className="mt-3">
                    {pkg.description}
                  </BodyText>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <BrickMotif className="my-14 sm:my-16" />

        <section aria-label="Formulir permintaan katering">
          <div className="mb-8 text-center">
            <Eyebrow>Jadwalkan Acara</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              Ceritakan Kebutuhan Acara Anda
            </SectionTitle>
          </div>
          <CateringForm />
        </section>
      </Container>
    </div>
  );
}