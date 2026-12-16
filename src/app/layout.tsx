/*
 * JUDUL: src/app/layout.tsx sebagai layout akar Next.js yang memuat huruf Young Serif dan Hanken Grotesk, latar dinding bata di kiri dan kanan, kolom putih tengah, CartProvider, Header, PageTransition, Footer, dan CartDrawer.
 * BOLEH DIUBAH: Metadata deskripsi atau judul default halaman.
 * JANGAN DIHAPUS: Variabel huruf youngSerif.variable dan hankenGrotesk.variable, kelas bimo-brick-backdrop, CartProvider, Header, landmark main, PageTransition, Footer, dan CartDrawer (berpengaruh ke seluruh halaman di src/app).
 * BERPENGARUH KE: Kerangka visual bata merah, navigasi, transisi halaman, keranjang belanja, dan tipografi di seluruh rute aplikasi.
 */

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Hanken_Grotesk, Young_Serif } from "next/font/google";
import { siteConfig } from "@/config/site";
import { CartProvider } from "@/components/layout/CartProvider";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import "./globals.css";

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  variable: "--font-young-serif",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E9C23A",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="id"
      className={`${youngSerif.variable} ${hankenGrotesk.variable}`}
    >
      <body className="bimo-brick-backdrop min-h-screen font-sans text-charcoal antialiased">
        <a href="#konten-utama" className="bimo-skip-link">
          Langsung ke konten utama
        </a>

        <CartProvider>
          {/* Kolom konten putih terpusat selebar maksimal 1140px di desktop, penuh layar di ponsel */}
          <div className="mx-auto flex min-h-screen w-full max-w-sheet flex-col bg-paper lg:shadow-[0_0_40px_rgba(29,27,22,0.18)]">
            <Header />
            <main id="konten-utama" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}