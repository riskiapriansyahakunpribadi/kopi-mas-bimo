/*
 * JUDUL: src/app/lokasi/page.tsx merender halaman Lokasi lengkap berisi tiga outlet Kopi Mas Bimo (Tebet, Cipete, Bintaro) beserta alamat, jam buka, dua paragraf cerita, deretan tiga foto, dan tombol WhatsApp tiap outlet.
 * BOLEH DIUBAH: Teks pengantar atas halaman atau susunan tombol pintasan outlet.
 * JANGAN DIHAPUS: Pembacaan outletsData dari src/data/outlets.ts, id anchor tiap outlet (tebet, cipete, bintaro), serta pemanggilan buildWhatsAppUrl (berpengaruh ke tautan dari OutletsPreview.tsx dan Header.tsx).
 * BERPENGARUH KE: Tampilan rute /lokasi dan navigasi lompat dari beranda.
 */

import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { outletsData } from "@/data/outlets";
import { buildWhatsAppUrl } from "@/lib/format";
import { BIMO_STAGGER } from "@/lib/motion";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import { ClockIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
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
  title: "Lokasi Outlet",
  description:
    "Alamat, jam buka, cerita, dan foto tiga outlet Kopi Mas Bimo di Tebet, Cipete, dan Bintaro.",
};

export default function LokasiPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Pengantar halaman Lokasi */}
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Tiga Rumah Kopi Mas Bimo</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Lokasi Outlet
          </PageTitle>
          <BodyText size="lg" className="mt-4">
            Semua pintu kami buka setiap hari sejak pukul tujuh pagi. Pilih outlet yang paling dekat dari rute Anda, mampir duduk sebentar, atau sapa dulu lewat WhatsApp.
          </BodyText>

          {/* Pintasan cepat menuju tiap outlet */}
          <nav
            aria-label="Pintasan outlet"
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            {outletsData.map((outlet) => {
              const shortLabel = outlet.name.replace("Kopi Mas Bimo ", "");
              return (
                <a
                  key={outlet.slug}
                  href={`#${outlet.slug}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sharp border border-line bg-mist px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors duration-[220ms] hover:border-espresso hover:bg-espresso hover:text-paper"
                >
                  {shortLabel}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Daftar lengkap tiga outlet */}
        <div className="mt-14 space-y-16 sm:mt-16 sm:space-y-20">
          {outletsData.map((outlet, outletIndex) => {
            const outletWhatsAppHref = buildWhatsAppUrl(outlet.whatsappMessage);

            return (
              <section
                key={outlet.slug}
                id={outlet.slug}
                aria-labelledby={`judul-outlet-${outlet.slug}`}
                className="scroll-mt-36 lg:scroll-mt-44"
              >
                {outletIndex > 0 && <BrickMotif className="mb-14 sm:mb-16" />}

                <Reveal>
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Kolom kiri: judul, informasi alamat, nomor, jam buka, dan tombol WhatsApp */}
                    <div className="lg:col-span-5">
                      <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-brick">
                        {outlet.sinceYear} ({outlet.areaLabel})
                      </p>
                      <h2
                        id={`judul-outlet-${outlet.slug}`}
                        className="mt-2 font-serif text-2xl text-charcoal sm:text-3xl"
                      >
                        {outlet.name}
                      </h2>

                      <dl className="mt-6 space-y-4 border-t border-line pt-5 font-sans text-sm">
                        <div className="flex items-start gap-3">
                          <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brick" />
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-stone">
                              Alamat
                            </dt>
                            <dd className="mt-1 leading-[1.65] text-charcoal">
                              {outlet.address}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-brick" />
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-stone">
                              Nomor Telepon dan WhatsApp
                            </dt>
                            <dd className="mt-1">
                              <a
                                href={outletWhatsAppHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[32px] items-center font-medium text-espresso underline decoration-espresso/30 underline-offset-4 transition-colors hover:decoration-espresso"
                              >
                                {siteConfig.phoneDisplay}
                              </a>
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brick" />
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-stone">
                              Jam Buka
                            </dt>
                            <dd className="mt-1 text-charcoal">
                              {outlet.hours}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      <div className="mt-6">
                        <Button
                          href={outletWhatsAppHref}
                          external
                          variant="espresso"
                          className="w-full sm:w-auto"
                        >
                          {outlet.ctaLabel}
                        </Button>
                      </div>
                    </div>

                    {/* Kolom kanan: dua paragraf cerita outlet */}
                    <div className="flex flex-col justify-center space-y-4 rounded-sharp border border-line bg-mist p-6 sm:p-8 lg:col-span-7">
                      <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-stone">
                        Cerita Singkat Outlet
                      </p>
                      {outlet.stories.map((paragraph) => (
                        <BodyText key={paragraph} tone="primary">
                          {paragraph}
                        </BodyText>
                      ))}
                    </div>
                  </div>
                </Reveal>

                {/* Deretan tiga foto per outlet */}
                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {outlet.galleryImageIds.map((imageId, photoIndex) => (
                    <Reveal
                      key={imageId}
                      delay={photoIndex * BIMO_STAGGER.photos}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sharp border border-line bg-mist">
                        <SafeImage
                          imageId={imageId}
                          fill
                          sizes="(max-width: 640px) 100vw, 310px"
                          className="transition-transform duration-500 ease-bimo hover:scale-[1.03]"
                        />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Pita ajakan melihat menu harian */}
        <BrickMotif className="my-14 sm:my-16" />

        <Reveal>
          <div className="rounded-sharp border border-line bg-mist p-6 text-center sm:p-10">
            <Eyebrow>Sebelum Berangkat</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              Intip Menu Harian dan Stok Biji Kopi Kami
            </SectionTitle>
            <BodyText size="sm" className="mx-auto mt-3 max-w-xl">
              Seluruh menu kopi, non kopi, dan makanan rumahan tersedia di ketiga outlet selama jam operasional harian.
            </BodyText>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button href="/menu" variant="espresso">
                Lihat Menu Hari Ini
              </Button>
              <Button href="/toko" variant="outline">
                Belanja Biji Kopi 250 Gram
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}