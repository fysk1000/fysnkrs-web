"use client";

type Props = {
  productId: string;
  name: string;
  price: number;
  imageUrl?: string | null;
};

export default function BuyActions({ productId, name, price, imageUrl }: Props) {
  // Por ahora solo mostramos alerts. Luego lo conectamos al carrito real.
  const handleAddToCart = () => {
    alert(`Pronto: agregar al carrito -> ${name}`);
  };

  const handleBuyNow = () => {
    alert(`Pronto: comprar ahora -> ${name} (${price})`);
  };

  return (
    <div className="flex gap-3 pt-3">
      <button
        className="rounded-lg border px-4 py-2 hover:bg-gray-50"
        onClick={handleAddToCart}
      >
        Agregar al carrito
      </button>

      <button
        className="rounded-lg bg-black px-4 py-2 text-white"
        onClick={handleBuyNow}
      >
        Comprar ahora
      </button>
    </div>
  );
}

