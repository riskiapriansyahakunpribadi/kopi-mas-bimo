/*
 * JUDUL: src/app/voucher/page.tsx merender halaman Voucher Kopi Mas Bimo berisi pengantar, formulir pemilihan nominal VoucherForm, dan ketentuan penukaran.
 * BOLEH DIUBAH: Pengantar halaman atau tata letak kotak ketentuan penukaran.
 * JANGAN DIHAPUS: Pemanggilan komponen VoucherForm dan pembacaan voucherTerms dari src/data/voucher.ts (berpengaruh ke menu navigasi Voucher).
 * BERPENGARUH KE: Tampilan rute /voucher.
 */

import type { Metadata } from "next";
import { voucherTerms } from "@/data/voucher";
import { VoucherForm } from "@/components/pages/VoucherForm";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Reveal } from "@/components/ui/Reveal";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
  SectionTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Voucher Kopi Mas Bimo",
  description:
    "Hadiahkan Voucher Kopi Mas Bimo nominal Rp 100.000, Rp 250.000, atau Rp 500.000 yang berlaku di outlet Tebet, Cipete, dan Bintaro.",
};

export default function VoucherPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Hadiah untuk Tetangga dan Teman</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Voucher Kopi Mas Bimo
          </PageTitle>
          <BodyText size="lg" className="mt-4">
            Bingung cari kado ulang tahun, ucapan terima kasih, atau hadiah pindah rumah? Pilih nominal di bawah, tulis pesan singkat, lalu konfirmasi pemesanan lewat WhatsApp.
          </BodyText>
        </div>

        <div className="mt-10 sm:mt-12">
          <VoucherForm />
        </div>

        <BrickMotif className="my-14 sm:my-16" />

        <Reveal>
          <section
            aria-labelledby="judul-ketentuan-voucher"
            className="mx-auto max-w-3xl rounded-sharp border border-line bg-mist p-6 sm:p-8"
          >
            <Eyebrow>Catatan Penukaran</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              <span id="judul-ketentuan-voucher">
                Ketentuan Singkat Voucher
              </span>
            </SectionTitle>
            <ul className="mt-5 space-y-3 font-sans text-sm leading-[1.68] text-charcoal">
              {voucherTerms.map((term, index) => (
                <li key={term} className="flex items-start gap-3">
                  <span className="mt-0.5 font-serif text-sm text-brick">
                    0{index + 1}.
                  </span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </Container>
    </div>
  );
}