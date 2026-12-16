/*
 * JUDUL: src/components/ui/Button.tsx merender tombol persegi panjang standar Kopi Mas Bimo dengan variasi kopi tua, outline, kuning kunyit, dan ghost serta penerusan onClick pada tautan maupun tombol.
 * BOLEH DIUBAH: Padding atau skala huruf tombol jika diperlukan penyesuaian pada layar tertentu.
 * JANGAN DIHAPUS: Ekspor Button beserta properti variant, href, external, type, dan onClick (berpengaruh ke seluruh halaman Tahap 5 hingga Tahap 9 serta CartDrawer.tsx).
 * BERPENGARUH KE: Seluruh tombol utama, tautan antarhalaman, dan tombol pesan WhatsApp.
 */

import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "espresso" | "outline" | "mustard" | "ghost";
  href?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function Button({
  children,
  variant = "espresso",
  href,
  external = false,
  type = "button",
  onClick,
  disabled = false,
  ariaLabel,
  className = "",
}: ButtonProps) {
  const baseClass =
    "inline-flex min-h-[46px] items-center justify-center rounded-sharp px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.14em] select-none transition-colors duration-[220ms] ease-bimo disabled:opacity-50";

  const variantClass =
    variant === "espresso"
      ? "border border-espresso bg-espresso text-paper hover:bg-charcoal active:translate-y-[1px]"
      : variant === "outline"
        ? "border border-espresso bg-transparent text-espresso hover:bg-espresso hover:text-paper active:translate-y-[1px]"
        : variant === "mustard"
          ? "border border-charcoal/20 bg-mustard text-charcoal hover:brightness-95 active:translate-y-[1px]"
          : "border border-line bg-mist text-charcoal hover:border-espresso/40 hover:bg-paper";

  const combinedClass = `${baseClass} ${variantClass} ${className}`;

  if (href) {
    const isExternal = external || href.startsWith("http");

    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          aria-label={ariaLabel}
          className={combinedClass}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={combinedClass}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={combinedClass}
    >
      {children}
    </button>
  );
}