'use client';
import { useEffect, useRef, useState } from 'react';
import { CHECKIN_POINTS } from '@/data/site';
export default function Rewards() {
  const [got, setGot] = useState(0), [pts, setPts] = useState(0), [wait, setWait] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const click = () => {
    if (got >= 7 || wait) return;
    setPts(pts + CHECKIN_POINTS[got]); setGot(got + 1); setWait(true);
    if (got + 1 < 7) t.current = setTimeout(() => setWait(false), 1200);
  };
  const label = got >= 7 ? 'Streak complete' : wait ? 'Checked in. Come back tomorrow' : got === 0 ? 'Check in for today' : `Check in for day ${got + 1}`;
  return (
    <section id="rewards"><div className="wrap">
      <div className="head"><h2 className="display">Rewards for regulars</h2><p className="lead">Check in each day, finish monthly missions and turn points into vouchers. Sample numbers for now.</p></div>
      <div className="rewards">
        <div className="glass"><h3>Daily check-in</h3><div className="pts">{pts}</div><div className="unit">points</div>
          <div className="days">{CHECKIN_POINTS.map((v, i) => <div key={i} className={'day' + (v > 2 ? ' big' : '') + (i < got ? ' done' : '')} aria-label={`Day ${i + 1}, ${v} points`}>+{v}</div>)}</div>
          <button className="btn primary" type="button" style={{ width: '100%' }} disabled={wait || got >= 7} onClick={click}>{label}</button>
          <p className="small">Sample values. The owner sets the real ones.</p></div>
        <div className="glass"><h3>Missions this month</h3>
          {[['Visit 5 times', '2 / 5', 40], ['Bring a group of 4', '0 / 1', 3], ['Reserve a table', '1 / 1', 100]].map(([a, b, w]) => (
            <div className="mission" key={a as string}><div className="t"><span>{a}</span><span>{b}</span></div><div className="track"><i style={{ width: w + '%' }} /></div></div>))}
          <p className="small">Points can follow reservations, check-ins and referrals. Points from purchases need the ordering system to share sales.</p></div>
        <div className="glass"><h3>Vouchers</h3><p style={{ marginTop: 14, fontSize: 18, fontWeight: 500 }}>Your voucher wallet is empty.</p><p style={{ color: 'var(--muted)', marginTop: 6 }}>Finish a mission to earn one.</p>
          <p className="small" style={{ marginTop: 28 }}>Invite a friend and you both get a voucher.</p></div>
      </div>
    </div></section>
  );
}
