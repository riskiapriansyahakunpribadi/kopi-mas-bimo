/*
 * JUDUL: src/app/not-found.tsx merender halaman 404 yang selaras dengan desain dinding bata, pita kuning, dan tipografi Kopi Mas Bimo.
 * BOLEH DIUBAH: Teks arahan atau pilihan tombol navigasi cepat.
 * JANGAN DIHAPUS: Ekspor default NotFoundPage agar seluruh alamat tidak dikenal dan slug produk tidak ditemukan tampil rapi (berpengaruh ke rute dinamis /toko/[slug] dan seluruh aplikasi).
 * BERPENGARUH KE: Tampilan saat pengunjung membuka halaman yang tidak tersedia.
 */

import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import {
  BodyText,
  Container,
  Eyebrow,
  PageTitle,
} from "@/components/ui/Typography";

export default function NotFoundPage() {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-xl rounded-sharp border border-line bg-mist px-6 py-12 text-center sm:px-10 sm:py-16">
          <Eyebrow>Halaman 404</Eyebrow>
          <PageTitle as="h1" className="mt-3">
            Sepertinya Anda Salah Belok Gang
          </PageTitle>
          <BodyText className="mt-4">
            Halaman yang Anda cari tidak ditemukan atau sudah dipindahkan. Mampir kembali ke ruang depan kami lewat salah satu tombol di bawah ini.
          </BodyText>

          <BrickMotif className="my-8" />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href="/" variant="espresso">
              Kembali ke Beranda
            </Button>
            <Button href="/menu" variant="outline">
              Lihat Menu Hari Ini
            </Button>
            <Button href="/toko" variant="ghost">
              Buka Toko Biji Kopi
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}