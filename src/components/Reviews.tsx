"use client";

import { useState } from "react";
import { REVIEWS } from "@/lib/data";

export default function Reviews() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  return (
    <section className="bg-paper py-20 md:py-32">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <h2 className="display h2 md:col-span-4">Гості про нас</h2>
        <div className="md:col-span-8">
          <blockquote key={i} className="[animation:sheet-in_.5s_var(--ease-out-soft)]">
            <p className="text-[clamp(1.35rem,2.6vw,2.1rem)] font-medium leading-[1.3]">«{r.text}»</p>
            <footer className="mt-6 text-reed">
              <span className="font-semibold text-deep">{r.name}</span>, {r.from}. Будиночок {r.house}
            </footer>
          </blockquote>
          <div className="mt-8 flex flex-wrap gap-2">
            {REVIEWS.map((x, n) => (
              <button key={x.name} type="button" onClick={() => setI(n)} aria-pressed={n === i} className={`rounded-full border px-4 py-2 text-[0.95rem] transition-colors ${n === i ? "border-deep bg-deep text-paper" : "border-deep/25 hover:border-deep"}`}>
                {x.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
