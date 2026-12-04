"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DOW, MONTHS, addDays, iso, parse } from "@/lib/stay";

type Props = {
  todayIso: string;
  from: string | null;
  to: string | null;
  onChange: (from: string | null, to: string | null) => void;
  /** чи зайнята ніч, що починається цього дня */
  busy?: (d: Date) => boolean;
  months?: 1 | 2;
};

export default function RangeCalendar({ todayIso, from, to, onChange, busy, months = 1 }: Props) {
  const base = parse(from ?? todayIso);
  const [view, setView] = useState({ y: base.getFullYear(), m: base.getMonth() });
  const t = parse(todayIso);
  const canPrev = view.y > t.getFullYear() || view.m > t.getMonth();

  // Якщо заїзд обрано, виїзд можливий не пізніше ранку після першої зайнятої ночі
  let limit: string | null = null;
  if (from && !to && busy) {
    for (let i = 0, d = parse(from); i < 60; i++, d = addDays(d, 1)) {
      if (busy(d)) {
        limit = iso(d);
        break;
      }
    }
  }

  const pick = (s: string, isBusyNight: boolean) => {
    if (!from || to) {
      if (!isBusyNight) onChange(s, null);
      return;
    }
    if (s <= from) {
      if (!isBusyNight) onChange(s, null);
      return;
    }
    if (limit && s > limit) return;
    onChange(from, s);
  };

  const shift = (n: number) => {
    const d = new Date(view.y, view.m + n, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };

  const renderMonth = (offset: number) => {
    const first = new Date(view.y, view.m + offset, 1);
    const lead = (first.getDay() + 6) % 7;
    const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(first.getFullYear(), first.getMonth(), i + 1))];
    return (
      <div key={offset} className="w-full">
        <p className="mb-3 text-center font-semibold">
          {MONTHS[first.getMonth()]} {first.getFullYear()}
        </p>
        <div className="grid grid-cols-7 text-center text-xs text-reed">
          {DOW.map((d) => (
            <span key={d} className="py-1">
              {d}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((d, i) => {
            if (!d) return <span key={i} />;
            const s = iso(d);
            const past = s < todayIso;
            const b = busy ? busy(d) : false;
            const selecting = !!from && !to;
            const asCheckout = selecting && s > from! && (!limit || s <= limit);
            const disabled = past || (selecting ? s > from! && !asCheckout : b) || (selecting && s < from! && b);
            const isFrom = s === from;
            const isTo = s === to;
            const inRange = !!from && !!to && s > from && s < to;
            return (
              <button
                key={s}
                type="button"
                disabled={disabled}
                onClick={() => pick(s, b)}
                aria-label={`${d.getDate()} ${MONTHS[d.getMonth()]}${b ? ", зайнято" : ""}`}
                aria-pressed={isFrom || isTo}
                className={[
                  "relative grid aspect-square place-items-center text-[0.95rem] tabular-nums transition-colors",
                  inRange ? "bg-amber/30" : "",
                  isFrom && to ? "rounded-l-full bg-amber/30" : "",
                  isTo ? "rounded-r-full bg-amber/30" : "",
                  disabled ? "cursor-not-allowed text-reed/45" : "cursor-pointer",
                  b && !asCheckout ? "line-through decoration-reed/50" : "",
                ].join(" ")}
              >
                <span
                  className={[
                    "grid h-[84%] w-[84%] place-items-center rounded-full",
                    isFrom || isTo ? "bg-deep font-semibold text-paper" : "",
                    !disabled && !isFrom && !isTo ? "hover:bg-deep/10" : "",
                    s === todayIso && !isFrom && !isTo ? "ring-1 ring-deep/30" : "",
                  ].join(" ")}
                >
                  {d.getDate()}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="relative">
        <button type="button" onClick={() => shift(-1)} disabled={!canPrev} aria-label="Попередній місяць" className="absolute left-0 top-[-0.4rem] z-10 grid h-9 w-9 place-items-center rounded-full hover:bg-deep/10 disabled:opacity-30">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => shift(1)} aria-label="Наступний місяць" className="absolute right-0 top-[-0.4rem] z-10 grid h-9 w-9 place-items-center rounded-full hover:bg-deep/10">
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className={months === 2 ? "grid gap-8 md:grid-cols-2" : ""}>
          {renderMonth(0)}
          {months === 2 && <div className="hidden md:block">{renderMonth(1)}</div>}
        </div>
      </div>
      <p className="mt-3 min-h-[1.5rem] text-sm text-reed" aria-live="polite">
        {!from && "Оберіть день заїзду"}
        {from && !to && (limit ? `Тепер день виїзду. Найпізніше ${parse(limit).getDate()} ${MONTHS[parse(limit).getMonth()].toLowerCase()}: далі будиночок зайнятий` : "Тепер оберіть день виїзду")}
      </p>
    </div>
  );
}
