/*
 * JUDUL: src/app/syarat-ketentuan/page.tsx merender halaman Syarat dan Ketentuan layanan kedai, toko biji kopi via WhatsApp, voucher, serta katering Kopi Mas Bimo.
 * BOLEH DIUBAH: Poin ketentuan operasional sesuai pembaruan kebijakan kedai.
 * JANGAN DIHAPUS: Ekspor default SyaratKetentuanPage dan struktur satu h1 utama (berpengaruh ke tautan di Footer).
 * BERPENGARUH KE: Tampilan rute /syarat-ketentuan.
 */

import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan",
  description:
    "Ketentuan singkat mengenai menu harian, pembelian biji kopi via WhatsApp, penggunaan voucher, dan pemesanan katering di Kopi Mas Bimo.",
};

const termsSections = [
  {
    heading: "1. Menu Harian dan Harga",
    paragraphs: [
      "Seluruh harga menu minuman, makanan, dan kemasan biji kopi 250 gram yang tertera di situs ini dinyatakan dalam mata uang Rupiah dan dapat berubah sewaktu-waktu mengikuti ketersediaan panen maupun bahan baku dapur.",
      "Ketersediaan biji sangrai ringan untuk seduh manual dapat berganti setiap pekan sesuai stok yang baru turun dari ruang sangrai.",
    ],
  },
  {
    heading: "2. Pemesanan Toko Biji Kopi via WhatsApp",
    paragraphs: [
      "Situs Kopi Mas Bimo tidak memproses pembayaran kartu atau transfer secara otomatis. Tombol pemesanan pada keranjang belanja akan mengarahkan Anda ke percakapan WhatsApp resmi kami untuk konfirmasi stok, jenis gilingan, total ongkos kirim, dan rincian pembayaran.",
      "Biji kopi yang sudah diminta digiling sesuai pesanan tidak dapat ditukar kecuali terdapat kekeliruan pengiriman dari pihak kami.",
    ],
  },
  {
    heading: "3. Voucher Kopi Mas Bimo",
    paragraphs: [
      "Voucher berlaku selama 6 bulan sejak tanggal pembelian dikonfirmasi oleh admin dan dapat ditukarkan di outlet Tebet, Cipete, serta Bintaro.",
      "Voucher tidak dapat diuangkan kembali, tetapi sisa nilai dapat digunakan selama masa berlaku masih aktif sesuai ketentuan kasir outlet.",
    ],
  },
  {
    heading: "4. Katering dan Acara",
    paragraphs: [
      "Jadwal bar kopi keliling dan pengiriman kopi literan dinyatakan terpesan setelah tanggal dikonfirmasi oleh tim katering dan uang muka disepakati melalui WhatsApp.",
      "Perubahan jumlah tamu atau penyesuaian jadwal acara harap disampaikan paling lambat tiga hari sebelum hari pelaksanaan.",
    ],
  },
];

export default function SyaratKetentuanPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Eyebrow>Informasi Layanan</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Syarat dan Ketentuan
          </PageTitle>
          <BodyText className="mt-4">
            Ketentuan berikut berlaku untuk penggunaan situs web dan layanan pemesanan {siteConfig.name}. Terakhir diperbarui pada {siteConfig.copyrightYear}.
          </BodyText>

          <BrickMotif className="my-10" />

          <div className="space-y-8">
            {termsSections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-serif text-xl text-charcoal">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <BodyText key={paragraph}>{paragraph}</BodyText>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
            <Button href="/kebijakan-privasi" variant="outline">
              Baca Kebijakan Privasi
            </Button>
            <Button href="/kontak" variant="espresso">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}