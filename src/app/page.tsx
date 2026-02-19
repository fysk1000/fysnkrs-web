// src/app/page.tsx
import { prisma } from "./lib/prisma";
import ProductCard from "./components/ProductCard";

export default async function Home() {
  // Lee productos desde Neon (Postgres) usando Prisma
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <h1 className="text-xl font-semibold mb-4">Novedades</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}

