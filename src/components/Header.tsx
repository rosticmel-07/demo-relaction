"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { CONTACT } from "@/lib/data";

const NAV = [
  { href: "/#houses", label: "Будиночки" },
  { href: "/#territory", label: "Територія" },
  { href: "/#rest", label: "Відпочинок" },
  { href: "/#dates", label: "Вільні дати" },
  { href: "/#road", label: "Як доїхати" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  const path = usePathname();

  useEffect(() => {
    const on = () => {
      // Шапка прозора, поки під нею темна сцена (перший екран або фото будиночка)
      const dark = document.querySelector("[data-dark-top]");
      setSolid(dark ? dark.getBoundingClientRect().bottom < 80 : true);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300 ${solid ? "bg-paper/92 text-deep shadow-[0_1px_0_rgba(14,37,43,.1)] backdrop-blur" : "text-paper"}`}>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" aria-label="Плесо, на головну">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-7 whitespace-nowrap text-[0.95rem] font-medium xl:flex" aria-label="Головне меню">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="opacity-85 transition-opacity hover:opacity-100">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={`tel:${CONTACT.tel}`} className="hidden items-center gap-2 whitespace-nowrap text-[0.95rem] font-semibold md:inline-flex">
              <Phone className="h-4 w-4" />
              {CONTACT.phone}
            </a>
            <Link href="/#houses" className={`btn hidden !min-h-[2.75rem] !px-5 sm:inline-flex ${solid ? "btn-deep" : "btn-amber"}`}>
              Забронювати
            </Link>
            <button type="button" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-current/30 xl:hidden" aria-label="Відкрити меню">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-deep text-paper [animation:sheet-in_.3s_var(--ease-out-soft)]" data-lenis-prevent>
          <div className="wrap flex h-[4.5rem] items-center justify-between">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-paper/30" aria-label="Закрити меню">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="wrap flex flex-1 flex-col justify-center gap-1" aria-label="Меню">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="display py-1 text-[3.6rem]">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="wrap flex flex-col gap-3 pb-8">
            <a href={`tel:${CONTACT.tel}`} className="btn btn-line">
              <Phone className="h-4 w-4" />
              {CONTACT.phone}
            </a>
            <Link href="/#houses" onClick={() => setOpen(false)} className="btn btn-amber">
              Забронювати
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
