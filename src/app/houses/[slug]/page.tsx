import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Bath, BedDouble, Car, CookingPot, Fish, Flame, FlameKindling, Heater, PawPrint, Sailboat, Snowflake, Sofa, Utensils, UtensilsCrossed, Waves, Wifi, Baby, type LucideIcon } from "lucide-react";
import { HOUSES, houseBySlug } from "@/lib/data";
import { guestsWord, money } from "@/lib/stay";
import Gallery from "@/components/house/Gallery";
import BookingWidget from "@/components/house/BookingWidget";
import MobileBar from "@/components/house/MobileBar";
import Cutaway from "@/components/house/Cutaway";

const ICONS: Record<string, LucideIcon> = {
  flame: Flame,
  kitchen: CookingPot,
  wifi: Wifi,
  terrace: Sofa,
  grill: Utensils,
  car: Car,
  paw: PawPrint,
  heat: Heater,
  tub: Bath,
  fire: FlameKindling,
  baby: Baby,
  boat: Sailboat,
  waves: Waves,
  fish: Fish,
  ac: Snowflake,
  table: UtensilsCrossed,
  bath: Bath,
};

export function generateStaticParams() {
  return HOUSES.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const h = houseBySlug((await params).slug);
  return h ? { title: `${h.name}. ${h.kind}`, description: h.lead } : {};
}

export default async function HousePage({ params }: { params: Promise<{ slug: string }> }) {
  const house = houseBySlug((await params).slug);
  if (!house) notFound();
  const others = HOUSES.filter((h) => h.slug !== house.slug);

  return (
    <>
      <section data-dark-top className="grain relative flex h-[82svh] min-h-[34rem] items-end overflow-hidden bg-deep text-paper">
        <Image src={house.photos[0].src} alt={house.photos[0].alt} fill priority sizes="100vw" className="object-cover [animation:breathe_26s_ease-in-out_infinite_alternate]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,37,43,.6)_0%,rgba(14,37,43,.05)_35%,rgba(14,37,43,.9)_100%)]" />
        <div className="wrap relative z-[1] pb-10 md:pb-14">
          <Link href="/#houses" className="inline-flex items-center gap-2 text-[0.95rem] font-semibold opacity-90 hover:opacity-100">
            <ArrowLeft className="h-4 w-4" />
            Усі будиночки
          </Link>
          <h1 className="display mt-3 text-[clamp(6rem,24vw,20rem)] leading-[0.8]">{house.name}</h1>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <p className="max-w-[34rem] text-xl md:text-2xl">{house.kind}</p>
            <ul className="flex flex-wrap gap-2 text-[0.95rem] font-semibold">
              {[`до ${house.guests} ${guestsWord(house.guests)}`, `${house.bedrooms} ${house.bedrooms === 1 ? "спальня" : "спальні"}`, `${house.area} м²`, house.toWater].map((t) => (
                <li key={t} className="rounded-full border border-paper/40 px-3.5 py-1.5 backdrop-blur-sm">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mist py-12 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_27rem] lg:gap-14">
          <div className="min-w-0">
            <p className="text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-[1.3]">{house.lead}</p>
            <div className="mt-6 grid max-w-[40rem] gap-4 text-reed">
              {house.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-10">
              <Gallery photos={house.photos} />
            </div>

            {house.cut && (
              <>
                <h2 className="display mt-16 text-6xl md:text-7xl">Планування</h2>
                <Cutaway cut={house.cut} />
              </>
            )}

            <h2 className="display mt-16 text-6xl md:text-7xl">Що є в будиночку</h2>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {house.features.map((f) => {
                const Icon = ICONS[f.icon] ?? Flame;
                return (
                  <li key={f.text} className="flex items-center gap-4 border-t border-deep/15 py-4">
                    <Icon className="h-6 w-6 shrink-0 text-reed" strokeWidth={1.6} />
                    <span className="text-lg">{f.text}</span>
                  </li>
                );
              })}
              <li className="flex items-center gap-4 border-t border-deep/15 py-4 sm:col-span-2">
                <BedDouble className="h-6 w-6 shrink-0 text-reed" strokeWidth={1.6} />
                <span className="text-lg">Спальні місця: {house.beds}</span>
              </li>
            </ul>

            <h2 className="display mt-16 text-6xl md:text-7xl">Правила</h2>
            <dl className="mt-6 grid max-w-[40rem]">
              {[
                ["Заїзд", "з 14:00, ключі на рецепції"],
                ["Виїзд", "до 12:00"],
                ["Тварини", house.pets ? "можна, без доплати" : "у цей будиночок не селимо через відкриту воду"],
                ["Тиша", "після 22:00, музика лише в будиночку"],
                ["Скасування", "безкоштовно за 10 днів до заїзду"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-t border-deep/15 py-3.5">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-reed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside id="booking" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <BookingWidget house={house} />
          </aside>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="wrap">
          <h2 className="display h2">Інші будиночки</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((h) => (
              <Link key={h.slug} href={`/houses/${h.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                  <Image src={h.photos[0].src} alt={h.photos[0].alt} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
                </div>
                <h3 className="display mt-4 text-6xl">{h.name}</h3>
                <p className="mt-1 text-reed">
                  до {h.guests} {guestsWord(h.guests)}, від {money(h.price)} грн за ніч
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MobileBar price={house.price} />
    </>
  );
}
