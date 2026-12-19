'use client';
import { FormEvent, useMemo, useState } from 'react';
import { AREAS, CLASS_BREAKS, SHOP } from '@/data/site';
type Ticket = { rows: [string, string][]; saved: boolean } | null;
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export default function Reserve() {
  const [party, setParty] = useState<'solo' | 'pair' | 'group'>('pair');
  const [n, setN] = useState(6), [area, setArea] = useState('No preference');
  const [date, setDate] = useState(''), [time, setTime] = useState(''), [name, setName] = useState(''), [ph, setPh] = useState('');
  const [pre, setPre] = useState(false), [hp, setHp] = useState(''), [open, setOpen] = useState('');
  const [err, setErr] = useState<Record<string, string>>({}), [ticket, setTicket] = useState<Ticket>(null), [busy, setBusy] = useState(false);
  const { min, max } = useMemo(() => { const a = new Date(), b = new Date(a); b.setDate(b.getDate() + 60); return { min: iso(a), max: iso(b) }; }, []);
  const times = useMemo(() => { const o: { v: string; l: string }[] = []; for (let h = SHOP.openHour; h <= SHOP.closeHour; h++) for (const m of ['00', '30']) { if (h === SHOP.closeHour && m === '30') continue; o.push({ v: `${String(h).padStart(2, '0')}:${m}`, l: `${((h + 11) % 12) + 1}:${m}${h < 12 ? ' AM' : ' PM'}` }); } return o; }, []);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const phone = ph.replace(/[\s-]/g, ''), er: Record<string, string> = {};
    if (!date) er.date = 'Choose a date'; if (!time) er.time = 'Choose a time'; if (!name.trim()) er.name = 'Enter your name';
    if (!/^(09|\+639)\d{9}$/.test(phone)) er.ph = 'Enter a mobile number like 0917 123 4567';
    setErr(er); if (Object.keys(er).length) return;
    const guests = party === 'solo' ? 1 : party === 'pair' ? 2 : n;
    setBusy(true);
    let saved = false;
    try {
      const r = await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ guests, date, time, area, name: name.trim(), phone, preorder: party === 'group' && pre, website: hp }) });
      const j = await r.json(); if (!r.ok) { setErr({ form: j.error || 'Something went wrong. Please try again.' }); setBusy(false); return; } saved = !!j.saved;
    } catch { setErr({ form: 'No connection. Please try again.' }); setBusy(false); return; }
    setBusy(false);
    const ds = new Date(date + 'T00:00').toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric' });
    const rows: [string, string][] = [['Party', `${guests} guest${guests > 1 ? 's' : ''}`], ['Date', ds], ['Time', times.find((t) => t.v === time)?.l || time], ['Seating', area], ['Name', name.trim()]];
    if (party === 'group' && pre) rows.push(['Group meal', 'Pre-order requested']);
    setTicket({ rows, saved });
    setTimeout(() => document.getElementById('ticket')?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 50);
  };
  return (
    <section className="reserve" id="reserve"><div className="wrap"><div className="resgrid">
      <div>
        <h2 className="display" style={{ fontSize: 'clamp(44px,8vw,88px)' }}>Reserve a table</h2>
        <p className="lead" style={{ marginTop: 16 }}>For one, for two, or for the whole barkada. Choose where you'd like to sit. Photos are from the shop.</p>
        <div className="spots" role="radiogroup" aria-label="Pick your spot" onChange={() => setOpen('')}>{AREAS.map((a) => (
          <label className="sp" key={a.value}>
            <input type="radio" name="area" value={a.value} checked={area === a.value} onChange={() => setArea(a.value)} />
            <div className={'im' + (a.zoom ? ' zoom' : '')} style={{ ['--ar' as string]: a.ar, backgroundImage: a.img }} /><div className="shd" /><span className="vl">{a.value}</span>
            {a.spots.map((s) => { const id = a.value + s.label, edge = s.x < 25 ? ' edge-l' : s.x > 65 ? ' edge-r' : ''; const o = open === id; return (
              <button type="button" key={id} className={'hs' + edge + (o ? ' open' : '')} style={{ left: s.x + '%', top: s.y + '%' }} aria-label={`${s.label}, ${a.value}`} aria-expanded={o}
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpen(o ? '' : id); }}>+
                <span className="tip" role="tooltip"><b>{s.label}</b><small>Seats to confirm</small>
                  <span onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpen(''); const f = document.getElementById('date'); f?.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(() => f?.focus({ preventScroll: true }), 400); }}>Reserve this area</span></span>
              </button>); })}
            <div className="cap"><b>{a.value}</b><small>{a.desc}</small></div>
          </label>))}
        </div>
        <p className="spotnote">Tap a spot, then a dot to see the table. Photos are from the shop.</p>
        <p className="anywhere"><label><input type="radio" name="area" value="No preference" checked={area === 'No preference'} onChange={() => setArea('No preference')} /> Anywhere is fine</label></p>
      </div>
      <div>
        <form className="res glass" noValidate onSubmit={submit}>
          <div className="fld"><span className="lbl">Who's coming</span>
            <div className="seg">{([['solo', 'Just me'], ['pair', 'Two of us'], ['group', 'A group']] as const).map(([v, l]) => (
              <label key={v}><input type="radio" name="party" value={v} checked={party === v} onChange={() => setParty(v)} /><span>{l}</span></label>))}</div>
            <div className="stepper" hidden={party !== 'group'}>
              <button type="button" aria-label="Fewer guests" onClick={() => setN(Math.max(3, n - 1))}>−</button><output aria-live="polite">{n}</output>
              <button type="button" aria-label="More guests" onClick={() => setN(Math.min(SHOP.maxGroup, n + 1))}>+</button><span style={{ color: 'var(--muted)', fontSize: 14 }}>guests</span></div>
          </div>
          <div className="row">
            <div className="fld"><label htmlFor="date">Date</label><input id="date" type="date" min={min} max={max} value={date} onChange={(e) => setDate(e.target.value)} required /><div className="err">{err.date}</div></div>
            <div className="fld" style={{ gridColumn: '1/-1' }}><div className="chips" role="group" aria-label="Class-break times">{CLASS_BREAKS.map((b) => (
              <button type="button" key={b.t} aria-pressed={time === b.t} onClick={() => setTime(b.t)}>{b.label}</button>))}</div>
              <p className="chipnote">Example class-break times. Confirm them against the DLSU-D schedule.</p></div>
            <div className="fld"><label htmlFor="time">Time</label><select id="time" value={time} onChange={(e) => setTime(e.target.value)} required><option value="">Choose a time</option>{times.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}</select><div className="err">{err.time}</div></div>
          </div>
          <div className="row">
            <div className="fld"><label htmlFor="name">Name</label><input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required /><div className="err">{err.name}</div></div>
            <div className="fld"><label htmlFor="ph">Mobile number</label><input id="ph" inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxxx" value={ph} onChange={(e) => setPh(e.target.value)} required /><div className="err">{err.ph}</div></div>
          </div>
          <input type="text" name="website" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
          <div className="fld" hidden={party !== 'group'}><label style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 15, color: 'var(--fg)', fontWeight: 500, minHeight: 44 }}><input type="checkbox" checked={pre} onChange={(e) => setPre(e.target.checked)} style={{ width: 22, height: 22 }} /> We'd like to pre-order a group meal</label></div>
          {err.form && <div className="err" role="alert">{err.form}</div>}
          <div><button className="btn primary" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Request this table'}</button></div>
        </form>
        <div className={'ticket glass' + (ticket ? ' show' : '')} id="ticket" role="status" aria-live="polite">
          {ticket && <><h3>Table request ready</h3><dl>{ticket.rows.map(([k, v]) => <><dt key={k + 'k'}>{k}</dt><dd key={k + 'v'}>{v}</dd></>)}</dl>
            <p className="demo">{ticket.saved ? 'The shop has your request. A confirmation will be sent to your phone.' : 'No database is connected yet, so this request was checked but not stored or sent to the shop.'}</p></>}
        </div>
      </div>
    </div></div></section>
  );
}
