"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EXPERIENCES } from "@/lib/data";

export default function Experiences() {
  const [ref, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });

  return (
    <section id="rest" className="bg-paper py-20 md:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="display h2 max-w-[9ch]">Чим зайнятися</h2>
          <div className="flex items-center gap-6">
            <p className="max-w-[22rem] text-lg text-reed">Сауну й чан додаєте до бронювання. Решта просто є, брати можна будь-коли.</p>
            <div className="hidden shrink-0 gap-2 md:flex">
              <button type="button" onClick={() => api?.scrollPrev()} className="grid h-12 w-12 place-items-center rounded-full border border-deep/25 transition-colors hover:bg-deep hover:text-paper" aria-label="Назад">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => api?.scrollNext()} className="grid h-12 w-12 place-items-center rounded-full border border-deep/25 transition-colors hover:bg-deep hover:text-paper" aria-label="Далі">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap mt-10 md:mt-14">
        <div className="embla" ref={ref}>
          <div className="embla__track -ml-4 md:-ml-6">
            {EXPERIENCES.map((e) => (
              <article key={e.title} className="min-w-0 flex-[0_0_84%] pl-4 sm:flex-[0_0_52%] md:pl-6 lg:flex-[0_0_36%]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                  <Image src={e.photo} alt={e.alt} fill sizes="(min-width:1024px) 34vw, (min-width:640px) 50vw, 84vw" className="object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,37,43,0)_40%,rgba(14,37,43,.88)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-paper md:p-6">
                    <p className="inline-block rounded-full bg-amber px-3 py-1 text-sm font-semibold text-deep">{e.price}</p>
                    <h3 className="display mt-3 text-5xl md:text-6xl">{e.title}</h3>
                    <p className="mt-2 text-[0.98rem] text-paper/85">{e.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
