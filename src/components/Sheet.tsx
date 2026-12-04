"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/** Модальне вікно: знизу на телефоні, по центру на великому екрані. */
export default function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label={title} data-lenis-prevent>
      <button type="button" aria-label="Закрити" className="absolute inset-0 cursor-default bg-deep/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[92svh] w-full overflow-y-auto rounded-t-3xl bg-paper p-5 text-deep shadow-2xl [animation:sheet-in_.35s_var(--ease-out-soft)] md:w-auto md:min-w-[26rem] md:rounded-3xl md:p-7">
        <div className="mb-4 flex items-center justify-between gap-6">
          <p className="text-lg font-semibold">{title}</p>
          <button type="button" onClick={onClose} aria-label="Закрити" className="grid h-10 w-10 place-items-center rounded-full bg-mist transition-colors hover:bg-haze/60">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
