'use client';
import { SHOP } from '@/data/site';
import { useState } from 'react';
export default function Header() {
  const [q, setQ] = useState(false);
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;
  return (
    <header className="nav"><div className="pill">
      <a className="brand" href="#home"><img src="/img/logo.png" alt="" width={34} height={34} /><span>{SHOP.name}</span></a>
      <nav className="links" aria-label="Main"><a href="#menu">Menu</a><a href="#reserve">Reserve</a><a href="#rewards">Rewards</a><a href="#visit">Visit</a></nav>
      <div className="mode" role="group" aria-label="View">
        <button type="button" aria-pressed={!q} onClick={() => { setQ(false); scrollTo({ top: 0, behavior: smooth() }); }}>Walk-in</button>
        <button type="button" aria-pressed={q} onClick={() => { setQ(true); document.getElementById('menu')?.scrollIntoView({ behavior: smooth() }); }}>Quick menu</button>
      </div>
      <a className="btn primary sm" href={SHOP.orderUrl} target="_blank" rel="noopener">Order</a>
    </div></header>
  );
}
