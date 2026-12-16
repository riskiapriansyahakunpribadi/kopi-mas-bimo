/*
 * JUDUL: src/components/home/OutletsPreview.tsx merender ringkasan tiga outlet Kopi Mas Bimo (Tebet, Cipete, Bintaro) dalam tiga kolom lengkap dengan foto, jam buka, dan tautan ke halaman Lokasi.
 * BOLEH DIUBAH: Jarak kolom grid atau teks pengantar bagian outlet.
 * JANGAN DIHAPUS: Pembacaan outletsData dari src/data/outlets.ts dan tautan menuju /lokasi#[slug] (berpengaruh ke src/app/page.tsx dan halaman Lokasi di Tahap 6).
 * BERPENGARUH KE: Bagian keempat halaman beranda.
 */

import Link from "next/link";
import { outletsData } from "@/data/outlets";
import { BIMO_STAGGER } from "@/lib/motion";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { ArrowRightIcon, ClockIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  BodyText,
  Container,
  Eyebrow,
  SectionTitle,
} from "@/components/ui/Typography";

export function OutletsPreview() {
  return (
    <section
      aria-labelledby="judul-outlet-beranda"
      className="pb-14 sm:pb-20 lg:pb-24"
    >
      <Container>
        <BrickMotif className="mb-12 sm:mb-16" />

        <Reveal className="mx-auto max-w-xl text-center">
          <Eyebrow>Mampir ke Rumah Kami</Eyebrow>
          <SectionTitle as="h2" className="mt-2.5">
            <span id="judul-outlet-beranda">Tiga Outlet Tetangga</span>
          </SectionTitle>
          <BodyText size="sm" className="mt-3">
            Setiap sudut punya ceritanya sendiri, dari bekas toko kelontong di Tebet sampai halaman belakang teduh di Bintaro.
          </BodyText>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {outletsData.map((outlet, index) => {
            const shortOutletName = outlet.name.replace("Kopi Mas Bimo ", "");

            return (
              <Reveal
                key={outlet.slug}
                delay={index * BIMO_STAGGER.photos}
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-sharp border border-line bg-paper">
                  <Link
                    href={`/lokasi#${outlet.slug}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-mist"
                  >
                    <div className="absolute inset-0 transition-transform duration-500 ease-bimo group-hover:scale-[1.03]">
                      <SafeImage
                        imageId={outlet.coverImageId}
                        fill
                        sizes="(max-width: 768px) 100vw, 310px"
                      />
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brick">
                        {outlet.sinceYear}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl text-charcoal">
                        {outlet.name}
                      </h3>
                      <p className="mt-2.5 font-sans text-sm leading-[1.65] text-stone">
                        {outlet.shortNote}
                      </p>
                      <div className="mt-4 flex items-start gap-2 font-sans text-xs text-stone">
                        <ClockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-espresso" />
                        <span>{outlet.hours}</span>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-line pt-4">
                      <Link
                        href={`/lokasi#${outlet.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:text-brick"
                      >
                        <span>Lihat Outlet {shortOutletName}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-[220ms] group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}