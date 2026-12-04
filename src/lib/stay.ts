import type { House } from "./data";

export const DAY = 86400000;

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const addDays = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

export const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const MONTHS = ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"];
export const MONTHS_GEN = ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"];
export const DOW = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];

export const dayLabel = (s: string) => {
  const d = parse(s);
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
};

export const rangeLabel = (from: string | null, to: string | null) => {
  if (!from) return "";
  if (!to) return `з ${dayLabel(from)}`;
  const a = parse(from);
  const b = parse(to);
  if (a.getMonth() === b.getMonth()) return `${a.getDate()}–${b.getDate()} ${MONTHS_GEN[b.getMonth()]}`;
  return `${dayLabel(from)} – ${dayLabel(to)}`;
};

export const money = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

export const nightsWord = (n: number) => {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return "ніч";
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "ночі";
  return "ночей";
};

export const guestsWord = (n: number) => {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return "гість";
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "гості";
  return "гостей";
};

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

/** Демо-зайнятість: чи зайнята ніч, що починається в день d. Стабільна для кожного будиночка. */
export function isBusy(slug: string, d: Date) {
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
  const week = Math.floor(day / 7);
  for (const k of [week, week - 1]) {
    if (hash(`${slug}:${k}`) < 0.3) continue;
    const start = k * 7 + Math.floor(hash(`${slug}#${k}`) * 7);
    const len = 1 + Math.floor(hash(`${slug}!${k}`) * 4);
    if (day >= start && day < start + len) return true;
  }
  return false;
}

/** Перша зайнята ніч у проміжку [from, to) або null. */
export function firstBusy(slug: string, from: string, to: string) {
  for (let d = parse(from); iso(d) < to; d = addDays(d, 1)) if (isBusy(slug, d)) return iso(d);
  return null;
}

export const isWeekendNight = (d: Date) => d.getDay() === 5 || d.getDay() === 6;

export type Extra = { id: string; name: string; note: string; price: number; per: "stay" | "guestNight" };

export const EXTRAS: Extra[] = [
  { id: "sauna", name: "Сауна на дровах", note: "2 години, розтопимо до вашого часу", price: 1800, per: "stay" },
  { id: "tub", name: "Чан під соснами", note: "вечір, вода +38°", price: 2200, per: "stay" },
  { id: "breakfast", name: "Сніданок у кошику", note: "приносимо на терасу о 9:00", price: 320, per: "guestNight" },
  { id: "early", name: "Ранній заїзд з 11:00", note: "якщо будиночок вільний напередодні", price: 600, per: "stay" },
];

export function quote(house: House, from: string, to: string, guests: number, extras: string[]) {
  let weekday = 0;
  let weekend = 0;
  for (let d = parse(from); iso(d) < to; d = addDays(d, 1)) {
    if (isWeekendNight(d)) weekend++;
    else weekday++;
  }
  const nights = weekday + weekend;
  const stay = weekday * house.price + weekend * house.priceWeekend;
  const lines = EXTRAS.filter((e) => extras.includes(e.id) && !(e.id === "tub" && house.ownTub)).map((e) => ({
    ...e,
    sum: e.per === "stay" ? e.price : e.price * guests * nights,
  }));
  const extrasSum = lines.reduce((s, l) => s + l.sum, 0);
  const total = stay + extrasSum;
  return { nights, weekday, weekend, stay, lines, extrasSum, total, prepay: Math.round((total * 0.3) / 100) * 100 };
}
