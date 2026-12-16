/*
 * JUDUL: src/components/pages/ProductDetailClient.tsx merender halaman detail biji kopi lengkap dengan kemasan SVG, catatan rasa, asal, proses, saran seduh, pilihan gilingan, pengatur jumlah, keranjang belanja, dan tombol WhatsApp.
 * BOLEH DIUBAH: Urutan blok spesifikasi teknis atau jumlah produk saran di bagian bawah.
 * JANGAN DIHAPUS: Pilihan gilingan dari grindOptions, pemanggilan useCart().addItem, serta tombol pesan langsung WhatsApp (berpengaruh ke src/app/toko/[slug]/page.tsx).
 * BERPENGARUH KE: Seluruh enam halaman detail produk (/toko/blend-bu-ratna hingga /toko/blend-mas-joko).
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { grindOptions } from "@/data/products";
import type { GrindOption, ProductItem } from "@/types/content";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/format";
import { useCart } from "@/components/layout/CartProvider";
import { BeanBagSvg } from "@/components/ui/BeanBagSvg";
import { BrickMotif } from "@/components/ui/BrickMotif";
import { Button } from "@/components/ui/Button";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/ui/Icons";
import {
  BodyText,
  Container,
  Eyebrow,
  SectionTitle,
} from "@/components/ui/Typography";

interface ProductDetailClientProps {
  product: ProductItem;
  otherProducts: ProductItem[];
}

export function ProductDetailClient({
  product,
  otherProducts,
}: ProductDetailClientProps) {
  const { addItem, openCart } = useCart();

  const [selectedGrind, setSelectedGrind] = useState<GrindOption>("Biji Utuh");
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  const totalPrice = product.price * quantity;

  const handleAddToCart = () => {
    addItem(product, selectedGrind, quantity);
    setAddedNotice(true);
  };

  const directWhatsAppHref = buildWhatsAppUrl(
    [
      `Halo Kopi Mas Bimo, saya ingin memesan ${product.name} (${product.weightLabel}):`,
      `Pilihan gilingan: ${selectedGrind}`,
      `Jumlah: ${quantity} bungkus (${formatRupiah(totalPrice)})`,
      "Mohon info ketersediaan stok dan cara pengiriman atau ambil di outlet.",
    ].join("\n")
  );

  return (
    <article className="py-10 sm:py-14 lg:py-16">
      <Container>
        {/* Jejak halaman tanpa tanda garis miring */}
        <nav
          aria-label="Jejak halaman"
          className="flex flex-wrap items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-stone"
        >
          <Link
            href="/"
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-charcoal"
          >
            Beranda
          </Link>
          <ChevronDownIcon className="h-3 w-3 -rotate-90 text-brick" />
          <Link
            href="/toko"
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-charcoal"
          >
            Toko
          </Link>
          <ChevronDownIcon className="h-3 w-3 -rotate-90 text-brick" />
          <span className="text-charcoal">{product.name}</span>
        </nav>

        {/* Bagian utama: kemasan SVG dan panel pemesanan */}
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Kolom kiri: ilustrasi kemasan 250 gram */}
          <div className="lg:col-span-5">
            <div className="rounded-sharp border border-line bg-mist px-6 py-10 sm:py-12">
              <BeanBagSvg product={product} className="max-w-[260px]" />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 font-sans text-xs">
              <div className="rounded-sharp border border-line bg-paper p-3.5">
                <dt className="uppercase tracking-[0.14em] text-stone">Asal</dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {product.origin}
                </dd>
              </div>
              <div className="rounded-sharp border border-line bg-paper p-3.5">
                <dt className="uppercase tracking-[0.14em] text-stone">
                  Tingkat Sangrai
                </dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {product.roastLevel}
                </dd>
              </div>
              <div className="rounded-sharp border border-line bg-paper p-3.5">
                <dt className="uppercase tracking-[0.14em] text-stone">
                  Proses
                </dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {product.process}
                </dd>
              </div>
              <div className="rounded-sharp border border-line bg-paper p-3.5">
                <dt className="uppercase tracking-[0.14em] text-stone">
                  Berat Bersih
                </dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {product.weightLabel}
                </dd>
              </div>
            </dl>
          </div>

          {/* Kolom kanan: informasi rasa, pilihan gilingan, jumlah, dan tombol pesan */}
          <div className="lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-brick">
              {product.characterRole}
            </p>
            <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 font-serif text-2xl text-espresso">
              {formatRupiah(product.price)}{" "}
              <span className="font-sans text-xs font-normal uppercase tracking-[0.14em] text-stone">
                per {product.weightLabel}
              </span>
            </p>

            <BodyText tone="primary" className="mt-4">
              {product.shortDescription}
            </BodyText>

            {/* Catatan rasa */}
            <div className="mt-6">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-stone">
                Catatan Rasa
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {product.tastingNotes.map((note) => (
                  <li
                    key={note}
                    className="rounded-sharp border border-line bg-mist px-3.5 py-1.5 font-sans text-xs font-medium text-charcoal"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pilihan gilingan */}
            <div className="mt-7 border-t border-line pt-6">
              <p
                id="label-pilihan-gilingan"
                className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
              >
                Pilih Bentuk Gilingan
              </p>
              <div
                role="radiogroup"
                aria-labelledby="label-pilihan-gilingan"
                className="mt-3 grid gap-2.5 sm:grid-cols-2"
              >
                {grindOptions.map((option) => {
                  const isSelected = selectedGrind === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setSelectedGrind(option);
                        setAddedNotice(false);
                      }}
                      className={`min-h-[46px] rounded-sharp border px-4 py-2.5 text-left font-sans text-xs font-medium transition-colors duration-[220ms] ${
                        isSelected
                          ? "border-espresso bg-espresso text-paper"
                          : "border-line bg-paper text-charcoal hover:border-espresso/50 hover:bg-mist"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Jumlah dan tombol aksi */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center rounded-sharp border border-line bg-mist">
                <button
                  type="button"
                  onClick={() => {
                    setQuantity((prev) => Math.max(1, prev - 1));
                    setAddedNotice(false);
                  }}
                  aria-label="Kurangi jumlah bungkus"
                  className="inline-flex h-12 w-12 items-center justify-center text-charcoal transition-colors hover:bg-paper"
                >
                  <MinusIcon className="h-4 w-4" />
                </button>
                <span className="min-w-[44px] text-center font-sans text-sm font-semibold text-charcoal">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuantity((prev) => Math.min(20, prev + 1));
                    setAddedNotice(false);
                  }}
                  aria-label="Tambah jumlah bungkus"
                  className="inline-flex h-12 w-12 items-center justify-center text-charcoal transition-colors hover:bg-paper"
                >
                  <PlusIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 flex-wrap gap-3">
                <Button
                  type="button"
                  variant="espresso"
                  onClick={handleAddToCart}
                  className="flex-1 sm:flex-none"
                >
                  Tambah ke Keranjang ({formatRupiah(totalPrice)})
                </Button>
                <Button
                  href={directWhatsAppHref}
                  external
                  variant="outline"
                  className="flex-1 sm:flex-none"
                >
                  Pesan {product.name} via WhatsApp
                </Button>
              </div>
            </div>

            {addedNotice && (
              <div
                role="status"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-sharp border border-line bg-mist px-4 py-3 font-sans text-xs text-charcoal"
              >
                <span>
                  {quantity} bungkus {product.name} ({selectedGrind}) ditambahkan ke keranjang.
                </span>
                <button
                  type="button"
                  onClick={openCart}
                  className="min-h-[36px] font-semibold uppercase tracking-[0.14em] text-brick underline underline-offset-4 hover:text-espresso"
                >
                  Buka Keranjang
                </button>
              </div>
            )}

            {/* Cerita tokoh dan saran seduh */}
            <div className="mt-8 space-y-6 border-t border-line pt-6">
              <div>
                <h2 className="font-serif text-xl text-charcoal">
                  Cerita di Balik {product.name}
                </h2>
                <BodyText className="mt-2.5">{product.story}</BodyText>
              </div>

              <div className="rounded-sharp border border-line bg-mist p-5">
                <h2 className="font-serif text-lg text-charcoal">
                  Saran Seduh dari Meja Bar
                </h2>
                <BodyText size="sm" tone="primary" className="mt-2">
                  {product.brewSuggestion}
                </BodyText>
              </div>
            </div>
          </div>
        </div>

        <BrickMotif className="my-14 sm:my-16" />

        {/* Tautan kembali ke toko dan racikan lainnya */}
        <section aria-labelledby="judul-racikan-lainnya">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Stok Sangrai Lainnya</Eyebrow>
              <SectionTitle as="h2" className="mt-1.5">
                <span id="judul-racikan-lainnya">
                  Racikan Tetangga Lainnya
                </span>
              </SectionTitle>
            </div>
            <Link
              href="/toko"
              className="inline-flex min-h-[44px] items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:text-brick"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Kembali ke Semua Biji Kopi</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {otherProducts.slice(0, 3).map((other) => (
              <Link
                key={other.slug}
                href={`/toko/${other.slug}`}
                className="group flex flex-col justify-between rounded-sharp border border-line bg-paper p-5 text-center transition-colors hover:border-espresso/45"
              >
                <div>
                  <div className="rounded-sharp bg-mist px-4 py-5">
                    <div className="transition-transform duration-300 ease-bimo group-hover:-translate-y-1">
                      <BeanBagSvg product={other} className="max-w-[140px]" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-serif text-lg text-charcoal group-hover:text-brick">
                    {other.name}
                  </h3>
                  <p className="mt-1 font-sans text-xs text-stone">
                    {other.origin}
                  </p>
                  <p className="mt-2 font-serif text-base text-espresso">
                    {formatRupiah(other.price)}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center justify-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-stone group-hover:text-espresso">
                  <span>Lihat {other.name}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </article>
  );
}