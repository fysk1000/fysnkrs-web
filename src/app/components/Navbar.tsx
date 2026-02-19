// src/components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          FYSNKRS
        </Link>
        <ul className="flex items-center gap-6 text-sm">
          <li><Link href="/snkrs">Snkrs</Link></li>
          <li><Link href="/gorras">Gorras</Link></li>
          <li><Link href="/ropa">Ropa</Link></li>
          <li>
            <Link
              href="/usados"
              className="rounded-full border px-3 py-1 hover:bg-gray-50"
            >
              Usados
            </Link>
          </li>
          <li><Link href="/cuenta">Cuenta</Link></li>
          <li><Link href="/carrito">Carrito</Link></li>
        </ul>
      </nav>
    </header>
  );
}
