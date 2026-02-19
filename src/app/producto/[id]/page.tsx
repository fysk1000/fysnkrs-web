import { prisma } from "@/app/lib/prisma";
import BuyActions from "@/app/components/BuyActions";

type Props = {
  params: { id: string };
};

export default async function ProductPage({ params }: Props) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  // Si no existe, no truena: muestra mensaje
  if (!product) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-2">Producto no encontrado</h1>
        <p className="opacity-70">Este producto ya no existe o el link es incorrecto.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

      <p className="text-lg mb-4">${product.price.toFixed(2)}</p>

      {product.description && (
        <p className="opacity-80 mb-4">{product.description}</p>
      )}

      <div className="text-sm opacity-70 mb-6">
        <span className="mr-3">Categoría: {product.category}</span>
        <span>Condición: {product.condition}</span>
      </div>

      {/* BOTÓN PARA AGREGAR */}
      <BuyActions
        product={{
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl ?? null,
        }}
      />
    </div>
  );
}

