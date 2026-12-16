/*
 * JUDUL: src/components/layout/CartProvider.tsx mengelola state keranjang belanja di sisi peramban dengan penyimpanan localStorage yang aman terhadap galat.
 * BOLEH DIUBAH: Nama kunci STORAGE_KEY bila struktur item keranjang diubah pada masa mendatang.
 * JANGAN DIHAPUS: Ekspor CartProvider dan hook useCart serta penanganan try/catch pada localStorage (berpengaruh ke layout.tsx, Header.tsx, CartDrawer.tsx, dan halaman Toko di Tahap 8).
 * BERPENGARUH KE: Fungsi tambah, ubah jumlah, hapus, total harga, dan sinkronisasi ikon keranjang di seluruh halaman.
 */

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, GrindOption, ProductItem } from "@/types/content";

const STORAGE_KEY = "kopi-mas-bimo-cart-v1";

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  isOpen: boolean;
  storageError: string | null;
  lastAddedAt: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: ProductItem, grind: GrindOption, quantity?: number) => void;
  updateQuantity: (productSlug: string, grind: GrindOption, delta: number) => void;
  removeItem: (productSlug: string, grind: GrindOption) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);
  const [lastAddedAt, setLastAddedAt] = useState(0);

  // Memuat isi keranjang tersimpan secara aman jika peramban mengizinkan localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
      setStorageError(null);
    } catch {
      setStorageError(
        "Penyimpanan peramban sedang dibatasi. Keranjang tetap berfungsi selama halaman ini belum ditutup."
      );
    } finally {
      setHasLoadedStorage(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedStorage) {
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      setStorageError(null);
    } catch {
      setStorageError(
        "Tidak dapat menyimpan keranjang ke penyimpanan peramban. Anda tetap bisa langsung memesan lewat WhatsApp."
      );
    }
  }, [items, hasLoadedStorage]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (product: ProductItem, grind: GrindOption, quantity = 1) => {
      const safeQty = Math.max(1, quantity);
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productSlug === product.slug && item.grind === grind
        );

        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + safeQty }
              : item
          );
        }

        return [
          ...prev,
          {
            productSlug: product.slug,
            productName: product.name,
            price: product.price,
            grind,
            quantity: safeQty,
          },
        ];
      });
      setLastAddedAt(Date.now());
    },
    []
  );

  const updateQuantity = useCallback(
    (productSlug: string, grind: GrindOption, delta: number) => {
      setItems((prev) =>
        prev
          .map((item) =>
            item.productSlug === productSlug && item.grind === grind
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeItem = useCallback((productSlug: string, grind: GrindOption) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.productSlug === productSlug && item.grind === grind)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotal,
      isOpen,
      storageError,
      lastAddedAt,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      totalCount,
      subtotal,
      isOpen,
      storageError,
      lastAddedAt,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus dipakai di dalam CartProvider.");
  }
  return context;
}