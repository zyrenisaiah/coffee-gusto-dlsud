'use client';
import { useEffect, useRef } from 'react';
import { CAPTIONS_PHONE, SHOP } from '@/data/site';
const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
export default function Walk() {
  const walk = useRef<HTMLDivElement>(null), photo = useRef<HTMLDivElement>(null), vid = useRef<HTMLVideoElement>(null);
  const inside = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), tag = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const w = walk.current!, v = vid.current!, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const land = matchMedia('(min-aspect-ratio:1/1)').matches;
    v.poster = land ? '/img/lposter.jpg' : '/img/poster.jpg';
    let has = false, goal = 0, cur = 0, raf = 0, tick = false;
    const step = () => { raf = 0; const d = goal - cur; cur = Math.abs(d) < 0.02 ? goal : cur + d * 0.2; try { v.currentTime = cur; } catch {} if (cur !== goal) raf = requestAnimationFrame(step); };
    const frame = () => {
      tick = false;
      const r = w.getBoundingClientRect(), span = w.offsetHeight - innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / span));
      if (bar.current) bar.current.style.width = p * 100 + '%';
      if (!reduce) {
        if (has && v.duration) { goal = p * v.duration; if (!raf) raf = requestAnimationFrame(step); }
        else if (!has && photo.current) {
          photo.current.style.transform = `scale(${(1 + ease(p / 0.72) * 1.9).toFixed(3)})`;
          photo.current.style.backgroundPosition = `${(47 + 19 * ease(p / 0.55)).toFixed(1)}% 50%`;
        }
        if (inside.current) inside.current.style.opacity = ease((p - 0.5) / 0.28).toFixed(3);
      }
      let c = CAPTIONS_PHONE[0][1]; for (const k of CAPTIONS_PHONE) if (p >= k[0]) c = k[1];
      if (tag.current && tag.current.textContent !== c) tag.current.textContent = c;
    };
    const req = () => { if (!tick) { tick = true; requestAnimationFrame(frame); } };
    const onMeta = () => { has = true; w.classList.add('has-video'); frame(); };
    const onErr = () => { has = false; w.classList.remove('has-video'); };
    v.addEventListener('loadedmetadata', onMeta); v.addEventListener('error', onErr);
    if (reduce) w.classList.add('has-video'); else v.src = land ? '/walk_land.mp4' : '/walk.mp4';
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();
    return () => { removeEventListener('scroll', req); removeEventListener('resize', req); v.removeEventListener('loadedmetadata', onMeta); v.removeEventListener('error', onErr); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="walk" id="home" ref={walk}>
      <div className="stage">
        <div className="photo" ref={photo} role="img" aria-label="Coffee Gus·To storefront at night with its glowing orange sign" />
        <video ref={vid} muted playsInline preload="auto" aria-hidden="true" />
        <div className="inside" ref={inside}><div><b>Step inside</b><p>The walk-in video from the shop plays here as you scroll.</p></div></div>
        <div className="shade" />
        <div className="bar" ref={bar} />
        <div className="note"><div className="wrap"><span>Proposal for Coffee Gus·To DLSU-D · not the live shop page</span></div></div>
        <div className="copy"><div className="wrap">
          <h1>Coffee<br />Gus·To</h1>
          <p className="tag" ref={tag}>{SHOP.tagline}</p>
          <div className="cta">
            <a className="btn primary" href={SHOP.orderUrl} target="_blank" rel="noopener">Order online</a>
            <a className="btn" href="#reserve">Reserve a table</a>
            <a className="btn" href="#menu">See the menu</a>
          </div>
        </div></div>
        <div className="cue" aria-hidden="true">SCROLL TO WALK IN</div>
      </div>
    </div>
  );
}
