import { NextResponse } from "next/server";

/**
 * Приймає заявку. Якщо задані TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID,
 * надсилає її адміністратору в Telegram. Без них працює в демо-режимі.
 */
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b.name !== "string" || typeof b.phone !== "string" || b.phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ ok: false, error: "Перевірте ім'я і номер телефону" }, { status: 400 });
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return NextResponse.json({ ok: true, demo: true });

  const text = [`Нова заявка: ${b.house}`, `${b.dates}, гостей: ${b.guests}`, b.extras ? `Додатково: ${b.extras}` : "", `Сума: ${b.total} грн, передоплата ${b.prepay} грн`, `${b.name}, ${b.phone}`, b.note ? `Побажання: ${b.note}` : ""].filter(Boolean).join("\n");
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  });
  return NextResponse.json({ ok: r.ok, demo: false }, { status: r.ok ? 200 : 502 });
}
