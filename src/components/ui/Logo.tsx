/*
 * JUDUL: src/components/ui/Logo.tsx merender wordmark resmi KOPI MAS BIMO dalam dua baris huruf serif tegas kapital sebagai SVG dengan versi gelap dan terang.
 * BOLEH DIUBAH: Ukuran lebar bawaan SVG jika proporsi di header atau footer ingin disesuaikan.
 * JANGAN DIHAPUS: Ekspor Logo dan properti variant karena digunakan di Header, menu hamburger, dan Footer (berpengaruh ke Header.tsx dan Footer.tsx).
 * BERPENGARUH KE: Identitas merek utama di bagian atas dan bawah seluruh halaman.
 */

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const fillColor = variant === "dark" ? "#1D1B16" : "#FFFFFF";
  const lineOpacity = variant === "dark" ? "0.28" : "0.35";

  return (
    <svg
      viewBox="0 0 220 56"
      width="176"
      height="45"
      fill="none"
      role="img"
      aria-label="Kopi Mas Bimo"
      className={`block select-none ${className}`}
    >
      <text
        x="110"
        y="21"
        textAnchor="middle"
        fill={fillColor}
        fontFamily="var(--font-young-serif), Georgia, serif"
        fontSize="18"
        letterSpacing="4.6"
      >
        KOPI
      </text>

      <line
        x1="56"
        y1="28"
        x2="164"
        y2="28"
        stroke={fillColor}
        strokeOpacity={lineOpacity}
        strokeWidth="1"
      />

      <text
        x="110"
        y="49"
        textAnchor="middle"
        fill={fillColor}
        fontFamily="var(--font-young-serif), Georgia, serif"
        fontSize="21"
        letterSpacing="2.2"
      >
        MAS BIMO
      </text>
    </svg>
  );
}