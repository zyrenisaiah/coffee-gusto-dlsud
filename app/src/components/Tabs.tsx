'use client';
import { useEffect, useState } from 'react';
const T = [
  ['home', 'Home', 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'],
  ['menu', 'Menu', 'M5 7h14l-1.5 13h-11zM8 7l1-4h6l1 4'],
  ['reserve', 'Reserve', 'M8 3v4M16 3v4M3 11h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z'],
  ['rewards', 'Rewards', 'M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 6L12 16.5 6.6 19.4l1.2-6L3.4 9.3l6-.7z'],
] as const;
export default function Tabs() {
  const [on, setOn] = useState('home');
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(e.target.id === 'visit' ? 'home' : e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'visit', 'menu', 'reserve', 'rewards'].forEach((i) => { const el = document.getElementById(i); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="tabs" aria-label="Sections"><div className="bar2">{T.map(([id, l, d]) => (
      <a key={id} href={'#' + id} aria-current={on === id ? 'true' : undefined}><svg viewBox="0 0 24 24"><path d={d} /></svg>{l}</a>))}</div></nav>
  );
}
