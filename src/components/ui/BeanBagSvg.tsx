/*
 * JUDUL: src/components/ui/BeanBagSvg.tsx merender ilustrasi SVG kemasan biji kopi 250 gram Kopi Mas Bimo dengan potret garis minimalis untuk enam tokoh tetangga fiktif.
 * BOLEH DIUBAH: Warna dasar kantong kertas atau proporsi garis ilustrasi tokoh.
 * JANGAN DIHAPUS: Ekspor BeanBagSvg dan penanganan keenam nilai characterVariant (berpengaruh ke StoreCatalog.tsx dan ProductDetailClient.tsx).
 * BERPENGARUH KE: Seluruh tampilan kemasan produk pada halaman /toko dan /toko/[slug].
 */

import type { ProductItem } from "@/types/content";

interface BeanBagSvgProps {
  product: ProductItem;
  className?: string;
}

function CharacterPortrait({
  variant,
}: {
  variant: ProductItem["characterVariant"];
}) {
  const stroke = "#1D1B16";

  switch (variant) {
    case "ratna":
      return (
        <g
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Sanggul atas dan garis rambut */}
          <circle cx="120" cy="112" r="11" fill="#F8F5EE" />
          <path d="M97 141c0-16 10-24 23-24s23 8 23 24" fill="#F8F5EE" />
          <path d="M99 139c8-5 15-8 21-8s13 3 21 8" />
          {/* Wajah dan telinga */}
          <path d="M101 142c0 17 8 28 19 28s19-11 19-28" fill="#FFFFFF" />
          {/* Kacamata bundar ramah */}
          <circle cx="112" cy="147" r="5.5" />
          <circle cx="128" cy="147" r="5.5" />
          <line x1="117.5" y1="147" x2="122.5" y2="147" />
          <circle cx="112" cy="147" r="1.2" fill={stroke} />
          <circle cx="128" cy="147" r="1.2" fill={stroke} />
          {/* Senyum dan kerah blus */}
          <path d="M114 159c3.5 3 8.5 3 12 0" />
          <path d="M91 186c4-11 15-15 29-15s25 4 29 15" fill="#F8F5EE" />
          <path d="M111 172l9 8 9-8" />
        </g>
      );

    case "pak-rt":
      return (
        <g
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Kopiah khas pos ronda */}
          <path d="M98 134l4-18h36l4 18Z" fill="#2A1D14" />
          {/* Wajah */}
          <path d="M100 135c0 20 8 33 20 33s20-13 20-33" fill="#FFFFFF" />
          {/* Mata dan alis tegas */}
          <path d="M108 142h7M125 142h7" />
          <circle cx="111.5" cy="147" r="1.4" fill={stroke} />
          <circle cx="128.5" cy="147" r="1.4" fill={stroke} />
          {/* Kumis rapi dan senyum */}
          <path d="M110 156c4-3 8-3 10-1 2-2 6-2 10 1" />
          <path d="M115 161c3 2 7 2 10 0" />
          {/* Kerah kemeja */}
          <path d="M90 186c5-12 16-16 30-16s25 4 30 16" fill="#F8F5EE" />
          <path d="M109 170l11 10 11-10" />
        </g>
      );

    case "cak-dul":
      return (
        <g
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Topi bengkel santai */}
          <path d="M98 134c2-13 10-20 22-20s20 7 22 20" fill="#F8F5EE" />
          <path d="M94 134h55" />
          <path d="M138 134c7 0 11 1.5 13 3.5" />
          {/* Wajah */}
          <path d="M101 135c0 19 8 32 19 32s19-13 19-32" fill="#FFFFFF" />
          {/* Mata ceria */}
          <circle cx="112" cy="146" r="1.4" fill={stroke} />
          <circle cx="128" cy="146" r="1.4" fill={stroke} />
          {/* Senyum lebar dan jenggot tipis */}
          <path d="M111 156c5 5 13 5 18 0" />
          <path d="M116 164h8" />
          {/* Kaos santai */}
          <path d="M90 186c5-12 16-16 30-16s25 4 30 16" fill="#F8F5EE" />
          <path d="M110 170c4 5 16 5 20 0" />
        </g>
      );

    case "mpok-siti":
      return (
        <g
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Siluet kerudung rapi */}
          <path
            d="M92 185c1-27 3-54 11-64 5-6 11-8 17-8s12 2 17 8c8 10 10 37 11 64"
            fill="#F8F5EE"
          />
          {/* Bingkai wajah */}
          <path
            d="M102 140c0-11 8-18 18-18s18 7 18 18c0 15-7 27-18 27s-18-12-18-27Z"
            fill="#FFFFFF"
          />
          {/* Mata lembut dan senyum */}
          <path d="M109 144c2-2 4-2 6 0M125 144c2-2 4-2 6 0" />
          <path d="M114 156c3.5 3.2 8.5 3.2 12 0" />
          {/* Lipatan kerudung bahu */}
          <path d="M104 168c7 6 25 6 32 0" />
        </g>
      );

    case "koh-aming":
      return (
        <g
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Kepala dan rambut samping */}
          <path
            d="M100 140c0-15 8-24 20-24s20 9 20 24c0 17-8 29-20 29s-20-12-20-29Z"
            fill="#FFFFFF"
          />
          <path d="M98 138c-2-5 0-11 4-13M142 138c2-5 0-11-4-13" />
          {/* Kacamata kotak klasik */}
          <rect x="105" y="140" width="12" height="9" rx="1.5" />
          <rect x="123" y="140" width="12" height="9" rx="1.5" />
          <line x1="117" y1="144" x2="123" y2="144" />
          <circle cx="111" cy="144.5" r="1.2" fill={stroke} />
          <circle cx="129" cy="144.5" r="1.2" fill={stroke} />
          {/* Senyum hangat */}
          <path d="M113 158c4 3 10 3 14 0" />
          {/* Kerah shanghai berkancing */}
          <path d="M91 186c4-11 15-15 29-15s25 4 29 15" fill="#F8F5EE" />
          <line x1="120" y1="171" x2="120" y2="185" />
          <line x1="116" y1="177" x2="124" y2="177" />
        </g>
      );

    case "mas-joko":
    default:
      return (
        <g
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Rambut sedikit bergelombang */}
          <path
            d="M99 138c-1-15 8-24 21-24 12 0 21 8 21 24"
            fill="#F8F5EE"
          />
          <path d="M100 132c7-6 14-5 21-2 6 2 12 1 19-4" />
          {/* Wajah */}
          <path d="M101 136c0 19 8 32 19 32s19-13 19-32" fill="#FFFFFF" />
          {/* Kacamata tipis bulat arsitek */}
          <circle cx="112" cy="146" r="5.2" />
          <circle cx="128" cy="146" r="5.2" />
          <line x1="117.2" y1="146" x2="122.8" y2="146" />
          <circle cx="112" cy="146" r="1.1" fill={stroke} />
          <circle cx="128" cy="146" r="1.1" fill={stroke} />
          {/* Senyum tipis */}
          <path d="M114 158c4 2.5 8 2.5 12 0" />
          {/* Kerah tinggi kasual */}
          <path d="M90 186c5-11 16-15 30-15s25 4 30 15" fill="#F8F5EE" />
          <rect x="111" y="167" width="18" height="7" rx="1" fill="#F8F5EE" />
        </g>
      );
  }
}

export function BeanBagSvg({ product, className = "" }: BeanBagSvgProps) {
  return (
    <svg
      viewBox="0 0 240 310"
      width="240"
      height="310"
      role="img"
      aria-label={`Kemasan 250 gram ${product.name}`}
      className={`mx-auto block h-auto w-full max-w-[232px] select-none ${className}`}
    >
      {/* Bayangan dasar tipis di bawah kantong */}
      <ellipse cx="120" cy="296" rx="72" ry="7" fill="#1D1B16" fillOpacity="0.12" />

      {/* Bagian lipatan atas kantong kopi */}
      <path
        d="M52 24 L188 24 L196 54 L44 54 Z"
        fill="#EDE8DC"
        stroke="#1D1B16"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line
        x1="48"
        y1="38"
        x2="192"
        y2="38"
        stroke="#1D1B16"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />

      {/* Badan utama kantong kertas kraft terang */}
      <path
        d="M44 54 L196 54 L202 276 C202 283 196 288 189 288 L51 288 C44 288 38 283 38 276 Z"
        fill="#F7F4EC"
        stroke="#1D1B16"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Lipatan samping kiri dan kanan untuk dimensi kantong */}
      <line
        x1="52"
        y1="56"
        x2="48"
        y2="286"
        stroke="#1D1B16"
        strokeOpacity="0.12"
        strokeWidth="1.2"
      />
      <line
        x1="188"
        y1="56"
        x2="192"
        y2="286"
        stroke="#1D1B16"
        strokeOpacity="0.12"
        strokeWidth="1.2"
      />

      {/* Kartu label utama di tengah kantong */}
      <rect
        x="58"
        y="70"
        width="124"
        height="196"
        rx="2"
        fill="#FFFFFF"
        stroke="#1D1B16"
        strokeWidth="1.6"
      />

      {/* Pita warna penanda varian di atas label */}
      <rect
        x="58"
        y="70"
        width="124"
        height="24"
        fill={product.bagAccentColor}
      />
      <line
        x1="58"
        y1="94"
        x2="182"
        y2="94"
        stroke="#1D1B16"
        strokeWidth="1.4"
      />

      {/* Nama kedai pada pita atas */}
      <text
        x="120"
        y="85.5"
        textAnchor="middle"
        fill={product.bagAccentColor === "#E9C23A" ? "#1D1B16" : "#FFFFFF"}
        fontFamily="var(--font-hanken-grotesk), system-ui, sans-serif"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="2"
      >
        KOPI MAS BIMO
      </text>

      {/* Bingkai potret lengkung untuk tokoh tetangga */}
      <rect
        x="76"
        y="102"
        width="88"
        height="86"
        rx="2"
        fill="#F1F0EC"
        stroke="#1D1B16"
        strokeWidth="1.2"
      />

      <CharacterPortrait variant={product.characterVariant} />

      {/* Nama produk dan detail singkat di bagian bawah label */}
      <text
        x="120"
        y="211"
        textAnchor="middle"
        fill="#1D1B16"
        fontFamily="var(--font-young-serif), Georgia, serif"
        fontSize="13.5"
      >
        {product.name}
      </text>

      <line
        x1="78"
        y1="221"
        x2="162"
        y2="221"
        stroke="#1D1B16"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      <text
        x="120"
        y="236"
        textAnchor="middle"
        fill="#5E5A50"
        fontFamily="var(--font-hanken-grotesk), system-ui, sans-serif"
        fontSize="8.5"
        fontWeight="500"
        letterSpacing="1.1"
      >
        SANGRAI {product.roastLevel.toUpperCase()}
      </text>

      <text
        x="120"
        y="254"
        textAnchor="middle"
        fill="#1D1B16"
        fontFamily="var(--font-hanken-grotesk), system-ui, sans-serif"
        fontSize="9"
        fontWeight="600"
        letterSpacing="1.6"
      >
        {product.weightLabel.toUpperCase()}
      </text>
    </svg>
  );
}