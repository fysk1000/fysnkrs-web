"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
  qty: number;
};

type CartContext = {
  items: CartItem[];
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  totalQty: number;
  subtotal: number;
};

const CartCtx = createContext<CartContext | null>(null);
const STORAGE_KEY = "fysnkrs:cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // hidratar desde localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  // persistir en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const api: CartContext = useMemo(() => {
    const add: CartContext["add"] = (item, qty = 1) => {
      setItems((prev) => {
        const i = prev.findIndex((p) => p.id === item.id);
        if (i >= 0) {
          const clone = [...prev];
          clone[i] = { ...clone[i], qty: clone[i].qty + qty };
          return clone;
        }
        return [...prev, { ...item, qty }];
      });
    };

    const remove: CartContext["remove"] = (id) =>
      setItems((prev) => prev.filter((p) => p.id !== id));

    const setQty: CartContext["setQty"] = (id, qty) =>
      setItems((prev) =>
        prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, qty) } : p))
      );

    const clear: CartContext["clear"] = () => setItems([]);

    const subtotal = items.reduce((acc, it) => acc + it.price * it.qty, 0);
    const totalQty = items.reduce((acc, it) => acc + it.qty, 0);

    return { items, add, remove, setQty, clear, subtotal, totalQty };
  }, [items]);

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider />");
  return ctx;
}
