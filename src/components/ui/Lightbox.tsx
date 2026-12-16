/*
 * JUDUL: src/components/ui/Lightbox.tsx menampilkan pratinjau foto layar penuh dengan transisi fade skala 0.98 ke 1, transisi foto halus, serta navigasi keyboard panah kiri, kanan, dan Escape.
 * BOLEH DIUBAH: Ukuran maksimum bingkai pratinjau foto.
 * JANGAN DIHAPUS: Penanganan tombol Escape, ArrowLeft, ArrowRight, pemindahan fokus ke tombol Tutup saat dibuka, serta pengembalian fokus ke pemicu saat ditutup (berpengaruh ke KitchenFeed.tsx).
 * BERPENGARUH KE: Interaksi pratinjau foto besar pada kisi "Dari Dapur Kami" di beranda.
 */

"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BIMO_DURATION, BIMO_EASE } from "@/lib/motion";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
} from "@/components/ui/Icons";
import { SafeImage } from "@/components/ui/SafeImage";

export interface LightboxPhoto {
  id: string;
  imageId: string;
  caption: string;
  locationTag?: string;
}

interface LightboxProps {
  items: LightboxPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen && activeIndex !== null ? items[activeIndex] : null;

  // Mengunci guliran halaman dan menyimpan fokus pemicu hanya saat dialog dibuka atau ditutup
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Menangani navigasi keyboard saat lightbox terbuka tanpa mereset fokus atau guliran
  useEffect(() => {
    if (!isOpen || activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${activeItem.caption}`}
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 0.98 }
          }
          animate={{ opacity: 1, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.98 }
          }
          transition={{ duration: BIMO_DURATION.fast, ease: BIMO_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-crisp border border-line bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line bg-mist px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.16em]">
                {activeItem.locationTag && (
                  <span className="text-charcoal">{activeItem.locationTag}</span>
                )}
                <span className="text-stone">
                  {activeIndex + 1} dari {items.length}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sharp border border-line bg-paper px-3.5 py-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-espresso hover:bg-espresso hover:text-paper"
              >
                <span>Tutup</span>
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist sm:aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: BIMO_DURATION.fast, ease: BIMO_EASE }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    imageId={activeItem.imageId}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                  />
                </motion.div>
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sharp border border-line bg-paper/95 text-charcoal shadow-md transition-colors hover:bg-espresso hover:text-paper sm:left-4"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sharp border border-line bg-paper/95 text-charcoal shadow-md transition-colors hover:bg-espresso hover:text-paper sm:right-4"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-line bg-paper px-5 py-4 sm:px-6">
              <p className="font-sans text-sm leading-[1.68] text-charcoal sm:text-base">
                {activeItem.caption}
              </p>
              <p className="mt-1.5 font-sans text-xs text-stone">
                Gunakan tombol panah kiri atau kanan untuk berpindah foto, dan tombol Escape untuk menutup.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}