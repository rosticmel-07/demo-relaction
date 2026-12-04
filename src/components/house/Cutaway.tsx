"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { House } from "@/lib/data";

/** Розріз будиночка: точки на кімнатах, камера наближається до обраної. */
export default function Cutaway({ cut }: { cut: NonNullable<House["cut"]> }) {
  const [i, setI] = useState(0);
  const room = cut.rooms[i];
  const tx = (50 - room.pin[0]) * 0.5;
  const ty = (50 - room.pin[1]) * 0.5;

  return (
    <div className="grain relative mt-6 overflow-hidden rounded-[1.25rem] bg-[#17353a] text-paper">
      <div className="relative aspect-[1200/896] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1.3s] ease-[var(--ease-out-soft)] [transform:scale(1.32)_translate(var(--tx),var(--ty))]" style={{ "--tx": `${tx}%`, "--ty": `${ty}%` } as CSSProperties}>
          <Image src={cut.src} alt={cut.alt} fill quality={90} sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
          {cut.rooms.map((r, n) => {
            const on = n === i;
            return (
              <button key={r.name} type="button" onClick={() => setI(n)} aria-pressed={on} aria-label={r.name} className={`group absolute -translate-x-1/2 -translate-y-1/2 p-3 ${on ? "z-[2]" : ""}`} style={{ left: `${r.pin[0]}%`, top: `${r.pin[1]}%` }}>
                <span className="relative grid h-3.5 w-3.5 place-items-center">
                  <span className={`absolute inset-0 rounded-full ${on ? "bg-amber" : "bg-paper"} [animation:pin-ring_2.4s_ease-out_infinite]`} />
                  <span className={`relative h-3.5 w-3.5 rounded-full border-2 border-deep transition-transform ${on ? "scale-125 bg-amber" : "bg-paper group-hover:scale-110"}`} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="relative z-[1] border-t border-paper/15 p-5 md:p-6">
        <div className="flex flex-wrap gap-2">
          {cut.rooms.map((r, n) => (
            <button key={r.name} type="button" onClick={() => setI(n)} className={`rounded-full border px-3.5 py-1.5 text-[0.92rem] transition-colors ${n === i ? "border-amber bg-amber font-semibold text-deep" : "border-paper/30 hover:border-paper/70"}`}>
              {r.name}
            </button>
          ))}
        </div>
        <p key={room.name} className="mt-4 min-h-[3.2rem] max-w-[36rem] text-paper/90 [animation:sheet-in_.4s_var(--ease-out-soft)]" aria-live="polite">
          {room.text}
        </p>
      </div>
    </div>
  );
}
