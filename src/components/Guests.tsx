"use client";

import { Minus, Plus } from "lucide-react";

export default function Guests({ value, max, onChange, light = false }: { value: number; max: number; onChange: (n: number) => void; light?: boolean }) {
  const btn = `grid h-9 w-9 place-items-center rounded-full border transition-colors disabled:opacity-30 ${light ? "border-paper/40 hover:bg-paper/15" : "border-deep/25 hover:bg-deep/10"}`;
  return (
    <span className="inline-flex items-center gap-3">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Менше гостей">
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-5 text-center text-lg font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Більше гостей">
        <Plus className="h-4 w-4" />
      </button>
    </span>
  );
}
