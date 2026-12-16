/*
 * JUDUL: src/components/ui/SafeImage.tsx membungkus next/image memakai registri src/data/images.ts dengan panel cadangan bersih bila gambar belum tersedia atau gagal dimuat.
 * BOLEH DIUBAH: Gaya panel cadangan jika diperlukan tampilan berbeda saat gambar luring.
 * JANGAN DIHAPUS: Ekspor SafeImage karena dipakai di seluruh komponen yang merender foto Unsplash (berpengaruh ke HeroVideo.tsx, WelcomeSection.tsx, KitchenFeed.tsx, Lightbox.tsx, Lokasi, dan Kenalan).
 * BERPENGARUH KE: Seluruh pemuatan foto, teks alt aksesibilitas, dan rasio gambar di situs.
 */

"use client";

import { useState } from "react";
import Image from "next/image";
import { getImageAsset } from "@/data/images";

interface SafeImageProps {
  imageId: string;
  altOverride?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  wrapperClassName?: string;
}

export function SafeImage({
  imageId,
  altOverride,
  fill = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  wrapperClassName = "",
}: SafeImageProps) {
  const asset = getImageAsset(imageId);
  const [hasError, setHasError] = useState(false);

  const altText = altOverride || asset.alt;

  if (!asset.src || hasError) {
    return (
      <div
        role="img"
        aria-label={altText}
        className={`flex flex-col items-center justify-center gap-2 bg-mist px-4 text-center text-stone ${
          fill ? "absolute inset-0 h-full w-full" : "aspect-[4/3] w-full"
        } ${wrapperClassName}`}
      >
        <span className="font-serif text-sm text-charcoal">Kopi Mas Bimo</span>
        <span className="max-w-xs font-sans text-xs text-stone">
          {asset.name}
        </span>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={asset.src}
        alt={altText}
        fill
        priority={priority}
        sizes={sizes}
        onError={() => setHasError(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <Image
      src={asset.src}
      alt={altText}
      width={asset.width}
      height={asset.height}
      priority={priority}
      sizes={sizes}
      onError={() => setHasError(true)}
      className={`h-auto w-full object-cover ${className}`}
    />
  );
}