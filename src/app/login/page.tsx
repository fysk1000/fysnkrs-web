"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);
    const data = await res.json();

    if (!res.ok) {
      setErr(data?.error || "Error");
      return;
    }

    if (data.role === "ADMIN") router.push("/admin");
    else router.push("/cuenta");
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>

      <form onSubmit={onSubmit} className="space-y-3">
        <input name="email" type="email" className="border w-full p-2 rounded" placeholder="Correo" required />
        <input name="password" type="password" className="border w-full p-2 rounded" placeholder="Contraseña" required />

        <button disabled={loading} className="border px-4 py-2 rounded w-full">
          {loading ? "Entrando..." : "Entrar"}
        </button>

        {err && <p className="text-sm text-red-400">{err}</p>}
      </form>

      <p className="text-xs opacity-70 mt-3">
        Admin: admin@fysnkrs.com / Fysnkrs#2025
      </p>
    </div>
  );
}
