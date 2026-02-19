
import { prisma } from "../../lib/prisma";
import { mxn } from "../../lib/money";
import { notFound } from "next/navigation";

type Props = { params: { id: string } };

export default async function ProductDetailPage({ params }: Props) {
  // Buscar producto por su ID
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) return notFound();

  const img =
    product.imageUrl ||
    `https://via.placeholder.com/1200?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="grid gap-6 md:grid-cols-2 p-6">
      <div className="aspect-square overflow-hidden rounded-xl border">
        <img src={img} alt={product.name} className="h-full w-full object-cover" />
      </div>

      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-lg">{mxn(product.price)}</p>
        {product.description && (
          <p className="text-sm text-gray-600">{product.description}</p>
        )}
        <div className="text-sm text-gray-500">
          <div>Categoría: <b>{product.category}</b></div>
          <div>Condición: <b>{product.condition === "USED" ? "Usado" : "Nuevo"}</b></div>
        </div>

        <div className="flex gap-3 pt-3">
          <button
            className="rounded-lg border px-4 py-2 hover:bg-gray-50"
            onClick={() => alert("Pronto: agregar al carrito")}
          >
            Agregar al carrito
          </button>

          <button
            className="rounded-lg bg-black px-4 py-2 text-white"
            onClick={() => alert("Pronto: comprar ahora")}
          >
            Comprar ahora
          </button>
        </div>
      </div>
    </div>
  );
}
