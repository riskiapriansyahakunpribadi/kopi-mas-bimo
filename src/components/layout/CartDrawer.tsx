/*
 * JUDUL: src/components/layout/CartDrawer.tsx menampilkan laci keranjang belanja geser dari kanan dengan kontrol jumlah, keadaan kosong, peringatan penyimpanan, pemulihan fokus keyboard, dan tombol Pesan via WhatsApp.
 * BOLEH DIUBAH: Format susunan teks pesan pesanan WhatsApp jika ingin menambah informasi tambahan.
 * JANGAN DIHAPUS: Kontrol keyboard Escape, pemulihan fokus previousFocusRef, tombol tambah, kurang, hapus, dan pemanggilan buildWhatsAppUrl (berpengaruh ke src/app/layout.tsx dan halaman Toko).
 * BERPENGARUH KE: Proses peninjauan keranjang dan penyelesaian pesanan biji kopi di seluruh situs.
 */

"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/components/layout/CartProvider";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/format";
import { BIMO_DURATION, BIMO_EASE } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import {
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/ui/Icons";

export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isOpen,
    storageError,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, closeCart]);

  const buildOrderWhatsAppHref = () => {
    const itemLines = items.map(
      (item, index) =>
        `${index + 1}. ${item.productName} (${item.grind}) x ${item.quantity} = ${formatRupiah(
          item.price * item.quantity
        )}`
    );

    const message = [
      "Halo Kopi Mas Bimo, saya ingin memesan biji kopi berikut:",
      ...itemLines,
      `Perkiraan total: ${formatRupiah(subtotal)}`,
      "Mohon info ketersediaan stok dan pilihan pengiriman atau ambil di outlet.",
    ].join("\n");

    return buildWhatsAppUrl(message);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang belanja biji kopi"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Latar peredup */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: BIMO_DURATION.fast, ease: BIMO_EASE }}
            onClick={closeCart}
            className="absolute inset-0 bg-charcoal/55"
          />

          {/* Panel laci dari sisi kanan */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: BIMO_DURATION.header, ease: BIMO_EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-paper text-charcoal shadow-2xl will-change-transform"
          >
            {/* Kepala laci */}
            <div className="flex shrink-0 items-center justify-between border-b border-line bg-mustard px-5 py-4">
              <div>
                <h2 className="font-serif text-xl text-charcoal">
                  Keranjang Belanja
                </h2>
                <p className="font-sans text-xs text-charcoal/80">
                  {totalCount} bungkus dipilih
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCart}
                aria-label="Tutup keranjang belanja"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sharp border border-charcoal/20 bg-paper text-charcoal transition-colors hover:bg-espresso hover:text-paper"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Peringatan bila localStorage diblokir peramban */}
            {storageError && (
              <div
                role="status"
                className="border-b border-line bg-mist px-5 py-3 font-sans text-xs leading-[1.6] text-charcoal"
              >
                {storageError}
              </div>
            )}

            {/* Daftar isi keranjang atau keadaan kosong */}
            <div className="flex-1 overflow-y-auto px-5 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-xl text-charcoal">
                    Keranjang masih kosong.
                  </p>
                  <p className="mt-2 max-w-xs font-sans text-sm leading-[1.65] text-stone">
                    Pilih biji kopi 250 gram dari halaman Toko, tentukan jenis gilingan, lalu tambahkan ke sini.
                  </p>
                  <div className="mt-6">
                    <Button
                      href="/toko"
                      variant="espresso"
                      onClick={closeCart}
                    >
                      Lihat Biji Kopi di Toko
                    </Button>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <li
                      key={`${item.productSlug}-${item.grind}`}
                      className="py-5 first:pt-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-serif text-base text-charcoal">
                            {item.productName}
                          </p>
                          <p className="mt-0.5 font-sans text-xs text-stone">
                            {item.grind}
                          </p>
                          <p className="mt-1.5 font-sans text-sm font-semibold text-charcoal">
                            {formatRupiah(item.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeItem(item.productSlug, item.grind)
                          }
                          aria-label={`Hapus ${item.productName} (${item.grind}) dari keranjang`}
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sharp border border-line text-stone transition-colors hover:border-brick hover:text-brick"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-sharp border border-line bg-mist">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productSlug, item.grind, -1)
                            }
                            aria-label={`Kurangi jumlah ${item.productName}`}
                            className="inline-flex h-11 w-11 items-center justify-center text-charcoal transition-colors hover:bg-paper"
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[36px] text-center font-sans text-sm font-medium text-charcoal">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productSlug, item.grind, 1)
                            }
                            aria-label={`Tambah jumlah ${item.productName}`}
                            className="inline-flex h-11 w-11 items-center justify-center text-charcoal transition-colors hover:bg-paper"
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="font-sans text-sm font-semibold text-espresso">
                          {formatRupiah(item.price * item.quantity)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Ringkasan total dan tombol kirim ke WhatsApp */}
            {items.length > 0 && (
              <div className="shrink-0 border-t border-line bg-mist px-5 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-stone">
                    Perkiraan Total
                  </span>
                  <span className="font-serif text-xl text-charcoal">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-xs text-stone">
                  Ongkos kirim atau jadwal ambil di outlet dikonfirmasi langsung oleh admin di WhatsApp.
                </p>

                <div className="mt-4 flex flex-col gap-2.5">
                  <Button
                    href={buildOrderWhatsAppHref()}
                    external
                    variant="espresso"
                    className="w-full"
                  >
                    Pesan via WhatsApp
                  </Button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="min-h-[44px] w-full rounded-sharp font-sans text-xs font-medium uppercase tracking-[0.14em] text-stone transition-colors hover:text-brick-dark"
                  >
                    Kosongkan Keranjang
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}