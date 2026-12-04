"use client";

import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import type { House } from "@/lib/data";
import { EXTRAS, firstBusy, isBusy, money, nightsWord, quote, rangeLabel } from "@/lib/stay";
import { useStay } from "../StayProvider";
import RangeCalendar from "../RangeCalendar";
import Guests from "../Guests";

type Sent = { dates: string; guests: number; total: number; prepay: number; extras: string; name: string; phone: string };

export default function BookingWidget({ house }: { house: House }) {
  const { from, to, guests: g, set, todayIso } = useStay();
  const guests = Math.min(g, house.guests);
  const [extras, setExtras] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [sent, setSent] = useState<Sent | null>(null);

  const conflict = from && to ? firstBusy(house.slug, from, to) : null;
  const q = from && to && !conflict ? quote(house, from, to, guests, extras) : null;
  const options = EXTRAS.filter((e) => !(e.id === "tub" && house.ownTub));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!q || !from || !to) return;
    setState("sending");
    const payload = {
      house: house.name,
      dates: rangeLabel(from, to),
      guests,
      extras: q.lines.map((l) => l.name).join(", "),
      total: money(q.total),
      prepay: money(q.prepay),
      name,
      phone,
      note,
    };
    try {
      const r = await fetch("/api/booking", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      if (!r.ok) throw new Error();
      setSent({ dates: payload.dates, guests, total: q.total, prepay: q.prepay, extras: payload.extras, name, phone });
      set({ from: null, to: null });
      setState("idle");
    } catch {
      setState("error");
    }
  };

  if (sent) {
    return (
      <div className="rounded-[1.25rem] bg-paper p-6 md:p-7" aria-live="polite">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-amber">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="display mt-5 text-6xl">Заявку надіслано</h3>
        <p className="mt-3 text-reed">
          {sent.name}, ми тримаємо будиночок {house.name} за вами на {sent.dates}. Адміністратор зателефонує на {sent.phone} впродовж години й надішле реквізити для передоплати {money(sent.prepay)} грн.
        </p>
        <div className="mt-6 rounded-2xl bg-deep p-4 text-[0.95rem] text-paper">
          <p className="mb-2 text-sm text-haze">Це повідомлення щойно отримав адміністратор у Telegram</p>
          <p className="font-semibold">Нова заявка: {house.name}</p>
          <p>
            {sent.dates}, гостей: {sent.guests}
          </p>
          {sent.extras && <p>Додатково: {sent.extras}</p>}
          <p>
            Сума: {money(sent.total)} грн, передоплата {money(sent.prepay)} грн
          </p>
          <p>
            {sent.name}, {sent.phone}
          </p>
        </div>
        <button type="button" className="btn btn-line mt-6 w-full" onClick={() => setSent(null)}>
          Забронювати ще дати
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[1.25rem] bg-paper p-5 md:p-7">
      <p className="flex items-baseline justify-between gap-4">
        <span>
          <span className="font-display text-5xl font-bold leading-none">{money(house.price)} грн</span>
          <span className="ml-2 text-reed">за ніч</span>
        </span>
        <span className="text-right text-sm text-reed">пт і сб {money(house.priceWeekend)} грн</span>
      </p>

      <div className="mt-6 border-t border-deep/15 pt-5">
        {todayIso ? (
          <RangeCalendar todayIso={todayIso} from={from} to={to} busy={(d) => isBusy(house.slug, d)} onChange={(f, t) => set({ from: f, to: t })} />
        ) : (
          <div className="h-[22rem] animate-pulse rounded-xl bg-mist" />
        )}
        {conflict && <p className="rounded-xl bg-amber/25 px-4 py-3 text-[0.95rem] font-semibold">На {rangeLabel(from, to)} будиночок частково зайнятий. Оберіть інші дати в календарі.</p>}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 border-t border-deep/15 pt-4">
        <span>
          <span className="block font-semibold">Гостей</span>
          <span className="block text-sm text-reed">вміщує до {house.guests}</span>
        </span>
        <Guests value={guests} max={house.guests} onChange={(n) => set({ guests: n })} />
      </div>

      <fieldset className="mt-4 border-t border-deep/15 pt-4">
        <legend className="sr-only">Додаткові послуги</legend>
        <p className="font-semibold">Додати до відпочинку</p>
        {house.ownTub && <p className="mt-1 text-sm text-reed">Власний чан на терасі вже входить у вартість.</p>}
        <div className="mt-2 grid">
          {options.map((e) => {
            const on = extras.includes(e.id);
            return (
              <label key={e.id} className="flex cursor-pointer items-center gap-3 border-b border-deep/10 py-2.5 last:border-0">
                <input type="checkbox" checked={on} onChange={() => setExtras((x) => (on ? x.filter((i) => i !== e.id) : [...x, e.id]))} className="peer sr-only" />
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-deep/35 text-transparent transition-colors peer-checked:border-deep peer-checked:bg-deep peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-amber">
                  <Check className="h-4 w-4" />
                </span>
                <span className="flex-1 leading-tight">
                  <span className="block">{e.name}</span>
                  <span className="block text-sm text-reed">{e.note}</span>
                </span>
                <span className="whitespace-nowrap text-[0.95rem] font-semibold tabular-nums">
                  {money(e.price)} грн{e.per === "guestNight" ? " з гостя" : ""}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {q && (
        <div className="mt-4 border-t border-deep/15 pt-4 text-[0.98rem]" aria-live="polite">
          {q.weekday > 0 && (
            <p className="flex justify-between gap-4 py-0.5">
              <span>
                {money(house.price)} грн × {q.weekday} {nightsWord(q.weekday)}
              </span>
              <span className="tabular-nums">{money(q.weekday * house.price)} грн</span>
            </p>
          )}
          {q.weekend > 0 && (
            <p className="flex justify-between gap-4 py-0.5">
              <span>
                {money(house.priceWeekend)} грн × {q.weekend} {nightsWord(q.weekend)} (пт, сб)
              </span>
              <span className="tabular-nums">{money(q.weekend * house.priceWeekend)} грн</span>
            </p>
          )}
          {q.lines.map((l) => (
            <p key={l.id} className="flex justify-between gap-4 py-0.5">
              <span>{l.name}</span>
              <span className="tabular-nums">{money(l.sum)} грн</span>
            </p>
          ))}
          <p className="mt-2 flex items-baseline justify-between gap-4 border-t border-deep/15 pt-3">
            <span className="font-semibold">Разом за {rangeLabel(from, to)}</span>
            <span className="font-display text-4xl font-bold leading-none tabular-nums">{money(q.total)} грн</span>
          </p>
          <p className="mt-1 text-sm text-reed">Передоплата {money(q.prepay)} грн після дзвінка адміністратора, решта при заселенні.</p>
        </div>
      )}

      <div className="mt-5 grid gap-3">
        <label className="grid gap-1">
          <span className="text-sm font-semibold">Ваше ім&apos;я</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" className="h-12 rounded-xl border border-deep/25 bg-white px-4 outline-none focus:border-deep" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm font-semibold">Телефон</span>
          <input required type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="+380" pattern="[0-9+()\s\-]{10,}" title="Номер телефону, щонайменше 10 цифр" className="h-12 rounded-xl border border-deep/25 bg-white px-4 outline-none focus:border-deep" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm font-semibold">Побажання, якщо є</span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Наприклад: приїдемо близько 18:00" className="rounded-xl border border-deep/25 bg-white px-4 py-3 outline-none focus:border-deep" />
        </label>
      </div>

      <button type="submit" disabled={!q || state === "sending"} className="btn btn-amber mt-5 w-full">
        <Send className="h-4 w-4" />
        {state === "sending" ? "Надсилаємо…" : q ? "Надіслати заявку" : "Спершу оберіть дати"}
      </button>
      {state === "error" && (
        <p className="mt-3 text-[0.95rem] font-semibold" role="alert">
          Заявка не надіслалася. Перевірте інтернет і натисніть ще раз або зателефонуйте нам.
        </p>
      )}
      <p className="mt-3 text-center text-sm text-reed">Зараз нічого платити не треба.</p>
    </form>
  );
}
