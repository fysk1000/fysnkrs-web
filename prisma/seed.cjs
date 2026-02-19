// prisma/seed.cjs
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new PrismaClient();

async function main() {
  // Usuario admin demo (email + password hasheado)
  const passwordHash = await bcrypt.hash("Fysnkrs#2025", 10);
  await prisma.user.upsert({
    where: { email: "admin@fysnkrs.com" },
    update: { role: "ADMIN" },
    create: {
      email: "admin@fysnkrs.com",
      password: passwordHash, // el campo en tu schema se llama 'password'
      name: "Admin FYSNKRS",
      role: "ADMIN", // si tienes un campo de rol, asignamos 'ADMIN'
    },
  });

  // Productos demo (con categoría y condición)
  const products = [
    { name: "Nike Dunk Low Panda", description: "Icono blanco/negro", price: 2999, imageUrl: "/demo/dunk.jpg", category: "SNKRS", condition: "NEW" },
    { name: "Jordan 1 Mid Banned (Usado)", description: "Condición buena", price: 1899, imageUrl: "/demo/j1.jpg", category: "SNKRS", condition: "USED" },
    { name: "Gorra NY 59Fifty", description: "Clásica fitted", price: 899, imageUrl: "/demo/cap.jpg", category: "CAPS", condition: "NEW" },
    { name: "Playera Essentials", description: "Minimalista", price: 1199, imageUrl: "/demo/tee.jpg", category: "APPAREL", condition: "NEW" },
    { name: "Jordan 4 Military Black (Usado)", description: "Muy buscados", price: 5499, imageUrl: "/demo/j4.jpg", category: "SNKRS", condition: "USED" },
    { name: "Hoodie Minimal Negro", description: "Corte relaxed", price: 1399, imageUrl: "/demo/hoodie.jpg", category: "APPAREL", condition: "NEW" },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { name: p.name }, // usamos name porque lo hicimos @unique
      update: {
        description: p.description,
        price: p.price,
        imageUrl: p.imageUrl,
        category: p.category,
        condition: p.condition,
      },
      create: {
        name: p.name,
        description: p.description,
        price: p.price,
        imageUrl: p.imageUrl,
        category: p.category,
        condition: p.condition,
      },
    });
  }
} // <-- esta llave faltaba

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
