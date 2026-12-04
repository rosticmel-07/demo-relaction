"use client";

import { useState } from "react";
import { CalendarDays, Search } from "lucide-react";
import { useStay } from "./StayProvider";
import RangeCalendar from "./RangeCalendar";
import Sheet from "./Sheet";
import Guests from "./Guests";
import { rangeLabel } from "@/lib/stay";

export default function SearchBar() {
  const { from, to, guests, set, todayIso } = useStay();
  const [open, setOpen] = useState(false);

  const go = () => {
    if (!from || !to) {
      setOpen(true);
      return;
    }
    document.getElementById("houses")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="grid gap-1 rounded-[1.75rem] bg-paper/95 p-2 text-deep shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)] backdrop-blur md:grid-cols-[1.4fr_1fr_auto] md:items-center md:rounded-full md:pl-4">
        <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-3 rounded-full px-4 py-3 text-left transition-colors hover:bg-deep/5">
          <CalendarDays className="h-5 w-5 shrink-0 text-reed" />
          <span>
            <span className="block text-xs text-reed">Заїзд і виїзд</span>
            <span className="block font-semibold">{from && to ? rangeLabel(from, to) : "Оберіть дати"}</span>
          </span>
        </button>
        <div className="flex items-center justify-between gap-4 px-4 py-2 md:border-l md:border-deep/15 md:pl-6">
          <span>
            <span className="block text-xs text-reed">Гостей</span>
            <span className="block font-semibold">дорослі й діти</span>
          </span>
          <Guests value={guests} max={8} onChange={(n) => set({ guests: n })} />
        </div>
        <button type="button" onClick={go} className="btn btn-deep md:min-h-[3.75rem] md:px-8">
          <Search className="h-4 w-4" />
          Показати вільні
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Коли приїдете?">
        {todayIso && <RangeCalendar todayIso={todayIso} from={from} to={to} months={2} onChange={(f, t) => set({ from: f, to: t })} />}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <button type="button" className="text-sm underline underline-offset-4" onClick={() => set({ from: null, to: null })}>
            Скинути дати
          </button>
          <button
            type="button"
            className="btn btn-deep"
            disabled={!from || !to}
            onClick={() => {
              setOpen(false);
              setTimeout(() => document.getElementById("houses")?.scrollIntoView({ behavior: "smooth" }), 50);
            }}
          >
            {from && to ? `Показати вільні на ${rangeLabel(from, to)}` : "Показати вільні"}
          </button>
        </div>
      </Sheet>
    </>
  );
}
