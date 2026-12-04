"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SearchBar from "./SearchBar";

gsap.registerPlugin(ScrollTrigger);

/**
 * Сцена першого екрана зі згенерованих кадрів (public/img/gen).
 * focus — центр вікна будиночка у % кадру: туди «в'їжджає» камера під час прокрутки.
 */
const SCENE = {
  outside: "/img/gen/hero-out.jpg",
  outsideAlt: "Темний дерев'яний будиночок на березі лісового озера на світанку, у вікні горить тепле світло",
  inside: "/img/gen/hero-in.jpg",
  insideAlt: "Вигляд із ліжка крізь панорамне вікно на озеро в ранковому тумані",
  fog: "/img/gen/fog-tile.webp",
  focus: { x: 50, y: 54.4 },
};

const TITLE = "Плесо".split("");

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(".h-bar", { scaleY: 0 });
        gsap.set([".h-char", ".h-late"], { clearProps: "all", opacity: 1 });
        return;
      }

      // 1. Титр: чорний екран розкривається в широкий кадр, потім на весь екран
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .set(".h-char", { yPercent: 115 })
        .set(".h-late", { opacity: 0, y: 28 })
        .fromTo(".h-push", { scale: 1.14 }, { scale: 1, duration: 3.6, ease: "power2.out" }, 0)
        .to(".h-bar", { scaleY: 0.26, duration: 1.3, ease: "power4.inOut" }, 0.15)
        .to(".h-char", { yPercent: 0, duration: 1.1, stagger: 0.07 }, 0.7)
        .to(".h-bar", { scaleY: 0, duration: 1.1, ease: "power3.inOut" }, 1.9)
        .to(".h-late", { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 2.2);

      // 2. Світло у вікні ледь тремтить, як від каміна
      gsap.to(".h-glow", { opacity: 0.6, scale: 1.08, duration: 1.3, ease: "sine.inOut", repeat: -1, yoyo: true });

      // 3. Прокрутка: камера в'їжджає у вікно й опиняється всередині
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "+=200%", scrub: 0.7, pin: true, anticipatePin: 1 },
      });
      tl.to(".h-front", { opacity: 0, yPercent: -6, duration: 0.2, ease: "none" }, 0)
        .to(".h-scene", { scale: 9, duration: 0.64, ease: "power3.in" }, 0)
        .to(".h-shade", { opacity: 0, duration: 0.3, ease: "none" }, 0.05)
        .to(".h-fog", { opacity: 0, duration: 0.3, ease: "none" }, 0.2)
        .fromTo(".h-inside", { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }, 0.48)
        .fromTo(".h-word > *", { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.16, stagger: 0.05, ease: "power2.out" }, 0.74)
        .to({}, { duration: 0.08 });

      // 4. Легкий паралакс за курсором: туман рухається сильніше за кадр
      if (window.matchMedia("(pointer: fine)").matches) {
        const layers = [
          { sel: ".h-par", k: 1 },
          { sel: ".h-fog", k: 2.4 },
        ].map(({ sel, k }) => ({ k, x: gsap.quickTo(sel, "x", { duration: 1.2, ease: "power3" }), y: gsap.quickTo(sel, "y", { duration: 1.2, ease: "power3" }) }));
        const move = (e: PointerEvent) => {
          const dx = e.clientX / window.innerWidth - 0.5;
          const dy = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(dx * -18 * l.k);
            l.y(dy * -10 * l.k);
          });
        };
        el.addEventListener("pointermove", move);
        return () => el.removeEventListener("pointermove", move);
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    // Обгортка потрібна, бо ScrollTrigger при pin загортає секцію у свій блок;
    // React прибирає цей div, а не секцію, тож перехід між сторінками не ламається.
    <div>
    <section ref={root} data-dark-top className="grain relative h-[100svh] min-h-[38rem] overflow-hidden bg-deep text-paper">
      <div className="h-scene absolute inset-0 will-change-transform" style={{ transformOrigin: `${SCENE.focus.x}% ${SCENE.focus.y}%` }}>
        <div className="h-push absolute inset-0" style={{ transformOrigin: `${SCENE.focus.x}% ${SCENE.focus.y}%` }}>
          <div className="h-par absolute -inset-[3%]">
            <Image src={SCENE.outside} alt={SCENE.outsideAlt} fill priority quality={90} sizes="(max-aspect-ratio: 16/9) 190svh, 106vw" className="object-cover" style={{ objectPosition: `${SCENE.focus.x}% ${SCENE.focus.y}%` }} />
            {/* тепле світло у вікні */}
            <div className="h-glow absolute h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,176,84,.5),rgba(255,176,84,0))] opacity-30 mix-blend-screen max-md:w-[70%]" style={{ left: `${SCENE.focus.x}%`, top: `${SCENE.focus.y}%` }} />
          </div>
          {/* два шари туману над водою пливуть із різною швидкістю */}
          <div className="h-fog pointer-events-none absolute inset-x-0 top-[50%] h-[30%] overflow-hidden opacity-70">
            <div className="absolute inset-y-0 left-0 w-[200%] [animation:fog-drift_70s_linear_infinite]" style={{ backgroundImage: `url(${SCENE.fog})`, backgroundSize: "50% 100%", backgroundRepeat: "repeat-x" }} />
          </div>
          <div className="h-fog pointer-events-none absolute inset-x-0 top-[56%] h-[36%] overflow-hidden opacity-45">
            <div className="absolute inset-y-0 left-0 w-[300%] [animation:fog-drift_120s_linear_infinite_reverse]" style={{ backgroundImage: `url(${SCENE.fog})`, backgroundSize: "50% 100%", backgroundRepeat: "repeat-x" }} />
          </div>
        </div>
      </div>
      <div className="h-shade absolute inset-0 bg-[linear-gradient(180deg,rgba(14,37,43,.6)_0%,rgba(14,37,43,.12)_26%,rgba(14,37,43,0)_50%,rgba(14,37,43,.35)_72%,rgba(14,37,43,.88)_100%)]" />

      <div className="h-inside absolute inset-0 opacity-0">
        <Image src={SCENE.inside} alt={SCENE.insideAlt} fill quality={90} sizes="(max-aspect-ratio: 16/9) 180svh, 100vw" className="object-cover object-[58%_50%]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(14,37,43,.94)_0%,rgba(14,37,43,.6)_50%,rgba(14,37,43,.1)_100%)] md:bg-[linear-gradient(90deg,rgba(14,37,43,.82)_0%,rgba(14,37,43,.45)_40%,rgba(14,37,43,0)_70%)]" />
        <div className="h-word wrap absolute inset-0 flex flex-col justify-end pb-[7svh] md:justify-center md:pb-0">
          <h2 className="display h2 max-w-[9ch]">Ви вже всередині</h2>
          <p className="mt-6 max-w-[30rem] text-lg md:text-xl">Чотири будиночки стоять на березі лісового озера на Волині. Між ними сосни, до води від сорока до дев&apos;яноста метрів. Моторних човнів на озері немає.</p>
          <ul className="mt-7 grid max-w-[30rem] gap-2 text-[1.02rem] text-paper/85">
            <li className="border-t border-paper/25 pt-2">Будиночки на двох, чотирьох і вісьмох гостей</li>
            <li className="border-t border-paper/25 pt-2">Дванадцять гектарів власного лісу з пірсом і сауною</li>
            <li className="border-t border-paper/25 pt-2">Генератор: світло й тепло є завжди</li>
          </ul>
        </div>
      </div>

      <div className="h-front absolute inset-0 flex flex-col">
        {/* Титр стоїть у небі над будиночком, щоб не закривати вікно */}
        <div className="px-5 pt-[calc(4.5rem+3svh)] text-center">
          <h1 className="display flex justify-center overflow-hidden pb-[0.04em] text-[clamp(6.5rem,30vw,33svh)] leading-[0.8] tracking-[0.06em] md:tracking-[0.16em]" aria-label="Плесо">
            {TITLE.map((c, i) => (
              <span key={i} className="h-char inline-block" aria-hidden="true">
                {c}
              </span>
            ))}
          </h1>
        </div>
        <div className="flex-1" />
        <p className="h-late mx-auto mb-6 max-w-[30rem] px-5 text-center text-lg text-paper/90 md:mb-8 md:text-[1.3rem] md:leading-snug">Будиночки над лісовим озером. Вода починається за терасою.</p>
        <div className="h-late wrap pb-6 md:pb-9">
          <SearchBar />
        </div>
      </div>

      <div className="h-bar pointer-events-none absolute inset-x-0 top-0 z-10 h-1/2 origin-top bg-[#04090b]" />
      <div className="h-bar pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 origin-bottom bg-[#04090b]" />
    </section>
    </div>
  );
}
