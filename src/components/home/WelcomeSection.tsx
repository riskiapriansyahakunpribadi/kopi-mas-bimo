/*
 * JUDUL: src/components/home/WelcomeSection.tsx merender kalimat sambutan utama di tengah, satu foto besar kedai, dan dua tombol utama beranda.
 * BOLEH DIUBAH: Jarak vertikal atau lebar maksimal paragraf pengantar.
 * JANGAN DIHAPUS: DisplayTitle as="h1" sebagai satu-satunya heading utama di beranda serta tautan dari welcomeContent (berpengaruh ke src/app/page.tsx).
 * BERPENGARUH KE: Bagian kedua pada halaman beranda desktop dan ponsel.
 */

import { welcomeContent } from "@/data/home";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  BodyText,
  Container,
  DisplayTitle,
} from "@/components/ui/Typography";

export function WelcomeSection() {
  return (
    <section
      aria-labelledby="judul-sambutan-bimo"
      className="py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <DisplayTitle as="h1">
            <span id="judul-sambutan-bimo">{welcomeContent.heading}</span>
          </DisplayTitle>
          <BodyText size="lg" className="mt-5">
            {welcomeContent.paragraph}
          </BodyText>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 sm:mt-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sharp border border-line bg-mist">
            <SafeImage
              imageId={welcomeContent.featuredImageId}
              fill
              sizes="(max-width: 980px) 100vw, 900px"
            />
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href={welcomeContent.primaryCta.href} variant="espresso">
              {welcomeContent.primaryCta.label}
            </Button>
            <Button href={welcomeContent.secondaryCta.href} variant="outline">
              {welcomeContent.secondaryCta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}