/*
 * JUDUL: src/components/layout/Header.tsx merender header dua bagian (pita kuning kunyit yang mengecil saat digulir dan bilah navigasi abu terang) serta laci menu geser kiri dengan pengelolaan fokus keyboard penuh.
 * BOLEH DIUBAH: Ambang jarak gulir SCROLL_ENTER_COMPACT_PX (96 piksel) dan SCROLL_EXIT_COMPACT_PX (40 piksel) bila titik transisi mengecil ingin disesuaikan.
 * JANGAN DIHAPUS: Penyangga tinggi statis di atas header, menu geser kiri (hamburger) beserta pemulihan fokus, dropdown + Kontak dengan kontrol Escape dan onBlur, serta ikon keranjang yang membaca useCart (berpengaruh ke src/app/layout.tsx).
 * BERPENGARUH KE: Navigasi utama dan kestabilan guliran pada seluruh halaman mulai lebar 320 piksel hingga 1440 piksel ke atas.
 */

"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  contactDropdownLabel,
  contactDropdownLinks,
  desktopNavLinks,
  hamburgerMenuLinks,
} from "@/data/navigation";
import { BIMO_DURATION, BIMO_EASE, BIMO_STAGGER } from "@/lib/motion";
import { useCart } from "@/components/layout/CartProvider";
import { Logo } from "@/components/ui/Logo";
import {
  CartBagIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/Icons";

// Pemisahan ambang masuk dan keluar mencegah header berkedip di sekitar titik gulir tertentu
const SCROLL_ENTER_COMPACT_PX = 96;
const SCROLL_EXIT_COMPACT_PX = 40;

export function Header() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { totalCount, lastAddedAt, openCart } = useCart();

  const [isCompact, setIsCompact] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const contactContainerRef = useRef<HTMLDivElement>(null);
  const closeDrawerButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsCompact((prev) => {
        if (!prev && currentY > SCROLL_ENTER_COMPACT_PX) {
          return true;
        }
        if (prev && currentY < SCROLL_EXIT_COMPACT_PX) {
          return false;
        }
        return prev;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsDrawerOpen(false);
    setIsContactOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      closeDrawerButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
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
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isContactOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        contactContainerRef.current &&
        !contactContainerRef.current.contains(event.target as Node)
      ) {
        setIsContactOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsContactOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isContactOpen]);

  const handleContactBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (
      contactContainerRef.current &&
      (!nextFocused || !contactContainerRef.current.contains(nextFocused))
    ) {
      setIsContactOpen(false);
    }
  };

  const isContactActive = contactDropdownLinks.some(
    (item) => pathname === item.href
  );

  return (
    <>
      {/* Penyangga tinggi statis menjaga tinggi dokumen tetap stabil saat pita kuning menyusut */}
      <div
        aria-hidden="true"
        className="h-[88px] w-full shrink-0 sm:h-[112px] lg:h-[160px]"
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div
          className={`pointer-events-auto mx-auto w-full max-w-sheet transition-shadow duration-[300ms] ease-bimo ${
            isCompact ? "shadow-[0_6px_20px_rgba(29,27,22,0.12)]" : ""
          }`}
        >
          {/* Pita kuning kunyit yang menyusut khusus pada tinggi dalam 300ms */}
          <div
            className={`grid grid-cols-[1fr_auto_1fr] items-center bg-mustard px-3 transition-[height] duration-[300ms] ease-bimo sm:px-8 ${
              isCompact ? "h-[60px] sm:h-[64px]" : "h-[88px] sm:h-[112px]"
            }`}
          >
            {/* Kiri: tombol menu hamburger */}
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                aria-expanded={isDrawerOpen}
                aria-controls="bimo-menu-drawer"
                aria-label="Buka menu navigasi"
                className="inline-flex h-11 min-w-[44px] items-center gap-2 rounded-sharp px-1.5 text-charcoal transition-opacity duration-[220ms] hover:opacity-75 sm:px-2"
              >
                <MenuIcon className="h-5 w-5" />
                <span className="hidden font-sans text-xs font-medium uppercase tracking-[0.16em] sm:inline">
                  Menu
                </span>
              </button>
            </div>

            {/* Tengah: logo SVG adaptif mengecil seirama dengan pita kuning */}
            <div className="flex items-center justify-center">
              <Link
                href="/"
                aria-label="Beranda Kopi Mas Bimo"
                className="inline-flex min-h-[44px] items-center justify-center px-1 sm:px-2"
              >
                <div
                  className={`origin-center transition-transform duration-[300ms] ease-bimo will-change-transform ${
                    isCompact
                      ? "scale-[0.82] sm:scale-[0.8]"
                      : "scale-100"
                  }`}
                >
                  <Logo
                    variant="dark"
                    className="h-auto w-[132px] min-[375px]:w-[152px] sm:w-[176px]"
                  />
                </div>
              </Link>
            </div>

            {/* Kanan: ikon keranjang muncul saat terisi dengan angka bergerak naik singkat ketika bertambah */}
            <div className="flex items-center justify-end">
              {totalCount > 0 ? (
                <button
                  type="button"
                  onClick={openCart}
                  aria-label={`Buka keranjang belanja, ${totalCount} barang`}
                  className="relative inline-flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-sharp px-1.5 text-charcoal transition-opacity duration-[220ms] hover:opacity-75 sm:gap-1.5 sm:px-2.5"
                >
                  <CartBagIcon className="h-5 w-5" />
                  <motion.span
                    key={`${totalCount}-${lastAddedAt}`}
                    initial={false}
                    animate={
                      prefersReducedMotion || lastAddedAt === 0
                        ? { y: 0 }
                        : { y: [0, -5, 0] }
                    }
                    transition={{
                      duration: BIMO_DURATION.header,
                      ease: BIMO_EASE,
                    }}
                    className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-sharp bg-espresso px-1.5 font-sans text-[11px] font-semibold text-paper will-change-transform"
                  >
                    {totalCount}
                  </motion.span>
                </button>
              ) : (
                <span aria-hidden="true" className="h-11 w-11" />
              )}
            </div>
          </div>

          {/* Bilah navigasi abu terang (khusus desktop >= 1024px) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden border-b border-line bg-mist px-6 lg:block"
          >
            <div className="mx-auto flex h-12 max-w-[980px] items-center justify-center gap-7">
              {desktopNavLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group relative inline-flex h-full items-center font-sans text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-[220ms] ${
                      isActive
                        ? "font-semibold text-charcoal"
                        : "text-stone hover:text-charcoal"
                    }`}
                  >
                    <span className="relative py-1">
                      {item.label}
                      <span
                        className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-center bg-espresso transition-transform duration-[220ms] ease-bimo ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        }`}
                      />
                    </span>
                  </Link>
                );
              })}

              {/* Dropdown + Kontak */}
              <div
                ref={contactContainerRef}
                className="relative flex h-full items-center"
                onMouseEnter={() => setIsContactOpen(true)}
                onMouseLeave={() => setIsContactOpen(false)}
                onBlur={handleContactBlur}
              >
                <button
                  type="button"
                  aria-expanded={isContactOpen}
                  aria-haspopup="menu"
                  onClick={() => setIsContactOpen((prev) => !prev)}
                  className={`group relative inline-flex h-full items-center font-sans text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-[220ms] ${
                    isContactActive || isContactOpen
                      ? "font-semibold text-charcoal"
                      : "text-stone hover:text-charcoal"
                  }`}
                >
                  <span className="relative py-1">
                    {contactDropdownLabel}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-center bg-espresso transition-transform duration-[220ms] ease-bimo ${
                        isContactActive || isContactOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence>
                  {isContactOpen && (
                    <motion.div
                      role="menu"
                      aria-label="Pilihan halaman kontak"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 4 }
                      }
                      transition={{
                        duration: BIMO_DURATION.fast,
                        ease: BIMO_EASE,
                      }}
                      className="absolute right-0 top-full pt-1"
                    >
                      <ul className="w-52 rounded-sharp bg-espresso py-2 text-paper shadow-xl">
                        {contactDropdownLinks.map((subItem) => {
                          const isSubActive = pathname === subItem.href;

                          return (
                            <li key={subItem.href}>
                              <Link
                                role="menuitem"
                                href={subItem.href}
                                onClick={() => setIsContactOpen(false)}
                                className={`block px-4 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                                  isSubActive
                                    ? "bg-paper/15 text-mustard"
                                    : "text-paper/90 hover:bg-paper/10 hover:text-mustard"
                                }`}
                              >
                                {subItem.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Panel menu geser dari kiri (tombol hamburger) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div
            id="bimo-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu utama Kopi Mas Bimo"
            className="fixed inset-0 z-50 flex"
          >
            {/* Latar peredup */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: BIMO_DURATION.fast, ease: BIMO_EASE }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-charcoal/55"
            />

            {/* Panel geser dari kiri dengan kepala dan kaki tetap */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { x: "-100%" }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "-100%" }}
              transition={{ duration: BIMO_DURATION.header, ease: BIMO_EASE }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col overflow-hidden bg-paper text-charcoal shadow-2xl will-change-transform sm:max-w-sm"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-line bg-mustard px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Beranda Kopi Mas Bimo"
                  className="inline-flex min-h-[44px] items-center"
                >
                  <Logo variant="dark" className="h-auto w-[138px]" />
                </Link>
                <button
                  ref={closeDrawerButtonRef}
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Tutup menu navigasi"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sharp border border-charcoal/20 bg-paper text-charcoal transition-colors hover:bg-espresso hover:text-paper"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <nav
                aria-label="Daftar seluruh halaman"
                className="flex-1 overflow-y-auto px-5 py-3"
              >
                <ul className="divide-y divide-line">
                  {hamburgerMenuLinks.map((item, index) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);

                    return (
                      <motion.li
                        key={item.href}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, x: -10 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: BIMO_DURATION.fast,
                          delay: prefersReducedMotion
                            ? 0
                            : index * BIMO_STAGGER.menu,
                          ease: BIMO_EASE,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setIsDrawerOpen(false)}
                          className={`flex min-h-[44px] items-center justify-between py-2 font-sans text-sm uppercase tracking-[0.14em] transition-colors ${
                            isActive
                              ? "font-semibold text-espresso"
                              : "font-normal text-stone hover:text-charcoal"
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span className="h-2 w-2 rounded-sharp bg-brick" />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="shrink-0 border-t border-line bg-mist px-5 py-4 font-sans text-xs text-stone">
                <p className="font-medium text-charcoal">
                  {siteConfig.headOfficeArea}
                </p>
                <p className="mt-1">{siteConfig.operatingHours}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}