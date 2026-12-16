/*
 * JUDUL: src/components/pages/MenuBoard.tsx merender daftar harga satu kolom bergaya papan tulis kedai dengan garis titik-titik penghubung dan tiga tab kategori (Kopi, Non Kopi, Makanan) yang mendukung keyboard dan layar 320 piksel.
 * BOLEH DIUBAH: Gaya bingkai papan menu atau catatan kecil di bawah daftar harga.
 * JANGAN DIHAPUS: Peran aksesibilitas role="tablist", role="tab", role="tabpanel", navigasi panah keyboard (ArrowLeft, ArrowRight, Home, End), serta pembacaan menuCategories dan menuItems (berpengaruh ke src/app/menu/page.tsx).
 * BERPENGARUH KE: Interaksi pergantian kategori dan tampilan harga pada halaman /menu.
 */

"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { menuCategories, menuItems } from "@/data/menu";
import type { MenuCategoryId } from "@/types/content";
import { formatRupiah } from "@/lib/format";
import { BIMO_DURATION, BIMO_EASE } from "@/lib/motion";

export function MenuBoard() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("kopi");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeCategoryMeta = useMemo(
    () =>
      menuCategories.find((category) => category.id === activeCategory) ??
      menuCategories[0],
    [activeCategory]
  );

  const visibleItems = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const totalTabs = menuCategories.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % totalTabs;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + totalTabs) % totalTabs;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = totalTabs - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetCategory = menuCategories[nextIndex];
      if (targetCategory) {
        setActiveCategory(targetCategory.id);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Pilihan tab kategori yang bisa dioperasikan klik dan tombol panah keyboard */}
      <div
        role="tablist"
        aria-label="Kategori menu Kopi Mas Bimo"
        className="grid grid-cols-3 gap-2 sm:gap-3"
      >
        {menuCategories.map((category, index) => {
          const isSelected = category.id === activeCategory;

          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-menu-${category.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-menu-${category.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveCategory(category.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`min-h-[48px] rounded-sharp border px-2 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.1em] transition-colors duration-[220ms] ease-bimo sm:px-5 sm:text-sm sm:tracking-[0.14em] ${
                isSelected
                  ? "border-espresso bg-espresso text-mustard"
                  : "border-line bg-mist text-charcoal hover:border-espresso/50 hover:bg-paper"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Papan menu satu kolom bergaya papan tulis kedai */}
      <div
        id={`panel-menu-${activeCategory}`}
        role="tabpanel"
        aria-labelledby={`tab-menu-${activeCategory}`}
        className="mt-5 overflow-hidden rounded-crisp border-2 border-espresso bg-espresso px-4 py-7 text-paper shadow-md sm:px-9 sm:py-10"
      >
        {/* Kepala papan tulis */}
        <div className="border-b border-paper/20 pb-5 text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mustard">
            Papan Menu Harian
          </p>
          <h2 className="mt-1.5 font-serif text-2xl text-paper sm:text-3xl">
            {activeCategoryMeta.label}
          </h2>
          <p className="mx-auto mt-2 max-w-lg font-sans text-xs leading-[1.65] text-paper/80 sm:text-sm">
            {activeCategoryMeta.note}
          </p>
        </div>

        {/* Isi daftar satu kolom dengan garis titik-titik penghubung */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: BIMO_DURATION.fast, ease: BIMO_EASE }}
            className="mt-7"
          >
            {visibleItems.length === 0 ? (
              <div className="py-10 text-center">
                <p className="font-serif text-lg text-paper">
                  Daftar menu untuk kategori ini belum tersedia.
                </p>
                <p className="mt-2 font-sans text-sm text-paper/75">
                  Silakan pilih kategori lain di atas atau tanyakan langsung ke kasir kedai.
                </p>
              </div>
            ) : (
              <ul className="space-y-6">
                {visibleItems.map((item) => (
                  <li key={item.id} className="group">
                    <div className="flex items-baseline gap-2 sm:gap-3">
                      <h3 className="font-serif text-base text-paper sm:text-lg">
                        {item.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="mb-1 min-w-[16px] flex-1 border-b border-dotted border-paper/35"
                      />
                      <span className="shrink-0 font-sans text-sm font-semibold tracking-[0.04em] text-mustard sm:text-base">
                        {formatRupiah(item.price)}
                      </span>
                    </div>
                    <p className="mt-1.5 pr-2 font-sans text-xs leading-[1.65] text-paper/80 sm:pr-4 sm:text-sm">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Catatan kaki papan tulis */}
        <div className="mt-8 border-t border-paper/20 pt-5 text-center font-sans text-xs text-paper/75">
          Seluruh harga sudah termasuk pajak kedai. Bisa pesan langsung di meja bar atau bungkus bawa pulang.
        </div>
      </div>
    </div>
  );
}