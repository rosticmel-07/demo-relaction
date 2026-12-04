"use client";

import Image from "next/image";
import Link from "next/link";
import { HOUSES } from "@/lib/data";
import { firstBusy, guestsWord, money, nightsWord, quote, rangeLabel, dayLabel } from "@/lib/stay";
import { useStay } from "./StayProvider";

export default function Houses() {
  const { from, to, guests, set } = useStay();
  const picked = !!from && !!to;

  const rows = HOUSES.map((h) => {
    const busyAt = picked ? firstBusy(h.slug, from!, to!) : null;
    const fits = guests <= h.guests;
    const q = picked ? quote(h, from!, to!, guests, []) : null;
    return { h, busyAt, fits, q, ok: fits && !busyAt };
  }).sort((a, b) => Number(b.ok) - Number(a.ok));

  const free = rows.filter((r) => r.ok).length;

  return (
    <section id="houses" className="bg-mist py-20 md:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="display h2">Будиночки</h2>
          <p className="max-w-[26rem] text-lg text-reed" aria-live="polite">
            {picked ? (
              <>
                На {rangeLabel(from, to)} для {guests} {guests === 1 ? "гостя" : "гостей"} {free === 0 ? "вільних немає. Спробуйте сусідні дати." : `${free === 1 ? "вільний" : "вільні"} ${free} з ${HOUSES.length}.`}{" "}
                <button type="button" onClick={() => set({ from: null, to: null })} className="underline underline-offset-4">
                  Скинути дати
                </button>
              </>
            ) : (
              "Чотири будиночки, кожен на іншу компанію. Оберіть дати вгорі, і ми покажемо ціну за весь відпочинок."
            )}
          </p>
        </div>

        <div className="mt-12 grid gap-16 md:mt-20 md:gap-28">
          {rows.map(({ h, busyAt, fits, q, ok }, i) => (
            <article key={h.slug} className={`grid items-center gap-6 md:grid-cols-12 md:gap-10 ${picked && !ok ? "opacity-60" : ""}`}>
              <Link href={`/houses/${h.slug}`} className={`group relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] md:col-span-7 md:aspect-[16/11] ${i % 2 ? "md:order-2" : ""}`} aria-label={`${h.name}: переглянути будиночок`}>
                <Image src={h.photos[0].src} alt={h.photos[0].alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
                <span className="absolute left-4 top-4 rounded-full bg-paper/92 px-3.5 py-1.5 text-sm font-semibold text-deep">{h.toWater}</span>
              </Link>
              <div className="md:col-span-5">
                <h3 className="display text-[clamp(4rem,9vw,7.5rem)]">{h.name}</h3>
                <p className="mt-3 text-xl font-semibold">{h.kind}</p>
                <p className="mt-2 max-w-[30rem] text-reed">{h.lead}</p>
                <p className="mt-5 text-[0.98rem]">
                  до {h.guests} {guestsWord(h.guests)}, {h.bedrooms} {h.bedrooms === 1 ? "спальня" : "спальні"}, {h.area} м²
                </p>

                <div className="mt-6 border-t border-deep/15 pt-5">
                  {picked && q ? (
                    !fits ? (
                      <p className="font-semibold">Вміщує до {h.guests} гостей, вас {guests}</p>
                    ) : busyAt ? (
                      <p className="font-semibold">Зайнятий з {dayLabel(busyAt)}</p>
                    ) : (
                      <p>
                        <span className="font-display text-5xl font-bold leading-none">{money(q.total)} грн</span>
                        <span className="ml-2 text-reed">
                          за {q.nights} {nightsWord(q.nights)}
                        </span>
                      </p>
                    )
                  ) : (
                    <p>
                      <span className="text-reed">від </span>
                      <span className="font-display text-5xl font-bold leading-none">{money(h.price)} грн</span>
                      <span className="ml-2 text-reed">за ніч</span>
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link href={`/houses/${h.slug}#booking`} className="btn btn-deep">
                      {picked && ok ? "Забронювати" : "Обрати дати"}
                    </Link>
                    <Link href={`/houses/${h.slug}`} className="btn btn-line">
                      Про будиночок
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
