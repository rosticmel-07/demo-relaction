import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";
import { CONTACT, HOUSES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-deep text-paper">
      <div className="relative">
        <Image src="/img/mist.jpg" alt="" fill sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,37,43,.9)_0%,rgba(14,37,43,.25)_50%,rgba(14,37,43,1)_100%)]" />
        <div className="wrap relative z-[1] py-24 text-center md:py-40">
          <p className="display text-[clamp(4rem,13vw,12rem)]">Озеро чекає</p>
          <p className="mx-auto mt-5 max-w-[28rem] text-lg text-paper/85">На найближчі вихідні ще є вільні будиночки. Бронювання займає хвилину.</p>
          <Link href="/#houses" className="btn btn-amber mt-8">
            Обрати будиночок
          </Link>
        </div>
      </div>

      <div className="wrap relative z-[1] grid gap-10 border-t border-paper/15 py-12 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-[16rem] text-haze">Будиночки над лісовим озером на Волині.</p>
        </div>
        <div>
          <p className="font-semibold">Будиночки</p>
          <ul className="mt-3 grid gap-1.5 text-haze">
            {HOUSES.map((h) => (
              <li key={h.slug}>
                <Link href={`/houses/${h.slug}`} className="hover:text-paper">
                  {h.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Зв&apos;язок</p>
          <ul className="mt-3 grid gap-1.5 text-haze">
            <li>
              <a href={`tel:${CONTACT.tel}`} className="hover:text-paper">
                {CONTACT.phone}
              </a>
            </li>
            <li>Щодня з 9:00 до 21:00</li>
            <li>{CONTACT.place}</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Гостям</p>
          <ul className="mt-3 grid gap-1.5 text-haze">
            <li>Заїзд з 14:00, виїзд до 12:00</li>
            <li>Передоплата 30%</li>
            <li>Тиша після 22:00</li>
          </ul>
        </div>
      </div>
      <div className="wrap relative z-[1] flex flex-wrap justify-between gap-3 border-t border-paper/15 py-6 text-sm text-haze">
        <p>Демонстраційний сайт. Комплекс, ціни й відгуки вигадані, фото з Unsplash.</p>
        <p>Дизайн і розробка: Bridge Agency</p>
      </div>
    </footer>
  );
}
