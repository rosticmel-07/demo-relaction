"use client";

import { useEffect, useState } from "react";
import { money } from "@/lib/stay";

export default function MobileBar({ price }: { price: number }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById("booking");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && window.scrollY > 300), { threshold: 0.05 });
    io.observe(target);
    const on = () => {
      const r = target.getBoundingClientRect();
      setShow(window.scrollY > 300 && (r.top > window.innerHeight || r.bottom < 0));
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", on);
    };
  }, []);

  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-deep/10 bg-paper/95 px-5 py-3 backdrop-blur transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <div className="flex items-center justify-between gap-4">
        <p className="leading-tight">
          <span className="text-sm text-reed">від </span>
          <span className="font-display text-3xl font-bold">{money(price)} грн</span>
          <span className="text-sm text-reed"> за ніч</span>
        </p>
        <a href="#booking" className="btn btn-amber !min-h-[2.9rem]">
          Обрати дати
        </a>
      </div>
    </div>
  );
}
