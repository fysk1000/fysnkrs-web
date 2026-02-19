import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { CartProvider } from "./components/CartProvider";
import { ToastProvider } from "./components/ToastProvider"; // 👈 agregar esto

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FYSNKRS",
  description: "Reventa de snkrs, gorras y apparel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <CartProvider>
          <ToastProvider> {/* 👈 envolver aquí */}
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-6">
              {children}
            </main>
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}

