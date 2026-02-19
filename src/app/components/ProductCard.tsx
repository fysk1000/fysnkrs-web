import { Product } from "@prisma/client";
import { mxn } from "../lib/money";
import Link from "next/link";
import BuyActions from "./BuyActions";

export default function ProductCard({ product }: { product: Product }) {
  const img =
    product.imageUrl ||
    `https://via.placeholder.com/800?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="group block">
      {/* Link SOLO para abrir el detalle */}
      <Link href={`/producto/${product.id}`} className="block">
        <div className="aspect-square overflow-hidden rounded-lg border">
          <img
            src={img}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-sm">
          <h3 className="truncate">{product.name}</h3>
          <span className="font-medium">{mxn(product.price)}</span>
        </div>
      </Link>

      {/* Botón fuera del Link para que sí funcione */}
      <div className="mt-2">
        <BuyActions
          product={{
            id: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl ?? null,
          }}
        />
      </div>
    </div>
  );
}

