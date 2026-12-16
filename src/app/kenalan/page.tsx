/*
 * JUDUL: src/app/kenalan/page.tsx merender halaman Kenalan berisi cerita awal Mas Bimo sejak 2016, deretan empat potret tim kedai, dan tiga nilai kerja Kopi Mas Bimo.
 * BOLEH DIUBAH: Tata letak foto cerita kedai atau tombol ajakan di bagian bawah halaman.
 * JANGAN DIHAPUS: Pembacaan aboutStory, teamMembers, dan shopValues dari src/data/team.ts serta struktur satu h1 utama (berpengaruh ke menu navigasi Kenalan).
 * BERPENGARUH KE: Tampilan rute /kenalan di desktop, tablet, dan ponsel.
 */

import type { Metadata } from "next";
import { aboutStory, shopValues, teamMembers } from "@/data/team";
import { BIMO_STAGGER } from "@/lib/motion";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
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
  title: "Kenalan dengan Kami",
  description:
    "Cerita awal Mas Bimo membuka kedai kopi di bekas toko kelontong Tebet sejak 2016, nilai kedai, dan tim di balik meja bar Kopi Mas Bimo.",
};

export default function KenalanPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Bagian 1: Kisah awal kedai dan foto suasana Tebet */}
        <section aria-labelledby="judul-halaman-kenalan">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>{aboutStory.eyebrow}</Eyebrow>
            <PageTitle as="h1" className="mt-3">
              <span id="judul-halaman-kenalan">{aboutStory.title}</span>
            </PageTitle>
          </div>

          <Reveal delay={0.06} className="mt-10 sm:mt-12">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-4 lg:col-span-6">
                <p className="font-serif text-lg leading-[1.6] text-charcoal sm:text-xl">
                  {aboutStory.lead}
                </p>
                {aboutStory.paragraphs.map((paragraph) => (
                  <BodyText key={paragraph}>{paragraph}</BodyText>
                ))}
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sharp border border-line bg-mist">
                  <SafeImage
                    imageId="outlet-tebet-1"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 460px"
                  />
                </div>
                <p className="mt-2.5 font-sans text-xs text-stone">
                  Suasana ruang kayu di rumah pertama Kopi Mas Bimo, Tebet.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Bagian 2: Deretan empat potret tim */}
        <section aria-labelledby="judul-tim-bimo">
          <Reveal className="mx-auto max-w-xl text-center">
            <Eyebrow>Wajah di Balik Meja Bar</Eyebrow>
            <SectionTitle as="h2" className="mt-2.5">
              <span id="judul-tim-bimo">Orang-Orang di Kopi Mas Bimo</span>
            </SectionTitle>
            <BodyText size="sm" className="mt-3">
              Kalau mampir pagi atau sore, besar kemungkinan salah satu dari kami yang menyapa dari balik mesin espresso atau meja dapur.
            </BodyText>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <Reveal
                key={member.id}
                delay={index * BIMO_STAGGER.photos}
                className="h-full"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-sharp border border-line bg-paper">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-mist">
                    <SafeImage
                      imageId={member.imageId}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 225px"
                      className="transition-transform duration-500 ease-bimo hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl text-charcoal">
                      {member.name}
                    </h3>
                    <p className="mt-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-brick">
                      {member.role}
                    </p>
                    <p className="mt-3 font-sans text-sm leading-[1.65] text-stone">
                      {member.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Bagian 3: Tiga nilai kedai */}
        <section aria-labelledby="judul-nilai-kedai">
          <Reveal className="mx-auto max-w-xl text-center">
            <Eyebrow>Yang Kami Pegang Setiap Hari</Eyebrow>
            <SectionTitle as="h2" className="mt-2.5">
              <span id="judul-nilai-kedai">Tiga Kebiasaan Kedai</span>
            </SectionTitle>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {shopValues.map((item, index) => (
              <Reveal
                key={item.number}
                delay={index * BIMO_STAGGER.photos}
                className="h-full"
              >
                <div className="flex h-full flex-col rounded-sharp border border-line bg-mist p-6 sm:p-7">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brick">
                    Prinsip {item.number}
                  </span>
                  <h3 className="mt-3 font-serif text-xl text-charcoal">
                    {item.title}
                  </h3>
                  <BodyText size="sm" className="mt-3">
                    {item.description}
                  </BodyText>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Pita ajakan ke halaman Mitra dan Karier */}
        <Reveal delay={0.08} className="mt-14 sm:mt-16">
          <div className="rounded-sharp border border-line bg-paper p-6 text-center sm:p-10">
            <Eyebrow>Kenal Lebih Dekat</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              Lihat Petani Mitra Kami atau Gabung ke Tim Bar
            </SectionTitle>
            <BodyText size="sm" className="mx-auto mt-3 max-w-xl">
              Rasa kopi yang konsisten lahir dari kerja sama panjang bersama petani dan pemasok lokal, serta tim yang betah bekerja sama setiap pagi.
            </BodyText>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button href="/mitra" variant="espresso">
                Lihat Daftar Mitra Petani
              </Button>
              <Button href="/karier" variant="outline">
                Lihat Lowongan Karier
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}