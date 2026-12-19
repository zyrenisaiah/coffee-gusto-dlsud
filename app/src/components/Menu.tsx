'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CATEGORIES, DRINKS, SHOP } from '@/data/site';
export default function Menu() {
  const tr = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [usual, setUsual] = useState('');
  useEffect(() => { try { const u = localStorage.getItem('gusto-usual'); if (u) setUsual(u); } catch {} }, []);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = useCallback((i: number) => { const t = tr.current!; i = (i + DRINKS.length) % DRINKS.length; t.scrollTo({ left: i * t.clientWidth, behavior: reduce() ? 'auto' : 'smooth' }); }, []);
  const sync = () => { const t = tr.current!; setCur(Math.max(0, Math.min(DRINKS.length - 1, Math.round(t.scrollLeft / t.clientWidth)))); };
  const pick = (n: string) => { setUsual(n); try { localStorage.setItem('gusto-usual', n); } catch {} };
  return (
    <section id="menu"><div className="wrap">
      <div className="head"><h2 className="display">The menu</h2><p className="lead">Pick a category and order through the shop's ordering page.</p></div>
      <div className="cats">{CATEGORIES.map((c) => (
        <a key={c} className="cat glass" href={SHOP.orderUrl} target="_blank" rel="noopener"><span>{c}</span><i aria-hidden="true">↗</i></a>
      ))}</div>
      <div className={'usual glass' + (usual ? ' show' : '')}><span>Your usual: <b>{usual}</b></span><a className="btn primary sm" href={SHOP.orderUrl} target="_blank" rel="noopener">Order again</a></div>
      <div className="swipe" style={{ ['--sw' as string]: DRINKS[cur].bg }} aria-roledescription="carousel" aria-label="Drinks">
        <div className="swt" ref={tr} tabIndex={0} onScroll={() => requestAnimationFrame(sync)} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); }}>
          {DRINKS.map((d, i) => (
            <section key={d.name} className={'sl' + (i === cur ? ' on' : '')} aria-label={d.name}>
              <div className="ghost" aria-hidden="true">{d.ghost}</div>
              <div className="art"><div className={'mug ' + d.kind} style={{ ['--l1' as string]: d.l1, ['--l2' as string]: d.l2 }}>
                <div className="straw" /><div className="lid" /><div className="top" />
                <div className="cupb"><div className="liq" /><div className="ice i1" /><div className="ice i2" /><div className="ice i3" /><div className="pearls" /></div><div className="slice" />
              </div></div>
              <div className="txt"><h3>{d.name}</h3><p>{d.text}</p>
                <a className="go" href={SHOP.orderUrl} target="_blank" rel="noopener" onClick={() => pick(d.name)}>See {d.name} on the menu</a></div>
            </section>
          ))}
        </div>
        <div className="sw-ui">
          <button className="sw-btn" aria-label="Previous drink" onClick={() => go(cur - 1)}>&#8592;</button>
          <div className="sw-dots">{DRINKS.map((d, i) => <button key={d.name} aria-label={'Show ' + d.name} aria-current={i === cur ? 'true' : undefined} onClick={() => go(i)} />)}</div>
          <button className="sw-btn" aria-label="Next drink" onClick={() => go(cur + 1)}>&#8594;</button>
        </div>
      </div>
    </div></section>
  );
}
