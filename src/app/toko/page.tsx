/*
 * JUDUL: src/app/toko/page.tsx merender halaman Toko Biji Kopi 250 gram Kopi Mas Bimo lengkap dengan pengantar, katalog dua kolom berfilter, dan catatan penggilingan segar.
 * BOLEH DIUBAH: Paragraf pengantar atau keterangan pengiriman di bagian bawah halaman.
 * JANGAN DIHAPUS: Pemanggilan komponen StoreCatalog dari src/components/pages/StoreCatalog.tsx (berpengaruh ke menu navigasi Toko dan tombol di halaman Menu serta Mitra).
 * BERPENGARUH KE: Tampilan rute /toko.
 */

import type { Metadata } from "next";
import { StoreCatalog } from "@/components/pages/StoreCatalog";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
  SectionTitle,
} from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Toko Biji Kopi",
  description:
    "Enam racikan biji kopi 250 gram sangrai segar dari Kopi Mas Bimo: Blend Bu Ratna, Pak RT, Cak Dul, Mpok Siti, Koh Aming, dan Mas Joko.",
};

export default function TokoPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Pengantar halaman Toko */}
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Sangrai Segar Setiap Pekan</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Toko Biji Kopi
          </PageTitle>
          <BodyText size="lg" className="mt-4">
            Enam racikan kemasan 250 gram yang dinamai dari tokoh tetangga kami. Pilih biji utuh atau minta giling sesuai alat seduh di rumah, lalu kirim pesanan lewat keranjang WhatsApp.
          </BodyText>
        </div>

        {/* Katalog dua kolom dan filter */}
        <div className="mt-10 sm:mt-12">
          <StoreCatalog />
        </div>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Catatan pengiriman dan pengambilan di outlet */}
        <Reveal>
          <div className="rounded-sharp border border-line bg-mist p-6 text-center sm:p-10">
            <Eyebrow>Pengiriman dan Ambil di Kedai</Eyebrow>
            <SectionTitle as="h2" className="mt-2">
              Bisa Dikirim Kurir atau Diambil Sambil Ngopi
            </SectionTitle>
            <BodyText size="sm" className="mx-auto mt-3 max-w-xl">
              Pesanan yang masuk melalui WhatsApp dapat dikirim dengan kurir dalam kota maupun ekspedisi reguler, atau diambil langsung di outlet Tebet, Cipete, dan Bintaro tanpa antre lama.
            </BodyText>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button href="/lokasi" variant="outline">
                Lihat Alamat Tiga Outlet
              </Button>
              <Button href="/voucher" variant="espresso">
                Kirim Voucher Hadiah Kopi
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}