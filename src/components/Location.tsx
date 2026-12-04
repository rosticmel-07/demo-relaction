import Image from "next/image";
import { MapPin } from "lucide-react";
import { FAQ, ROUTES } from "@/lib/data";

export default function Location() {
  return (
    <>
      <section id="road" className="bg-mist py-20 md:py-32">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] md:aspect-[5/6]">
            <Image src="/img/pier.jpg" alt="Дерев'яний пірс над озером у ранковому тумані" fill sizes="(min-width:768px) 46vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="display h2">Як доїхати</h2>
            <p className="mt-5 max-w-[30rem] text-lg text-reed">Асфальт до самого шлагбаума, останні 800 метрів лісом. Узимку дорогу чистимо щоранку. Паркування біля кожного будиночка.</p>
            <table className="mt-8 w-full max-w-[30rem] text-left">
              <caption className="sr-only">Відстань і час у дорозі з міст</caption>
              <tbody>
                {ROUTES.map((r) => (
                  <tr key={r.city} className="border-t border-deep/15">
                    <th scope="row" className="py-3.5 text-xl font-semibold">
                      {r.city}
                    </th>
                    <td className="py-3.5 text-reed tabular-nums">{r.km} км</td>
                    <td className="py-3.5 text-right font-semibold tabular-nums">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a href="https://www.google.com/maps/search/?api=1&query=51.49,23.85" target="_blank" rel="noopener noreferrer" className="btn btn-deep mt-8">
              <MapPin className="h-4 w-4" />
              Відкрити в Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-32">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <h2 className="display h2 md:col-span-4">Питання</h2>
          <div className="md:col-span-8">
            {FAQ.map((f) => (
              <details key={f.q} className="group border-t border-deep/15 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="relative h-5 w-5 shrink-0" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-deep" />
                    <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-deep transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>
                <p className="max-w-[44rem] pb-6 text-reed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
