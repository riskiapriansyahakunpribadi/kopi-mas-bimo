/*
 * JUDUL: src/components/home/HeroVideo.tsx merender video hero lebar penuh dengan tombol jeda dan putar di tengah bawah yang otomatis jatuh ke foto besar bila video belum ada atau gerak dikurangi.
 * BOLEH DIUBAH: Durasi jeda pemudaran tombol kontrol (HIDE_CONTROL_DELAY_MS) atau rasio tinggi bidang video.
 * JANGAN DIHAPUS: Properti hasHeroVideo, penghormatan prefers-reduced-motion, kontrol fokus keyboard pada tombol jeda, dan atribut priority pada foto utama (berpengaruh ke src/app/page.tsx).
 * BERPENGARUH KE: Bagian pembuka pertama di halaman beranda desktop dan ponsel.
 */

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { heroVideoData } from "@/data/home";
import { getImageAsset } from "@/data/images";
import { PauseIcon, PlayIcon } from "@/components/ui/Icons";
import { SafeImage } from "@/components/ui/SafeImage";

interface HeroVideoProps {
  hasHeroVideo: boolean;
}

const HIDE_CONTROL_DELAY_MS = 2200;

export function HeroVideo({ hasHeroVideo }: HeroVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isControlVisible, setIsControlVisible] = useState(true);
  const [isControlFocused, setIsControlFocused] = useState(false);

  const shouldRenderVideo =
    hasHeroVideo && !videoFailed && !prefersReducedMotion;

  const scheduleHideControl = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }

    hideTimerRef.current = window.setTimeout(() => {
      setIsControlVisible(false);
    }, HIDE_CONTROL_DELAY_MS);
  }, []);

  // Tampilkan tombol kontrol saat kursor bergerak atau layar disentuh, lalu pudarkan bila diam
  const handleUserActivity = useCallback(() => {
    setIsControlVisible(true);
    if (isPlaying && !isControlFocused) {
      scheduleHideControl();
    }
  }, [isPlaying, isControlFocused, scheduleHideControl]);

  // Hentikan video segera bila pengguna mengaktifkan prefers-reduced-motion di tengah sesi
  useEffect(() => {
    if (prefersReducedMotion && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!shouldRenderVideo) {
      return;
    }

    if (!isPlaying || isControlFocused) {
      setIsControlVisible(true);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      return;
    }

    scheduleHideControl();

    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [shouldRenderVideo, isPlaying, isControlFocused, scheduleHideControl]);

  const handleTogglePlayback = () => {
    const videoEl = videoRef.current;
    if (!videoEl) {
      return;
    }

    if (videoEl.paused) {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  const posterAsset = getImageAsset(heroVideoData.posterImageId);

  return (
    <section
      aria-label={heroVideoData.captionLabel}
      onPointerMove={shouldRenderVideo ? handleUserActivity : undefined}
      onTouchStart={shouldRenderVideo ? handleUserActivity : undefined}
      onMouseEnter={shouldRenderVideo ? handleUserActivity : undefined}
      className="relative w-full overflow-hidden border-b border-line bg-espresso"
    >
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] sm:max-h-[590px]">
        {shouldRenderVideo ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={posterAsset.src}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover"
            >
              <source src={heroVideoData.videoSrc} type="video/mp4" />
            </video>

            {/* Lapisan gelap tipis di bawah menjaga keterbacaan tombol jeda di atas video terang */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/45 to-transparent"
            />

            <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 sm:bottom-7">
              <button
                type="button"
                onClick={handleTogglePlayback}
                onFocus={() => setIsControlFocused(true)}
                onBlur={() => setIsControlFocused(false)}
                aria-pressed={!isPlaying}
                aria-label={
                  isPlaying
                    ? "Jeda video suasana kedai"
                    : "Putar video suasana kedai"
                }
                className={`inline-flex min-h-[46px] items-center gap-2.5 rounded-sharp border border-paper/40 bg-espresso/85 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-paper backdrop-blur-sm transition-opacity duration-[300ms] ease-bimo hover:bg-espresso ${
                  isControlVisible || !isPlaying || isControlFocused
                    ? "opacity-100"
                    : "opacity-20"
                }`}
              >
                {isPlaying ? (
                  <>
                    <PauseIcon className="h-4 w-4 text-mustard" />
                    <span>Jeda</span>
                  </>
                ) : (
                  <>
                    <PlayIcon className="h-4 w-4 text-mustard" />
                    <span>Putar</span>
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <SafeImage
            imageId={heroVideoData.posterImageId}
            fill
            priority
            sizes="(max-width: 1140px) 100vw, 1140px"
          />
        )}
      </div>
    </section>
  );
}