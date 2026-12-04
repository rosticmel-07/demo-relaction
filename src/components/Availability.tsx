"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HOUSES } from "@/lib/data";
import { DOW, MONTHS, addDays, guestsWord, isBusy, iso, parse } from "@/lib/stay";
import { useStay } from "./StayProvider";

const SPAN = 14;

export default function Availability() {
  const { todayIso, set } = useStay();
  const [page, setPage] = useState(0);
  const router = useRouter();

  const start = todayIso ? addDays(parse(todayIso), page * SPAN) : null;
  const days = start ? Array.from({ length: SPAN }, (_, i) => addDays(start, i)) : [];
  const last = days[SPAN - 1];
  const title = start ? (start.getMonth() === last.getMonth() ? `${MONTHS[start.getMonth()]} ${start.getFullYear()}` : `${MONTHS[start.getMonth()]} – ${MONTHS[last.getMonth()]}`) : "";

  const book = (slug: string, d: Date) => {
    set({ from: iso(d), to: null });
    router.push(`/houses/${slug}#booking`);
  };

  return (
    <section id="dates" className="bg-mist py-20 md:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="display h2">Вільні дати</h2>
          <p className="max-w-[26rem] text-lg text-reed">Календар спільний для сайту, Instagram і телефону. Натисніть на вільний день, щоб почати бронювання з нього.</p>
        </div>

        <div className="mt-10 rounded-[1.25rem] bg-paper p-4 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xl font-semibold">{title}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setPage((p) => p - 1)} disabled={page === 0} className="grid h-11 w-11 place-items-center rounded-full border border-deep/20 hover:bg-deep/5 disabled:opacity-30" aria-label="Попередні два тижні">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => setPage((p) => p + 1)} disabled={page >= 8} className="grid h-11 w-11 place-items-center rounded-full border border-deep/20 hover:bg-deep/5 disabled:opacity-30" aria-label="Наступні два тижні">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:gap-2">
            <div className="hidden grid-cols-[11rem_repeat(14,1fr)] gap-1 md:grid" aria-hidden="true">
              <span />
              {days.map((d) => (
                <span key={iso(d)} className={`text-center text-xs ${d.getDay() === 0 || d.getDay() === 6 ? "font-semibold text-deep" : "text-reed"}`}>
                  {DOW[(d.getDay() + 6) % 7]}
                </span>
              ))}
            </div>
            {HOUSES.map((h) => (
              <div key={h.slug} className="grid gap-2 md:grid-cols-[11rem_1fr] md:items-center md:gap-1">
                <p className="leading-tight">
                  <span className="font-semibold">{h.name}</span>
                  <span className="ml-2 text-sm text-reed md:ml-0 md:block">
                    до {h.guests} {guestsWord(h.guests)}
                  </span>
                </p>
                <div className="grid grid-cols-7 gap-1 md:grid-cols-[repeat(14,1fr)]">
                  {days.length === 0
                    ? Array.from({ length: SPAN }, (_, i) => <span key={i} className="h-11 rounded-lg bg-mist" />)
                    : days.map((d) => {
                        const b = isBusy(h.slug, d);
                        return b ? (
                          <span key={iso(d)} className="grid h-11 place-items-center rounded-lg bg-[repeating-linear-gradient(135deg,rgba(14,37,43,.07)_0_6px,rgba(14,37,43,.14)_6px_12px)] text-sm text-reed/60 line-through tabular-nums" aria-label={`${d.getDate()}, зайнято`}>
                            {d.getDate()}
                          </span>
                        ) : (
                          <button key={iso(d)} type="button" onClick={() => book(h.slug, d)} className="grid h-11 place-items-center rounded-lg bg-mist text-sm font-semibold tabular-nums transition-colors hover:bg-amber" aria-label={`${h.name}, ${d.getDate()} ${MONTHS[d.getMonth()]}: вільно, забронювати`}>
                            {d.getDate()}
                          </button>
                        );
                      })}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-reed">
            <span className="inline-flex items-center gap-2">
              <span className="h-4 w-4 rounded bg-mist ring-1 ring-deep/15" /> вільно
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-4 w-4 rounded bg-[repeating-linear-gradient(135deg,rgba(14,37,43,.07)_0_4px,rgba(14,37,43,.2)_4px_8px)]" /> зайнято
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
