/*
 * JUDUL: src/app/mitra/page.tsx merender halaman Mitra berisi daftar petani, koperasi kopi, dan pemasok lokal karangan yang bekerja sama dengan Kopi Mas Bimo.
 * BOLEH DIUBAH: Pengantar halaman atau ajakan kerja sama pengadaan bahan lokal di bagian bawah.
 * JANGAN DIHAPUS: Pembacaan partnersData dari src/data/partners.ts dan pemanggilan buildWhatsAppUrl (berpengaruh ke tautan Mitra di Footer dan menu hamburger).
 * BERPENGARUH KE: Tampilan rute /mitra.
 */

import type { Metadata } from "next";
import { partnersData } from "@/data/partners";
import { buildWhatsAppUrl } from "@/lib/format";
import { BIMO_STAGGER } from "@/lib/motion";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import { MapPinIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
  SectionTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Mitra Petani dan Pemasok",
  description:
    "Koperasi petani kopi dan perajin pangan lokal yang memasok biji sangrai, roti tawar, dan gula aren untuk Kopi Mas Bimo.",
};

export default function MitraPage() {
  const supplierWhatsAppHref = buildWhatsAppUrl(
    "Halo Kopi Mas Bimo, saya ingin memperkenalkan hasil panen atau bahan pangan lokal untuk kerja sama pemasok."
  );

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Pengantar halaman Mitra */}
        <section aria-labelledby="judul-halaman-mitra">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Eyebrow>Dari Kebun ke Cangkir</Eyebrow>
              <PageTitle as="h1" className="mt-3">
                <span id="judul-halaman-mitra">
                  Mitra Petani dan Pemasok Lokal
                </span>
              </PageTitle>
              <BodyText size="lg" className="mt-4">
                Secangkir kopi pagi dan sepiring roti bakar hangat di kedai kami tidak berdiri sendiri. Kami bekerja langsung dengan kelompok petani kopi, pembuat roti, dan perajin gula aren yang menjaga mutu panen dari musim ke musim.
              </BodyText>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sharp border border-line bg-mist">
                <SafeImage
                  imageId="kitchen-02"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </div>
            </div>
          </div>
        </section>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Daftar empat koperasi dan pemasok */}
        <section aria-label="Daftar mitra petani dan pemasok Kopi Mas Bimo">
          <div className="grid gap-6 md:grid-cols-2">
            {partnersData.map((partner, index) => (
              <Reveal
                key={partner.id}
                delay={(index % 2) * BIMO_STAGGER.photos}
                className="h-full"
              >
                <article className="flex h-full flex-col justify-between rounded-sharp border border-line bg-mist p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-brick">
                      <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{partner.region}</span>
                    </div>

                    <h2 className="mt-3 font-serif text-xl text-charcoal sm:text-2xl">
                      {partner.name}
                    </h2>

                    <p className="mt-2 inline-block rounded-sharp border border-line bg-paper px-3 py-1 font-sans text-xs font-medium text-espresso">
                      {partner.contribution}
                    </p>

                    <BodyText size="sm" className="mt-4">
                      {partner.description}
                    </BodyText>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Pita ajakan ke Toko dan peluang kerja sama pemasok */}
        <Reveal>
          <div className="rounded-sharp border border-line bg-paper p-6 text-center sm:p-10">
            <Eyebrow>Cicipi Hasil Panen Mereka</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              Tersedia dalam Kemasan Sangrai 250 Gram
            </SectionTitle>
            <BodyText size="sm" className="mx-auto mt-3 max-w-xl">
              Biji dari koperasi mitra kami sangrai segar setiap pekan untuk racikan Blend Bu Ratna, Blend Cak Dul, Blend Mpok Siti, hingga Blend Mas Joko.
            </BodyText>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button href="/toko" variant="espresso">
                Cicipi Biji Kopi di Toko
              </Button>
              <Button href={supplierWhatsAppHref} external variant="outline">
                Tawarkan Kerja Sama Pemasok
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}