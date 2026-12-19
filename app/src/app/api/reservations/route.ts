import { NextRequest, NextResponse } from 'next/server';
import { SHOP } from '@/data/site';
// Simple in-memory limiter: 5 requests per IP per 10 minutes. Use a shared store (Redis/DB) in production.
const hits = new Map<string, number[]>();
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const now = Date.now(), recent = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  if (recent.length >= 5) return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  hits.set(ip, [...recent, now]);
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true, saved: false }); // honeypot: pretend success to bots
  const name = String(b.name ?? '').trim(), phone = String(b.phone ?? '').replace(/[\s-]/g, '');
  const guests = Number(b.guests), date = String(b.date ?? ''), time = String(b.time ?? '');
  const d = new Date(date + 'T00:00:00'), today = new Date(); today.setHours(0, 0, 0, 0);
  const limit = new Date(today); limit.setDate(limit.getDate() + 60);
  const h = Number(time.slice(0, 2));
  const bad =
    !name || name.length > 80 || !/^(09|\+639)\d{9}$/.test(phone) ||
    !Number.isInteger(guests) || guests < 1 || guests > SHOP.maxGroup ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(d.getTime()) || d < today || d > limit ||
    !/^\d{2}:(00|30)$/.test(time) || h < SHOP.openHour || h > SHOP.closeHour;
  if (bad) return NextResponse.json({ error: 'Some details are not valid. Please check the form.' }, { status: 422 });
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return NextResponse.json({ ok: true, saved: false }); // no database configured (local demo)
  try {
    const r = await fetch(`${url}/rest/v1/rpc/create_reservation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify({ p_guests: guests, p_date: date, p_time: time, p_area: String(b.area ?? 'No preference'), p_name: name, p_phone: phone, p_preorder: b.preorder === true }),
      cache: 'no-store',
    });
    if (r.ok) return NextResponse.json({ ok: true, saved: true });
    const msg = await r.text();
    if (msg.includes('too_many_requests')) return NextResponse.json({ error: 'Too many requests from this number today. Please call the shop.' }, { status: 429 });
    if (msg.includes('invalid_')) return NextResponse.json({ error: 'Some details are not valid. Please check the form.' }, { status: 422 });
    return NextResponse.json({ error: 'We could not save your request. Please try again or call the shop.' }, { status: 502 });
  } catch {
    return NextResponse.json({ error: 'We could not reach the booking system. Please try again or call the shop.' }, { status: 502 });
  }
}
