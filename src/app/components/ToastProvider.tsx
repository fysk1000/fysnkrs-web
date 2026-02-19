"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Toast = { message: string };
type ToastCtx = { show: (message: string) => void };

const Ctx = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);

  const show = (message: string) => {
    setToast({ message });
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <Ctx.Provider value={{ show }}>
      {children}

      {toast && (
        <div className="fixed bottom-4 right-4 border rounded-lg px-4 py-2 bg-black text-white">
          {toast.message}
        </div>
      )}
    </Ctx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider />");
  return ctx;
}
