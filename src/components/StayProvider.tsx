"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { iso, today } from "@/lib/stay";

type Stay = { from: string | null; to: string | null; guests: number };
type Ctx = Stay & { set: (p: Partial<Stay>) => void; ready: boolean; todayIso: string | null };

const StayCtx = createContext<Ctx | null>(null);
const KEY = "pleso-stay";

export function StayProvider({ children }: { children: ReactNode }) {
  const [stay, setStay] = useState<Stay>({ from: null, to: null, guests: 2 });
  const [todayIso, setTodayIso] = useState<string | null>(null);

  useEffect(() => {
    const t = iso(today());
    let next: Stay | null = null;
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw) as Stay;
        if (!s.from || s.from >= t) next = s;
      }
    } catch {}
    // Дата «сьогодні» відома лише в браузері, тому виставляємо її після монтування
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTodayIso(t);
    if (next) setStay(next);
  }, []);

  const set = (p: Partial<Stay>) =>
    setStay((s) => {
      const n = { ...s, ...p };
      try {
        sessionStorage.setItem(KEY, JSON.stringify(n));
      } catch {}
      return n;
    });

  return <StayCtx.Provider value={{ ...stay, set, ready: todayIso !== null, todayIso }}>{children}</StayCtx.Provider>;
}

export function useStay() {
  const c = useContext(StayCtx);
  if (!c) throw new Error("useStay поза StayProvider");
  return c;
}
