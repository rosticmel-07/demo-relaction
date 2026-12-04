"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOUSES, PLACES } from "@/lib/data";
import { money } from "@/lib/stay";

/** Мальована мапа території. Координати точок у data.ts задані у % від цього зображення. */
const MAP = { src: "/img/gen/map.jpg", w: 1376, h: 768, alt: "Мальована мапа: чотири будиночки, пірс, сауна, чан і вогнище на березі лісового озера" };
const RATIO = MAP.w / MAP.h;

type Spot = { id: string; name: string; text: string; photo?: string; pin: [number, number]; href?: string; price?: number; isHouse?: boolean };

const SPOTS: Spot[] = [
  ...HOUSES.map((h) => ({ id: h.slug, name: h.name, text: h.lead, photo: h.photos[0].src, pin: h.pin, href: `/houses/${h.slug}`, price: h.price, isHouse: true })),
  ...PLACES,
];

export default function Territory() {
  const [active, setActive] = useState<string>("sosna");
  const spot = SPOTS.find((s) => s.id === active)!;

  return (
    <section id="territory" className="grain relative overflow-hidden bg-deep py-20 text-paper md:py-32">
      <div className="wrap relative z-[1]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="display h2">Територія</h2>
          <p className="max-w-[26rem] text-lg text-haze">Усе стоїть уздовж одного берега. Від найдальшого будиночка до пірса чотири хвилини пішки.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_22rem] lg:gap-8">
          <div className="min-w-0">
          {/* На телефоні мапа ширша за рамку й їде до обраної точки; на великому екрані вміщується цілком */}
          <div className="relative aspect-[5/6] overflow-hidden rounded-[1.25rem] bg-deep2 [container-type:size] sm:aspect-[1376/768]">
            <div
              className="absolute inset-y-0 transition-[left] duration-[1.2s] ease-[var(--ease-out-soft)]"
              style={{ aspectRatio: `${MAP.w} / ${MAP.h}`, left: `clamp(100cqw - ${RATIO * 100}cqh, 50cqw - ${(spot.pin[0] * RATIO).toFixed(2)}cqh, 0px)` }}
            >
              <div className="absolute inset-0">
                <Image src={MAP.src} alt={MAP.alt} fill quality={90} sizes="(min-width:1024px) 62vw, (min-width:640px) 100vw, 180vw" className="object-cover" />
                {SPOTS.map((s) => {
                  const on = s.id === active;
                  return (
                    <button key={s.id} type="button" onClick={() => setActive(s.id)} aria-pressed={on} aria-label={s.name} className={`group absolute -translate-x-1/2 -translate-y-1/2 p-3 ${on ? "z-[2]" : ""}`} style={{ left: `${s.pin[0]}%`, top: `${s.pin[1]}%` }}>
                      <span className="relative grid h-4 w-4 place-items-center">
                        <span className={`absolute inset-0 rounded-full ${on ? "bg-amber" : "bg-paper"} [animation:pin-ring_2.4s_ease-out_infinite]`} />
                        <span className={`relative h-4 w-4 rounded-full border-2 border-deep transition-transform ${on ? "scale-125 bg-amber" : "bg-paper group-hover:scale-110"}`} />
                      </span>
                      <span className={`pointer-events-none absolute top-full ${s.pin[0] > 85 ? "right-1" : s.pin[0] < 15 ? "left-1" : "left-1/2 -translate-x-1/2"} whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.8rem] font-semibold transition-opacity ${on ? "bg-amber text-deep opacity-100" : `bg-deep/85 text-paper group-hover:opacity-100 ${s.isHouse ? "opacity-100" : "opacity-0"}`}`}>{s.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {SPOTS.map((s) => (
            <button key={s.id} type="button" onClick={() => setActive(s.id)} className={`rounded-full border px-4 py-2 text-[0.95rem] transition-colors ${s.id === active ? "border-amber bg-amber font-semibold text-deep" : "border-paper/25 hover:border-paper/60"}`}>
              {s.name}
            </button>
          ))}
        </div>
          </div>

          <div className="flex flex-col rounded-[1.25rem] bg-deep2 p-5 md:p-6" aria-live="polite">
            {spot.photo && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <Image key={spot.photo} src={spot.photo} alt="" fill sizes="22rem" className="object-cover [animation:sheet-in_.5s_var(--ease-out-soft)]" />
              </div>
            )}
            <h3 className="display mt-5 text-6xl">{spot.name}</h3>
            <p className="mt-3 text-haze">{spot.text}</p>
            {spot.href ? (
              <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                <p>
                  <span className="text-haze">від </span>
                  <span className="font-semibold">{money(spot.price!)} грн</span>
                </p>
                <Link href={spot.href} className="btn btn-amber !min-h-[2.75rem] !px-5">
                  Переглянути
                </Link>
              </div>
            ) : null}
          </div>
        </div>

      </div>
    </section>
  );
}
