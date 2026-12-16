/*
 * JUDUL: src/components/home/TestimonialsSection.tsx menampilkan bagian "Kata Mereka" berisi tiga kutipan pendek pelanggan tanpa foto wajah dan tanpa logo media.
 * BOLEH DIUBAH: Gaya latar kartu atau padding vertikal bagian.
 * JANGAN DIHAPUS: Pembacaan testimonialsData dari src/data/testimonials.ts (berpengaruh ke src/app/page.tsx).
 * BERPENGARUH KE: Bagian kelima dan penutup isi halaman beranda sebelum Footer.
 */

import { testimonialsData } from "@/data/testimonials";
import { BIMO_STAGGER } from "@/lib/motion";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Reveal } from "@/components/ui/Reveal";
import {
  BodyText,
  Container,
  Eyebrow,
  SectionTitle,
} from "@/components/ui/Typography";

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="judul-kata-mereka"
      className="pb-16 sm:pb-24 lg:pb-28"
    >
      <Container>
        <BrickMotif className="mb-12 sm:mb-16" />

        <Reveal className="mx-auto max-w-xl text-center">
          <Eyebrow>Dari Meja Tetangga</Eyebrow>
          <SectionTitle as="h2" className="mt-2.5">
            <span id="judul-kata-mereka">Kata Mereka</span>
          </SectionTitle>
          <BodyText size="sm" className="mt-3">
            Beberapa cerita singkat dari pelanggan yang sudah menjadikan Kopi Mas Bimo bagian dari rutinitas pagi dan akhir pekan.
          </BodyText>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonialsData.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * BIMO_STAGGER.photos}
              className="h-full"
            >
              <article className="flex h-full flex-col justify-between rounded-sharp border border-line bg-mist p-6 sm:p-7">
                <blockquote className="font-sans text-[15px] leading-[1.72] text-charcoal">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <div className="mt-6 border-t border-line pt-4">
                  <p className="font-serif text-base text-charcoal">
                    {item.authorName}
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-stone">
                    {item.outletVisited}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}