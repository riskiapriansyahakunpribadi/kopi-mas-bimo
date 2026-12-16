/*
 * JUDUL: src/components/ui/Typography.tsx menyediakan pembungkus jarak konten dan komponen tipografi dasar Kopi Mas Bimo.
 * BOLEH DIUBAH: Ukuran huruf clamp() atau padding horizontal Container bila ritme ruang perlu disesuaikan.
 * JANGAN DIHAPUS: Ekspor Container, Eyebrow, DisplayTitle, PageTitle, SectionTitle, dan BodyText (berpengaruh ke seluruh halaman dan bagian beranda pada Tahap 4 hingga Tahap 9).
 * BERPENGARUH KE: Konsistensi lebar isi di dalam kolom putih serta hierarki huruf Young Serif dan Hanken Grotesk.
 */

import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[980px] px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`font-sans text-xs font-medium uppercase tracking-[0.2em] text-stone ${className}`}
    >
      {children}
    </p>
  );
}

interface DisplayTitleProps {
  children: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}

export function DisplayTitle({
  children,
  as = "h1",
  className = "",
}: DisplayTitleProps) {
  const Tag = as;

  return (
    <Tag
      className={`font-serif text-[clamp(1.9rem,3.6vw,3.1rem)] font-normal leading-[1.16] tracking-[-0.01em] text-charcoal ${className}`}
    >
      {children}
    </Tag>
  );
}

interface PageTitleProps {
  children: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}

export function PageTitle({
  children,
  as = "h1",
  className = "",
}: PageTitleProps) {
  const Tag = as;

  return (
    <Tag
      className={`font-sans text-[clamp(1.85rem,3.4vw,2.85rem)] font-light leading-[1.2] tracking-[-0.015em] text-charcoal ${className}`}
    >
      {children}
    </Tag>
  );
}

interface SectionTitleProps {
  children: ReactNode;
  as?: "h2" | "h3";
  className?: string;
}

export function SectionTitle({
  children,
  as = "h2",
  className = "",
}: SectionTitleProps) {
  const Tag = as;

  return (
    <Tag
      className={`font-sans text-[clamp(1.45rem,2.4vw,2.1rem)] font-light leading-[1.25] tracking-[-0.01em] text-charcoal ${className}`}
    >
      {children}
    </Tag>
  );
}

interface BodyTextProps {
  children: ReactNode;
  tone?: "primary" | "secondary";
  size?: "sm" | "base" | "lg";
  className?: string;
}

export function BodyText({
  children,
  tone = "secondary",
  size = "base",
  className = "",
}: BodyTextProps) {
  const toneClass = tone === "primary" ? "text-charcoal" : "text-stone";
  const sizeClass =
    size === "sm"
      ? "text-sm leading-[1.68]"
      : size === "lg"
        ? "text-base sm:text-lg leading-[1.72]"
        : "text-[15px] sm:text-base leading-[1.74]";

  return (
    <p className={`font-sans font-normal ${toneClass} ${sizeClass} ${className}`}>
      {children}
    </p>
  );
}