"use client";

import { useCart } from "@/app/components/CartProvider";
import { useToast } from "@/app/components/ToastProvider";

type Props = {
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl?: string | null;
  };
};

export default function BuyActions({ product }: Props) {
  const { add } = useCart();
  const { show } = useToast();

  return (
    <button
      className="border px-4 py-2 rounded"
      onClick={() => {
        add(
          {
            id: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl ?? null,
          },
          1
        );
        show("Agregado al carrito ✅");
      }}
    >
      Agregar al carrito
    </button>
  );
}
