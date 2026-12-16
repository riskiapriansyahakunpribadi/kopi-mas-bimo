/*
 * JUDUL: src/components/ui/Reveal.tsx memberikan animasi kemunculan vertikal 20 piksel satu kali saat elemen memasuki layar memakai satu elemen DOM tetap agar konten tidak pernah terjebak transparan.
 * BOLEH DIUBAH: Jarak geser yOffset atau durasi saat pemolesan di Tahap 10.
 * JANGAN DIHAPUS: Ekspor Reveal dan pengecekan prefers-reduced-motion (berpengaruh ke seluruh halaman Tahap 5 hingga Tahap 9).
 * BERPENGARUH KE: Keterbacaan langsung dan animasi gulir halus pada judul, foto, dan kartu konten.
 */

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BIMO_DURATION, BIMO_EASE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  yOffset = 20,
  className = "",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibility, setVisibility] = useState<"initial" | "hidden" | "shown">(
    "initial"
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibility("shown");
      return;
    }

    const element = containerRef.current;
    if (!element) {
      return;
    }

    const checkInView = () => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight - 24;
    };

    if (checkInView()) {
      setVisibility("shown");
      return;
    }

    setVisibility("hidden");

    const revealNow = () => {
      setVisibility("shown");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || checkInView()) {
            revealNow();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(element);

    // Pengaman tambahan saat pengguna menggulir cepat melewati elemen
    const handleScrollCheck = () => {
      if (checkInView()) {
        revealNow();
        observer.disconnect();
        window.removeEventListener("scroll", handleScrollCheck);
      }
    };

    window.addEventListener("scroll", handleScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollCheck);
    };
  }, [prefersReducedMotion]);

  const isHidden = visibility === "hidden" && !prefersReducedMotion;

  return (
    <motion.div
      ref={containerRef}
      initial={false}
      animate={{
        opacity: isHidden ? 0 : 1,
        y: isHidden ? yOffset : 0,
      }}
      transition={{
        duration: visibility === "hidden" ? 0 : BIMO_DURATION.base,
        delay: visibility === "shown" ? delay : 0,
        ease: BIMO_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}