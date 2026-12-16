/*
 * JUDUL: src/app/kontak/page.tsx merender halaman Kontak (Pertanyaan Umum) berisi nomor telepon, jam operasional, alamat outlet pusat Tebet, tautan cabang Kontak ke Karier, serta ContactForm.
 * BOLEH DIUBAH: Teks pengantar atau daftar pintasan di kolom kiri.
 * JANGAN DIHAPUS: Pembacaan siteConfig dan pemanggilan ContactForm (berpengaruh ke dropdown + Kontak di Header dan Footer).
 * BERPENGARUH KE: Tampilan rute /kontak.
 */

import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/format";
import { ContactForm } from "@/components/pages/ContactForm";
import { Button } from "@/components/ui/Button";
import { ClockIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Kontak dan Pertanyaan Umum",
  description:
    "Nomor WhatsApp, jam buka harian, alamat rumah pertama di Tebet, dan formulir pertanyaan umum Kopi Mas Bimo.",
};

export default function KontakPage() {
  const directWhatsAppHref = buildWhatsAppUrl(
    siteConfig.defaultWhatsAppMessage
  );

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Hubungi Kopi Mas Bimo</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Pertanyaan Umum
          </PageTitle>
          <BodyText size="lg" className="mt-4">
            Butuh informasi soal menu, stok biji kopi, atau kerja sama? Hubungi admin kami di jam buka kedai atau kirim pesan langsung lewat formulir di bawah.
          </BodyText>
        </div>

        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Kolom kiri: info kontak pusat dan tautan Karier */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-sharp border border-line bg-mist p-6 sm:p-7">
              <Eyebrow>Rumah Pertama dan Pusat</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl text-charcoal">
                {siteConfig.headOfficeArea}
              </h2>

              <dl className="mt-5 space-y-4 border-t border-line pt-5 font-sans text-sm">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brick" />
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone">
                      Alamat
                    </dt>
                    <dd className="mt-1 leading-[1.65] text-charcoal">
                      {siteConfig.headOfficeAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brick" />
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone">
                      Jam Operasional
                    </dt>
                    <dd className="mt-1 text-charcoal">
                      {siteConfig.operatingHours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-brick" />
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone">
                      WhatsApp dan Telepon
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={directWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[32px] items-center font-semibold text-espresso underline decoration-espresso/30 underline-offset-4 hover:decoration-espresso"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
                <Button href="/lokasi" variant="outline" className="w-full sm:w-auto">
                  Lihat Tiga Outlet
                </Button>
                <Button href="/karier" variant="ghost" className="w-full sm:w-auto">
                  Buka Halaman Karier
                </Button>
              </div>
            </div>
          </aside>

          {/* Kolom kanan: formulir kirim pertanyaan ke WhatsApp */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}