"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Gallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [ref, api] = useEmblaCarousel({ loop: true });
  const [index, setIndex] = useState(0);
  const onSelect = useCallback(() => api && setIndex(api.selectedScrollSnap()), [api]);

  useEffect(() => {
    if (!api) return;
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  return (
    <div>
      <div className="relative">
        <div className="embla rounded-[1.25rem]" ref={ref}>
          <div className="embla__track">
            {photos.map((p, i) => (
              <div key={p.src} className="relative aspect-[4/3] min-w-0 flex-[0_0_100%] md:aspect-[16/10]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" priority={i === 0} />
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <span className="rounded-full bg-deep/75 px-3 py-1.5 text-sm font-semibold text-paper tabular-nums backdrop-blur">
            {index + 1} / {photos.length}
          </span>
          <button type="button" onClick={() => api?.scrollPrev()} className="grid h-11 w-11 place-items-center rounded-full bg-paper text-deep transition-transform active:scale-95" aria-label="Попереднє фото">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => api?.scrollNext()} className="grid h-11 w-11 place-items-center rounded-full bg-paper text-deep transition-transform active:scale-95" aria-label="Наступне фото">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2 md:grid-cols-6">
        {photos.map((p, i) => (
          <button key={p.src} type="button" onClick={() => api?.scrollTo(i)} aria-label={`Фото ${i + 1}`} aria-pressed={i === index} className={`relative aspect-[4/3] overflow-hidden rounded-lg transition-opacity ${i === index ? "ring-2 ring-deep ring-offset-2 ring-offset-mist" : "opacity-60 hover:opacity-100"}`}>
            <Image src={p.src} alt="" fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
