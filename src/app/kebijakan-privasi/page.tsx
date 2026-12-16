/*
 * JUDUL: src/app/kebijakan-privasi/page.tsx merender halaman Kebijakan Privasi yang menjelaskan penanganan keranjang lokal browser dan formulir WhatsApp tanpa basis data.
 * BOLEH DIUBAH: Rincian kontak atau penjelasan teknis bila di masa depan situs menambah fitur baru.
 * JANGAN DIHAPUS: Ekspor default KebijakanPrivasiPage dan struktur satu h1 utama (berpengaruh ke tautan di Footer).
 * BERPENGARUH KE: Tampilan rute /kebijakan-privasi.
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
  title: "Kebijakan Privasi",
  description:
    "Penjelasan singkat bagaimana situs Kopi Mas Bimo menjaga privasi pengunjung, penyimpanan keranjang di peramban, dan pesan WhatsApp.",
};

const privacySections = [
  {
    heading: "1. Tidak Ada Pengumpulan Data di Basis Data Situs",
    paragraphs: [
      "Situs Kopi Mas Bimo berjalan tanpa sistem akun pengguna dan tanpa basis data pelanggan di sisi server. Kami tidak menyimpan isi formulir Voucher, Katering dan Acara, maupun Pertanyaan Umum di server situs ini.",
    ],
  },
  {
    heading: "2. Penyimpanan Keranjang Belanja di Peramban",
    paragraphs: [
      "Daftar biji kopi yang Anda tambahkan ke keranjang belanja disimpan sementara di penyimpanan lokal (localStorage) pada perangkat Anda sendiri agar isi keranjang tidak hilang saat berpindah halaman.",
      "Anda dapat menghapus data tersebut kapan saja melalui tombol Kosongkan Keranjang di dalam laci keranjang atau lewat pengaturan peramban Anda.",
    ],
  },
  {
    heading: "3. Percakapan Melalui WhatsApp",
    paragraphs: [
      "Ketika Anda menekan tombol pesan, kirim lamaran, atau permintaan katering, rincian yang Anda ketik hanya dipakai untuk menyusun draf pesan di aplikasi WhatsApp. Data baru terkirim kepada admin Kopi Mas Bimo setelah Anda sendiri menekan tombol kirim di WhatsApp.",
      "Informasi yang Anda sampaikan lewat WhatsApp hanya digunakan untuk memproses pesanan, menjawab pertanyaan, atau menindaklanjuti lamaran kerja, dan tidak dibagikan kepada pihak lain di luar kebutuhan pengiriman pesanan Anda.",
    ],
  },
];

export default function KebijakanPrivasiPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Eyebrow>Privasi Pengunjung</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Kebijakan Privasi
          </PageTitle>
          <BodyText className="mt-4">
            Kami menjaga interaksi di situs {siteConfig.name} tetap sederhana dan menghormati privasi setiap pengunjung. Terakhir diperbarui pada {siteConfig.copyrightYear}.
          </BodyText>

          <BrickMotif className="my-10" />

          <div className="space-y-8">
            {privacySections.map((section) => (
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
            <Button href="/syarat-ketentuan" variant="outline">
              Baca Syarat dan Ketentuan
            </Button>
            <Button href="/kontak" variant="espresso">
              Tanya Admin Kedai
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}