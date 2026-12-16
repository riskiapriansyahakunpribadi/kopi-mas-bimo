/*
 * JUDUL: src/app/toko/[slug]/page.tsx merender halaman detail dinamis untuk masing-masing dari enam produk biji kopi berdasarkan parameter slug URL.
 * BOLEH DIUBAH: Templat judul metadata SEO halaman produk.
 * JANGAN DIHAPUS: Ekspor generateStaticParams, generateMetadata, dan pemanggilan notFound() bila slug tidak ditemukan (berpengaruh ke build statis Next.js dan seluruh kartu produk di /toko).
 * BERPENGARUH KE: Rute dinamis /toko/[slug] untuk keenam kemasan biji kopi.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, productsData } from "@/data/products";
import { ProductDetailClient } from "@/components/pages/ProductDetailClient";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return productsData.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produk Tidak Ditemukan",
    };
  }

  return {
    title: `${product.name} (${product.weightLabel})`,
    description: product.shortDescription,
  };
}

export default async function DetailProdukPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = productsData.filter(
    (item) => item.slug !== product.slug
  );

  return (
    <ProductDetailClient product={product} otherProducts={otherProducts} />
  );
}