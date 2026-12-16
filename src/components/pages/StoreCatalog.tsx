/*
 * JUDUL: src/components/pages/StoreCatalog.tsx merender katalog dua kolom kemasan biji kopi 250 gram dengan filter asal dan tingkat sangrai, keadaan kosong, animasi angkat 6 piksel saat hover atau fokus, serta tombol tambah ke keranjang.
 * BOLEH DIUBAH: Tata letak bilah filter atau teks umpan balik singkat saat barang masuk keranjang.
 * JANGAN DIHAPUS: Integrasi useCart(), komponen BeanBagSvg, keadaan kosong dengan tombol reset filter, serta perilaku tombol terlihat di layar sentuh dan muncul saat hover di desktop (berpengaruh ke src/app/toko/page.tsx).
 * BERPENGARUH KE: Seluruh interaksi pencarian, penyaringan, dan pembelian cepat pada halaman /toko.
 */

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  originFilters,
  productsData,
  roastLevelFilters,
} from "@/data/products";
import type { ProductItem, RoastLevel } from "@/types/content";
import { formatRupiah } from "@/lib/format";
import { BIMO_STAGGER } from "@/lib/motion";
import { useCart } from "@/components/layout/CartProvider";
import { BeanBagSvg } from "@/components/ui/BeanBagSvg";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CartBagIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function StoreCatalog() {
  const { addItem, openCart, totalCount } = useCart();

  const [selectedRoast, setSelectedRoast] = useState<"Semua" | RoastLevel>(
    "Semua"
  );
  const [selectedOrigin, setSelectedOrigin] = useState<string>("Semua");
  const [recentAddedSlug, setRecentAddedSlug] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchRoast =
        selectedRoast === "Semua" || product.roastLevel === selectedRoast;
      const matchOrigin =
        selectedOrigin === "Semua" || product.origin === selectedOrigin;
      return matchRoast && matchOrigin;
    });
  }, [selectedRoast, selectedOrigin]);

  const handleQuickAdd = (product: ProductItem) => {
    addItem(product, "Biji Utuh", 1);
    setRecentAddedSlug(product.slug);
  };

  const handleResetFilters = () => {
    setSelectedRoast("Semua");
    setSelectedOrigin("Semua");
  };

  const isFiltered = selectedRoast !== "Semua" || selectedOrigin !== "Semua";

  return (
    <div>
      {/* Bilah filter tingkat sangrai dan asal biji */}
      <div className="rounded-sharp border border-line bg-mist p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-stone">
              Tingkat Sangrai
            </p>
            <div
              role="group"
              aria-label="Filter tingkat sangrai biji kopi"
              className="mt-2 flex flex-wrap gap-2"
            >
              {roastLevelFilters.map((level) => {
                const isSelected = selectedRoast === level;

                return (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedRoast(level)}
                    className={`min-h-[44px] rounded-sharp border px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-[220ms] ease-bimo ${
                      isSelected
                        ? "border-espresso bg-espresso text-paper"
                        : "border-line bg-paper text-charcoal hover:border-espresso/50"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full lg:w-72">
            <label
              htmlFor="filter-asal-biji"
              className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Asal Daerah Biji
            </label>
            <select
              id="filter-asal-biji"
              value={selectedOrigin}
              onChange={(event) => setSelectedOrigin(event.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-sharp border border-line bg-paper px-3.5 py-2 font-sans text-sm text-charcoal focus:border-espresso"
            >
              {originFilters.map((origin) => (
                <option key={origin} value={origin}>
                  {origin === "Semua" ? "Semua Asal Daerah" : origin}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Baris ringkasan jumlah hasil dan pintasan keranjang */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap items-center gap-3 font-sans text-xs text-stone">
            <span>
              Menampilkan {filteredProducts.length} dari {productsData.length}{" "}
              racikan biji kopi
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[36px] font-medium text-brick underline underline-offset-4 transition-colors hover:text-espresso"
              >
                Reset Filter
              </button>
            )}
          </div>

          {totalCount > 0 && (
            <button
              type="button"
              onClick={openCart}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sharp border border-espresso bg-paper px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:bg-espresso hover:text-paper"
            >
              <CartBagIcon className="h-4 w-4" />
              <span>Buka Keranjang ({totalCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Keadaan kosong bila kombinasi filter tidak menemukan produk */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-sharp border border-line bg-paper px-6 py-14 text-center">
          <p className="font-serif text-2xl text-charcoal">
            Belum ada racikan yang cocok dengan pilihan filter ini.
          </p>
          <p className="mx-auto mt-2.5 max-w-md font-sans text-sm leading-[1.68] text-stone">
            Kombinasi asal {selectedOrigin} dengan tingkat sangrai{" "}
            {selectedRoast.toLowerCase()} belum tersedia minggu ini. Tampilkan seluruh racikan untuk melihat enam pilihan yang ada.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              variant="espresso"
              onClick={handleResetFilters}
            >
              Tampilkan Semua Biji Kopi
            </Button>
          </div>
        </div>
      ) : (
        /* Kisi dua kolom kemasan biji kopi mengikuti ritme halaman toko referensi */
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProducts.map((product, index) => {
            const wasJustAdded = recentAddedSlug === product.slug;

            return (
              <Reveal
                key={product.slug}
                delay={(index % 2) * BIMO_STAGGER.photos}
                className="h-full"
              >
                <article className="group flex h-full flex-col rounded-sharp border border-line bg-paper p-5 transition-colors duration-[300ms] ease-bimo hover:border-espresso/40 sm:p-7">
                  {/* Bidang kemasan SVG terangkat 6px dengan bayangan lembut dalam 300ms saat hover atau fokus */}
                  <Link
                    href={`/toko/${product.slug}`}
                    aria-label={`Lihat detail ${product.name}`}
                    className="relative flex items-center justify-center rounded-sharp bg-mist px-6 py-8"
                  >
                    <div className="w-full transition-[transform,filter] duration-[300ms] ease-bimo will-change-transform group-focus-within:-translate-y-[6px] group-focus-within:drop-shadow-[0_14px_16px_rgba(29,27,22,0.16)] group-hover:-translate-y-[6px] group-hover:drop-shadow-[0_14px_16px_rgba(29,27,22,0.16)]">
                      <BeanBagSvg product={product} />
                    </div>
                  </Link>

                  {/* Keterangan nama, asal, berat, dan harga */}
                  <div className="mt-6 flex flex-1 flex-col justify-between text-center">
                    <div>
                      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brick">
                        {product.origin}
                      </p>
                      <Link href={`/toko/${product.slug}`}>
                        <h2 className="mt-1.5 font-serif text-2xl text-charcoal transition-colors group-hover:text-brick">
                          {product.name}
                        </h2>
                      </Link>
                      <p className="mt-1 font-sans text-xs text-stone">
                        Sangrai {product.roastLevel}, {product.weightLabel}
                      </p>
                      <p className="mt-3 font-sans text-sm leading-[1.65] text-stone">
                        {product.shortDescription}
                      </p>
                      <p className="mt-4 font-serif text-xl text-espresso">
                        {formatRupiah(product.price)}
                      </p>
                    </div>

                    {/* Tombol Tambah ke Keranjang: selalu terlihat pada layar sentuh, muncul saat hover atau fokus di desktop */}
                    <div className="mt-6 space-y-2.5 border-t border-line pt-5">
                      <div className="transition-[transform,opacity] duration-[300ms] ease-bimo [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                        <Button
                          type="button"
                          variant="espresso"
                          onClick={() => handleQuickAdd(product)}
                          className="w-full"
                        >
                          Tambah ke Keranjang
                        </Button>
                      </div>

                      {wasJustAdded && (
                        <div
                          role="status"
                          className="flex items-center justify-center gap-3 font-sans text-xs text-espresso"
                        >
                          <span>Masuk keranjang (Biji Utuh).</span>
                          <button
                            type="button"
                            onClick={openCart}
                            className="font-semibold text-brick underline underline-offset-4 hover:text-espresso"
                          >
                            Buka Keranjang
                          </button>
                        </div>
                      )}

                      <Link
                        href={`/toko/${product.slug}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-stone transition-colors hover:text-espresso"
                      >
                        <span>Pilih Gilingan dan Detail {product.name}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      )}
    </div>
  );
}