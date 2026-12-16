/*
 * JUDUL: src/components/layout/PageTransition.tsx memberikan transisi fade pendek antar halaman saat pengguna berpindah rute tanpa menahan tampilan awal dari server.
 * BOLEH DIUBAH: Durasi fade pada properti transition bila disesuaikan di Tahap 10.
 * JANGAN DIHAPUS: Pengecekan useReducedMotion(), hasMountedRef, dan key={pathname} (berpengaruh ke src/app/layout.tsx).
 * BERPENGARUH KE: Kehalusan perpindahan halaman di seluruh rute aplikasi.
 */

"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { BIMO_DURATION, BIMO_EASE } from "@/lib/motion";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const hasMountedRef = useRef(false);

  // Menjaga muat pertama dari server langsung tampil penuh dan hanya memutar fade saat perpindahan rute di klien
  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={hasMountedRef.current ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: BIMO_DURATION.fast, ease: BIMO_EASE }}
    >
      {children}
    </motion.div>
  );
}