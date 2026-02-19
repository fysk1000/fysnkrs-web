"use client";

import Link from "next/link";
import { useCart } from "@/app/components/CartProvider";

export default function CarritoPage() {
  const { items, remove, setQty, clear, subtotal, totalQty } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-2">Carrito</h1>
        <p className="opacity-70 mb-3">Tu carrito está vacío.</p>
        <Link className="underline" href="/snkrs">
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Carrito</h1>

      <div className="space-y-3">
        {items.map((it) => (
          <div
            key={it.id}
            className="border rounded-lg p-4 flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="font-semibold truncate">{it.name}</p>
              <p className="text-sm opacity-70">${it.price.toFixed(2)}</p>
              <p className="text-xs opacity-60">Cantidad: {it.qty}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                className="border px-2 rounded"
                onClick={() => setQty(it.id, it.qty - 1)}
              >
                -
              </button>

              <span className="w-8 text-center">{it.qty}</span>

              <button
                className="border px-2 rounded"
                onClick={() => setQty(it.id, it.qty + 1)}
              >
                +
              </button>
            </div>

            <button className="underline" onClick={() => remove(it.id)}>
              Quitar
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t pt-4 flex items-center justify-between">
        <div>
          <p className="text-sm opacity-70">Artículos: {totalQty}</p>
          <p className="font-semibold">Subtotal: ${subtotal.toFixed(2)}</p>
        </div>

        <div className="flex gap-2">
          <button className="border px-3 py-2 rounded" onClick={clear}>
            Vaciar
          </button>
          <button className="border px-3 py-2 rounded">
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
