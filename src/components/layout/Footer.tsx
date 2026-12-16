/*
 * JUDUL: src/components/layout/Footer.tsx menampilkan footer sederhana Kopi Mas Bimo berisi identitas kedai, alamat outlet pertama, jam buka, tautan cepat, serta tautan Mitra dan Syarat.
 * BOLEH DIUBAH: Teks keterangan singkat atau susunan tautan cepat di kolom kanan.
 * JANGAN DIHAPUS: Pembacaan siteConfig serta tautan ke /mitra, /syarat-ketentuan, dan /kebijakan-privasi (berpengaruh ke src/app/layout.tsx).
 * BERPENGARUH KE: Bagian penutup seluruh halaman publik situs.
 */

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerLegalLinks, footerQuickLinks } from "@/data/navigation";
import { buildWhatsAppUrl } from "@/lib/format";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Typography";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);

  return (
    <footer className="border-t border-line bg-mist text-charcoal">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Kolom kiri: logo dan informasi outlet pertama */}
          <div className="space-y-4 md:col-span-6">
            <Link
              href="/"
              aria-label="Beranda Kopi Mas Bimo"
              className="inline-block"
            >
              <Logo variant="dark" className="w-[154px]" />
            </Link>
            <p className="max-w-md font-sans text-sm leading-[1.7] text-stone">
              {siteConfig.headOfficeAddress}
            </p>
            <p className="font-sans text-sm text-stone">
              {siteConfig.operatingHours}
            </p>
            <p className="font-sans text-sm">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center font-medium text-espresso underline decoration-espresso/30 underline-offset-4 transition-colors hover:decoration-espresso"
              >
                WhatsApp: {siteConfig.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Kolom kanan: tautan cepat */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 md:col-span-6 md:justify-end">
            {footerQuickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center font-sans text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:text-brick"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Baris bawah: Mitra, Syarat dan Ketentuan, Kebijakan Privasi, dan hak cipta */}
        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLegalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[36px] items-center font-sans text-xs text-stone transition-colors hover:text-charcoal"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <p className="font-sans text-xs text-stone">
            Hak Cipta {siteConfig.name} {siteConfig.copyrightYear}.
          </p>
        </div>
      </Container>
    </footer>
  );
}