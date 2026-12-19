// @ts-nocheck
'use client';
import { useEffect } from 'react';
const CARDS: [string, string][] = [['p1', 'Lounge corner'], ['p5', 'Window tables'], ['p2', 'Counter and pastry case'], ['p3', 'Bench seating'], ['p4', 'Plant by the counter']];
export default function PhotoWheel() {
  useEffect(() => {
    var sec=document.getElementById("photowheel"),wheel=document.getElementById('wheel');if(!sec||!wheel)return;
    var sp=[].slice.call(wheel.querySelectorAll('.spoke')),STEP=26,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,tick=false;
    function set(p){var off=(.5-p)*STEP*3.2;sp.forEach(function(e,i){var a=(i-2)*STEP+off;e.style.setProperty('--a',a.toFixed(2)+'deg');e.style.setProperty('--o',Math.max(0,Math.min(1,1.25-Math.abs(a)/80)).toFixed(2))})}
    function upd(){tick=false;var r=sec.getBoundingClientRect(),t=r.height-innerHeight;set(reduce?.5:Math.max(0,Math.min(1,-r.top/(t||1))))}
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
  }, []);
  return (
    <section className="arc" id="photowheel" aria-label="Inside the shop"><div className="arc-pin">
      <div className="arc-head"><h2 className="display">Inside the shop</h2><p>Photos from the DLSU-D branch. Keep scrolling to turn the wheel.</p></div>
      <div className="wheel" id="wheel">
        {CARDS.map(([p, c]) => (<figure className="spoke" key={p}><div className="card" style={{ backgroundImage: `var(--${p})` }}><figcaption>{c}</figcaption></div></figure>))}
      </div>
    </div></section>
  );
}
