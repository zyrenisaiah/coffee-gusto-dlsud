'use client';
import { useEffect, useRef, useState } from 'react';
import { SHOP } from '@/data/site';
export default function Visit() {
  const col = useRef<HTMLDivElement>(null), ph = useRef<HTMLParagraphElement>(null);
  const [copy, setCopy] = useState('Copy number');
  useEffect(() => {
    const c = col.current; if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = Array.from(c.children) as HTMLElement[];
    const par = () => { const r = c.getBoundingClientRect(), d = r.top + r.height / 2 - innerHeight / 2; cards.forEach((k) => { k.style.transform = `translateY(${(d * parseFloat(k.dataset.s || '0')).toFixed(1)}px)`; }); };
    const on = () => requestAnimationFrame(par);
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', par); par();
    return () => { removeEventListener('scroll', on); removeEventListener('resize', par); };
  }, []);
  const doCopy = async () => {
    try { await navigator.clipboard.writeText(SHOP.phone); setCopy('Copied'); }
    catch { const rg = document.createRange(); rg.selectNodeContents(ph.current!); const s = getSelection(); s?.removeAllRanges(); s?.addRange(rg); setCopy('Selected, press copy'); }
  };
  return (
    <section className="paper statement" id="visit"><div className="wrap">
      <div className="intro">
        <div>
          <h2 className="display">Coffee, pasta, wings and cake. All under one roof.</h2>
          <p className="lead">Rice meals and pasta, espresso and milk tea, cookies and desserts, on Congressional Road in Fatima 1.</p>
        </div>
        <div className="collage" ref={col} aria-hidden="true">
          <div className="ph c1" data-s="-.06" /><div className="ph c2" data-s=".08" /><div className="ph c3" data-s=".12" /><div className="ph c4" data-s="-.04" />
        </div>
      </div>
      <div className="visit">
        <div className="glass"><h3>Find us</h3><p>{SHOP.address}</p></div>
        <div className="glass"><h3>Hours</h3><p>{SHOP.hours}</p><small>Owner to confirm: Facebook says 11 AM, Google says 11 PM close.</small></div>
        <div className="glass"><h3>Call or message</h3><p ref={ph}>{SHOP.phone}</p><button className="copybtn" type="button" onClick={doCopy}>{copy}</button><small>{SHOP.email}</small></div>
        <div className="glass"><h3>Delivery</h3><p>{SHOP.delivery}</p><small>Dine-in, takeout and outdoor seating also available.</small></div>
      </div>
    </div></section>
  );
}
