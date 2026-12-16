/*
 * JUDUL: src/app/karier/page.tsx merender halaman Karier bertajuk "Gabung Keluarga" berisi deskripsi budaya kerja, daftar posisi terbuka, dan tombol kirim lamaran via WhatsApp.
 * BOLEH DIUBAH: Pengantar halaman atau catatan lamaran terbuka di bagian bawah.
 * JANGAN DIHAPUS: Pembacaan careerIntro dan openPositions dari src/data/careers.ts serta pemanggilan buildWhatsAppUrl (berpengaruh ke dropdown + Kontak di Header dan tautan dari Kenalan).
 * BERPENGARUH KE: Tampilan rute /karier.
 */

import type { Metadata } from "next";
import { careerIntro, openPositions } from "@/data/careers";
import { buildWhatsAppUrl } from "@/lib/format";
import { BIMO_STAGGER } from "@/lib/motion";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import { MapPinIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
  SectionTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Karier dan Gabung Keluarga",
  description:
    "Lowongan kerja barista penuh waktu, barista akhir pekan, dan kru dapur di outlet Kopi Mas Bimo Tebet, Cipete, dan Bintaro.",
};

export default function KarierPage() {
  const openApplicationHref = buildWhatsAppUrl(
    "Halo Kopi Mas Bimo, saya ingin berkenalan dan mengirimkan profil singkat untuk peluang kerja di kedai."
  );

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{careerIntro.eyebrow}</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            {careerIntro.title}
          </PageTitle>
          <BodyText size="lg" className="mt-4">
            {careerIntro.description}
          </BodyText>
        </div>

        <BrickMotif className="my-12 sm:my-14" />

        {/* Daftar posisi terbuka */}
        <section aria-labelledby="judul-posisi-terbuka">
          <div className="mb-8 text-center">
            <Eyebrow>Posisi yang Sedang Dibuka</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              <span id="judul-posisi-terbuka">
                Lowongan di Tiga Outlet Kami
              </span>
            </SectionTitle>
          </div>

          <div className="space-y-6">
            {openPositions.map((position, index) => {
              const applyHref = buildWhatsAppUrl(position.whatsappMessage);

              return (
                <Reveal key={position.id} delay={index * BIMO_STAGGER.photos}>
                  <article className="rounded-sharp border border-line bg-paper p-6 sm:p-8">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.14em]">
                          <span className="inline-flex items-center gap-1.5 text-brick">
                            <MapPinIcon className="h-3.5 w-3.5" />
                            <span>{position.outlet}</span>
                          </span>
                          <span className="rounded-sharp border border-line bg-mist px-2.5 py-1 text-[11px] text-charcoal">
                            {position.type}
                          </span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl text-charcoal">
                          {position.title}
                        </h3>
                        <BodyText size="sm" tone="primary" className="mt-2.5">
                          {position.summary}
                        </BodyText>

                        <ul className="mt-4 space-y-2 border-t border-line pt-4 font-sans text-sm text-stone">
                          {position.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sharp bg-brick"
                              />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="shrink-0 lg:pt-2">
                        <Button
                          href={applyHref}
                          external
                          variant="espresso"
                          ariaLabel={`Kirim lamaran posisi ${position.title} via WhatsApp`}
                          className="w-full lg:w-auto"
                        >
                          Kirim Lamaran via WhatsApp
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Ajakan perkenalan terbuka */}
        <Reveal>
          <div className="rounded-sharp border border-line bg-mist p-6 text-center sm:p-10">
            <Eyebrow>Belum Ada Posisi yang Pas?</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              Tetap Boleh Sapa dan Kirim Profil Singkat
            </SectionTitle>
            <BodyText size="sm" className="mx-auto mt-3 max-w-xl">
              Ceritakan sedikit tentang pengalaman Anda, outlet terdekat dari tempat tinggal, dan kenapa tertarik bekerja di Kopi Mas Bimo.
            </BodyText>
            <div className="mt-6">
              <Button href={openApplicationHref} external variant="outline">
                Kirim Profil Singkat via WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}