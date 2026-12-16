/*
 * JUDUL: src/components/home/KitchenFeed.tsx menampilkan kisi foto 4 kali 2 bertajuk "Dari Dapur Kami" dengan efek hover pembesaran 1.03 kali, keterangan pendek, dan pratinjau Lightbox.
 * BOLEH DIUBAH: Jarak antarkotak foto atau teks pengantar melalui src/data/home.ts.
 * JANGAN DIHAPUS: Integrasi komponen Lightbox, pembacaan kitchenFeedItems, dan jeda kemunculan BIMO_STAGGER.photos (berpengaruh ke src/app/page.tsx).
 * BERPENGARUH KE: Bagian ketiga halaman beranda di desktop, tablet, dan ponsel.
 */

"use client";

import { useState } from "react";
import { kitchenFeedItems, kitchenFeedSection } from "@/data/home";
import { BIMO_STAGGER } from "@/lib/motion";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  BodyText,
  Container,
  Eyebrow,
  SectionTitle,
} from "@/components/ui/Typography";

export function KitchenFeed() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="judul-dari-dapur"
      className="pb-14 sm:pb-20 lg:pb-24"
    >
      <Container>
        <BrickMotif className="mb-12 sm:mb-16" />

        <Reveal className="mx-auto max-w-xl text-center">
          <Eyebrow>{kitchenFeedSection.eyebrow}</Eyebrow>
          <SectionTitle as="h2" className="mt-2.5">
            <span id="judul-dari-dapur">{kitchenFeedSection.title}</span>
          </SectionTitle>
          <BodyText size="sm" className="mt-3">
            {kitchenFeedSection.subtitle}
          </BodyText>
        </Reveal>

        {/* Kisi 4 kali 2 di desktop, 2 kali 4 di ponsel */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {kitchenFeedItems.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * BIMO_STAGGER.photos}
              yOffset={20}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Lihat foto ${item.caption}`}
                className="group relative block aspect-square w-full overflow-hidden rounded-sharp border border-line bg-mist text-left"
              >
                <div className="absolute inset-0 transition-transform duration-500 ease-bimo will-change-transform group-focus-visible:scale-[1.03] group-hover:scale-[1.03]">
                  <SafeImage
                    imageId={item.imageId}
                    fill
                    sizes="(max-width: 768px) 50vw, 240px"
                  />
                </div>

                {/* Lapisan gelap tipis dan keterangan pendek yang muncul saat hover atau fokus keyboard */}
                <div className="absolute inset-0 flex flex-col justify-end bg-charcoal/0 p-3.5 transition-colors duration-[300ms] ease-bimo group-focus-visible:bg-charcoal/65 group-hover:bg-charcoal/65 sm:p-4">
                  <div className="translate-y-2 opacity-0 transition-[transform,opacity] duration-[300ms] ease-bimo will-change-transform group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-mustard">
                      {item.locationTag}
                    </p>
                    <p className="mt-1 line-clamp-3 font-sans text-xs leading-[1.5] text-paper">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <Lightbox
        items={kitchenFeedItems}
        activeIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onSelectIndex={(nextIndex) => setSelectedIndex(nextIndex)}
      />
    </section>
  );
}