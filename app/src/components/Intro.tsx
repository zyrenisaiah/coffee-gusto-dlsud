// @ts-nocheck
'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import '@fontsource/montserrat/800.css';
import '@fontsource/roboto/300.css';

const INNER = '<svg id="istage" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">\n<defs>\n<radialGradient id="ibg" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#4a4a4a"/><stop offset="1" stop-color="#262626"/></radialGradient>\n<mask id="islit" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><rect width="200" height="200" fill="#fff"/><path d="M77 125C97 113 83 93 103 79" stroke="#000" stroke-width="5.5" fill="none" stroke-linecap="round"/></mask>\n<g id="ibeanDef"><ellipse rx="22" ry="34" transform="rotate(35)" fill="#fff"/><path d="M-12 -20 C6 -8 -6 8 12 20" stroke="#4a4a4a" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>\n<g id="iutDef" fill="#fff"><g transform="rotate(-35)"><ellipse cy="-24" rx="11" ry="16"/><rect x="-3.5" y="-10" width="7" height="46" rx="3.5"/></g><g transform="rotate(35)"><rect x="-3" y="-8" width="6" height="44" rx="3"/><rect x="-11" y="-32" width="22" height="6" rx="3"/><rect x="-11" y="-32" width="4" height="26" rx="2"/><rect x="-2" y="-32" width="4" height="26" rx="2"/><rect x="7" y="-32" width="4" height="26" rx="2"/></g></g>\n<mask id="icrack" maskUnits="userSpaceOnUse" x="-200" y="-200" width="4400" height="4400"><rect x="-200" y="-200" width="4400" height="4400" fill="#fff"/><path id="icrackP" d="M0 0" fill="#000"/></mask>\n</defs>\n<g id="iall" mask="url(#icrack)">\n<rect id="ibgr" width="1920" height="1080" fill="url(#ibg)"/>\n<circle id="iflood" r="0" fill="#ff5200"/>\n<g id="iwords" font-family="Montserrat,Arial,sans-serif" font-weight="800" fill="#fff"></g><g id="isp"></g>\n<use id="ibean0" href="#ibeanDef" opacity="0"/>\n<g id="icam">\n <g id="igrid" opacity="0" fill="none" stroke="#f3e8d8" stroke-width="1.5"></g>\n <g id="idia"><g transform="translate(-972,-577)" fill="none" stroke="#ff5200" stroke-width="72" stroke-linecap="round" stroke-linejoin="round"><path id="ipA" d="M915 640L722 834L472 580L722 335L1225 834L1475 580L1215 322L1085 452"/><path id="ipB" d="M985 385L1145 545"/></g></g>\n <g id="imk" opacity="0" style="color:#ff5200"><g transform="translate(-100,-100)">\n  <path id="iarc" d="M137.9 45.9A66 66 0 1 0 166 100" fill="none" stroke="currentColor" stroke-width="32"/>\n  <rect id="ibar" x="120" y="74" width="62" height="27.5" fill="currentColor"/>\n  <g id="ibean" mask="url(#islit)"><ellipse cx="90" cy="102" rx="21" ry="32" transform="rotate(30 90 102)" fill="currentColor"/></g>\n </g></g>\n <g id="ianc" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="17" fill="#f3e8d8"></g>\n <g id="iwm" font-family="Montserrat,Arial,sans-serif" font-weight="800" fill="#15100c"></g>\n <text id="itag" font-family="Roboto,Arial,sans-serif" font-weight="300" fill="#15100c" opacity="0">ESPRESSO ✕ KITCHEN</text>\n</g>\n<use id="iut" href="#iutDef" opacity="0"/>\n</g>\n<g id="ibits"></g>\n</svg>\n<div class="cap" aria-hidden="true" id="icap">Concept identity · proposal for the owner</div>\n<button class="skip" type="button" id="i_skip">Skip intro</button>';

export default function Intro() {
  useEffect(() => {
    let cleanup = () => {};
    (function () {
var root=document.documentElement,box=document.getElementById('intro'),seen=false,tl;
try{seen=sessionStorage.getItem('cgIntro3')==='1'}catch(e){}
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function close(){box.classList.add('gone');root.classList.remove('introing');try{sessionStorage.setItem('cgIntro3','1')}catch(e){}if(tl)try{tl.kill()}catch(e){}}
function heroReset(){try{var h=document.querySelector('.walk .stage');if(h)gsap.set(h,{clearProps:'transform'})}catch(e){}}
function autowalk(){try{
  var w=document.getElementById('home');if(!w||scrollY>20||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var end=w.offsetTop+w.offsetHeight-innerHeight;if(end<200)return;
  var dur=Math.min(11000,Math.max(6000,end*3.2)),t0=null,stop=false,evs=['wheel','touchstart','keydown','mousedown'];
  function cancel(){stop=true;evs.forEach(function(e){removeEventListener(e,cancel)})}
  evs.forEach(function(e){addEventListener(e,cancel,{passive:true})});
  function step(t){if(stop)return;if(t0===null)t0=t;var p=Math.min(1,(t-t0)/dur),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;scrollTo({top:end*e,behavior:'instant'});if(p<1)requestAnimationFrame(step);else cancel()}
  requestAnimationFrame(step)}catch(e){}}
function finish(){close();autowalk()}
document.getElementById('i_skip').addEventListener('click',function(){heroReset();close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.classList.contains('gone'))close()});
if(seen||reduce){box.classList.add('gone');return}
root.classList.add('introing');
var NS='http://www.w3.org/2000/svg',svg=document.getElementById('istage');
var P=innerHeight>innerWidth*1.05,W=P?1080:1920,H=P?1920:1080,cx=W/2,cy=H/2;
svg.setAttribute('viewBox','0 0 '+W+' '+H);
['ibgr'].forEach(function(i){var e=document.getElementById(i);e.setAttribute('width',W);e.setAttribute('height',H)});
function $(s){return svg.querySelector(s)}
function el(n,a,par){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(par)par.appendChild(e);return e}
// one <text> per letter, positioned from a measuring element
function letters(str,size,x,y,mid,par,ls){
  var m=el('text',{x:0,y:y,'font-size':size,'letter-spacing':ls||0,'font-family':'Montserrat,Arial,sans-serif','font-weight':800},svg);m.textContent=str;
  var tw=m.getComputedTextLength(),off=mid?x-tw/2:x,out=[];
  for(var i=0;i<str.length;i++){var c=str[i];if(c===' ')continue;var e=m.getExtentOfChar(i);var t=el('text',{x:e.x+off+e.width/2,y:y,'text-anchor':'middle','font-size':size},par);t.textContent=c;out.push(t)}
  svg.removeChild(m);return {els:out,w:tw};
}
function run(){
  var k=P?2.3:2.6,fk=P?1.35:1.15;
  var arc=$('#iarc'),bar=$('#ibar'),bean=$('#ibean'),mk=$('#imk'),grid=$('#igrid'),anc=$('#ianc'),cam=$('#icam'),tag=$('#itag'),flood=$('#iflood'),cap=document.getElementById('icap');
  var X=function(x){return cx+(x-100)*k},Y=function(y){return cy+(y-100)*k};
  // words (draft flow)
  var wsz=P?124:150,words=$('#iwords');
  var wc=letters('COFFEE',wsz,cx,cy-30,true,words),wg=letters('GUSTO',wsz,cx,cy+wsz*.9,true,words);
  var all=wc.els.concat(wg.els);
  all.forEach(function(t,i){var bx=parseFloat(t.getAttribute('x')),by=parseFloat(t.getAttribute('y'));gsap.set(t,{y:-H,opacity:0,svgOrigin:bx+' '+by})});
  // sparkles
  var sp=$('#isp'),spk=[[-310,-170,.9],[290,-140,.7],[250,60,1],[-270,150,.8],[0,-250,.6],[340,-20,.55]].map(function(a,i){var p=el('path',{d:'M0-24Q0 0 24 0Q0 0 0 24Q0 0-24 0Q0 0 0-24Z',fill:i%2?'#fff':'#ff5200'},sp);gsap.set(p,{x:cx+a[0]*(P?.7:1),y:cy+a[1]*(P?.9:1),scale:0,svgOrigin:'0 0'});return [p,a[2]]});
  // construction grid
  el('line',{x1:0,y1:cy,x2:W,y2:cy},grid);el('line',{x1:cx,y1:0,x2:cx,y2:H},grid);
  [50,66,82].forEach(function(r,i){el('circle',{cx:cx,cy:cy,r:r*k,'stroke-dasharray':i==1?'6 8':'none','opacity':i==1?1:.7},grid)});
  el('line',{x1:cx-90*k,y1:Y(74),x2:cx+90*k,y2:Y(74),'stroke-dasharray':'4 8'},grid);
  el('line',{x1:cx-90*k,y1:Y(100),x2:cx+90*k,y2:Y(100),'stroke-dasharray':'4 8'},grid);
  // anchors
  var pts=[[137.9,45.9,'A'],[100,34,'B'],[34,100,'C'],[100,166,'D'],[166,100,'E'],[182,74,'F']],ancs=pts.map(function(p){var g=el('g',{},anc);el('circle',{cx:X(p[0]),cy:Y(p[1]),r:7,fill:'#262626',stroke:'#f3e8d8','stroke-width':2},g);var t=el('text',{x:X(p[0])+14,y:Y(p[1])-12},g);t.textContent=p[2]+' '+p[0].toFixed(1)+', '+p[1].toFixed(1);gsap.set(g,{opacity:0});return g});
  // lockup geometry
  var fsz=P?70:104,wm=$('#iwm'),wmEl,lx,ly,tgtX,tgtY,tx,ty,tmid;
  var probe=letters('COFFEE GUS·TO',fsz,0,0,false,svg,2);probe.els.forEach(function(t){svg.removeChild(t)});var tw=probe.w;
  if(P){tgtX=cx;tgtY=cy-170;tx=cx-tw/2;ty=cy+170;tmid=true}
  else{var mw=200*fk,gap=46,tot=mw+gap+tw,x0=cx-tot/2;tgtX=x0+mw/2;tgtY=cy;tx=x0+mw+gap;ty=cy+fsz*.15;tmid=false}
  wmEl=letters('COFFEE GUS·TO',fsz,tx,ty,false,wm,2);
  wmEl.els.forEach(function(t){gsap.set(t,{opacity:0,y:fsz*.9})});
  var dotEl=wmEl.els[wmEl.els.length-3]; // the middle dot
  var tagx=P?cx:tx,tagy=P?ty+78:ty+fsz*.95+10;
  tag.setAttribute('x',tagx);tag.setAttribute('y',tagy);tag.setAttribute('font-size',P?30:30);tag.setAttribute('letter-spacing',10);tag.setAttribute('text-anchor',P?'middle':'start');
  // initial states
  var L=arc.getTotalLength();
  gsap.set(arc,{strokeDasharray:L,strokeDashoffset:L});
  gsap.set(bar,{transformBox:'fill-box',transformOrigin:'100% 50%',scaleX:0});
  gsap.set(bean,{transformBox:'fill-box',transformOrigin:'50% 50%',y:-230,rotation:-50,opacity:0});
  gsap.set(mk,{x:cx,y:cy,scale:k,svgOrigin:'0 0',opacity:1});
  gsap.set(cam,{svgOrigin:cx+' '+cy});
  gsap.set(flood,{attr:{cx:cx,cy:cy}});
  gsap.set('#ibean0',{x:cx,y:H+140,scale:1,rotation:0,svgOrigin:'0 0',opacity:0});
  var pA=$('#ipA'),pB=$('#ipB'),dia=$('#idia'),ds=.5,LA=pA.getTotalLength(),LB=pB.getTotalLength();
  gsap.set(dia,{x:cx,y:cy,scale:ds,svgOrigin:'0 0'});
  gsap.set(pA,{strokeDasharray:LA,strokeDashoffset:LA});gsap.set(pB,{strokeDasharray:LB,strokeDashoffset:LB});
  var DX=function(q){return cx+(q.x-972)*ds},DY=function(q){return cy+(q.y-577)*ds};
  var s0=pA.getPointAtLength(0);gsap.set('#iut',{x:DX(s0),y:DY(s0),scale:0,svgOrigin:'0 0',opacity:0});
  var pr={a:0,b:0};
  function penA(){var q=pA.getPointAtLength(pr.a*LA);gsap.set('#iut',{x:DX(q),y:DY(q)});gsap.set(pA,{strokeDashoffset:LA*(1-pr.a)})}
  function penB(){var q=pB.getPointAtLength(pr.b*LB);gsap.set('#iut',{x:DX(q),y:DY(q)});gsap.set(pB,{strokeDashoffset:LB*(1-pr.b)})}
  var R=Math.hypot(W,H);
  var NP=18,ys=[],prof=[],off=[],jl=[],jr=[];
  for(var i=0;i<=NP;i++){var y=-60+(H+120)*i/NP;ys.push(y);prof.push(.4+.6*Math.pow(Math.max(0,1-Math.abs(y-cy)/(H/2+60)),1.3));off.push(Math.sin(i*1.9)*(P?14:22));jl.push((Math.random()*2-1)*(P?26:38));jr.push((Math.random()*2-1)*(P?26:38))}
  var crackP=$('#icrackP'),ck={t:0},WM=W*2.9;
  function crack(){var t=ck.t,a=Math.min(1,t*7),d='',i;
    for(i=0;i<=NP;i++){var x=cx+off[i]*a-(t*WM*prof[i]/2+2)+jl[i]*a;d+=(i?'L':'M')+x.toFixed(1)+' '+ys[i].toFixed(1)}
    for(i=NP;i>=0;i--){var x2=cx+off[i]*a+(t*WM*prof[i]/2+2)+jr[i]*a;d+='L'+x2.toFixed(1)+' '+ys[i].toFixed(1)}
    crackP.setAttribute('d',d+'Z')}
  var hero=document.querySelector('.walk .stage');
  var bits=[];for(var b=0;b<12;b++){var be=el('ellipse',{rx:8+Math.random()*14,ry:12+Math.random()*20,cx:cx,cy:cy+(Math.random()*2-1)*H*.3,fill:b%3?'#3a1a0b':'#ff5200'},$('#ibits'));gsap.set(be,{opacity:0});bits.push(be)}
  var bx=tgtX+(90-100)*fk,by=tgtY+(102-100)*fk;
  tl=gsap.timeline({onComplete:finish});
  // 1. draft: letters drop in with squash, sparkles
  all.forEach(function(t,i){var s=i*.07;tl.set(t,{opacity:1},s).to(t,{y:0,duration:.3,ease:'power2.in'},s).to(t,{scaleY:.55,scaleX:1.28,duration:.08,ease:'power1.out'},s+.3).to(t,{scaleY:1.18,scaleX:.9,duration:.1,ease:'power1.out'},s+.38).to(t,{scaleX:1,scaleY:1,duration:.55,ease:'elastic.out(1,.35)'},s+.48)});
  spk.forEach(function(a,i){tl.to(a[0],{scale:a[1]*1.3,rotation:90,duration:.5,ease:'back.out(3)'},.6+i*.1).to(a[0],{scale:0,duration:.3,ease:'power2.in'},1.7+i*.04)});
  // 2. bean rolls in, becomes spoon and fork
  tl.set('#ibean0',{opacity:1},1.5).to('#ibean0',{y:cy,rotation:360,duration:.8,ease:'power2.out'},1.5)
    .to(all,{opacity:0,duration:.45,ease:'power2.in'},2.0)
    .to('#ibean0',{scale:0,opacity:0,duration:.25,ease:'power2.in'},2.3)
    .set('#iut',{opacity:1},2.3).to('#iut',{scale:1.1,duration:.35,ease:'back.out(2)'},2.3)
  // 3. the pen draws the owner's diamond logo
    .to(grid,{opacity:.16,duration:.6},2.3)
    .to(pr,{a:1,duration:1.15,ease:'power1.inOut',onUpdate:penA},2.7)
    .to(pr,{b:1,duration:.3,ease:'power1.inOut',onUpdate:penB},3.85)
    .to('#iut',{scale:0,opacity:0,duration:.3,ease:'power2.in'},4.2)
    .to(cam,{scale:1.05,duration:2.2,ease:'power1.inOut'},2.7)
  // 4. the diamond turns into the new mark, built on the blueprint
    .to(dia,{rotation:-90,scale:ds*.55,opacity:0,duration:.75,ease:'power2.in'},4.6)
    .to(grid,{opacity:.28,duration:.5},4.6)
    .to(arc,{strokeDashoffset:0,duration:.9,ease:'power2.inOut'},4.7)
    .to(ancs,{opacity:1,duration:.25,stagger:.18},4.8)
    .to(bar,{scaleX:1,duration:.4,ease:'power3.out'},5.55)
    .to(bean,{opacity:1,duration:.1},5.85)
    .to(bean,{y:0,rotation:0,duration:.75,ease:'bounce.out'},5.85)
  // 5. flood to orange, mark turns roast, camera pushes in
    .to(ancs,{opacity:0,duration:.3},6.4)
    .to(flood,{attr:{r:R},duration:.85,ease:'power3.in'},6.7)
    .to(grid,{opacity:0,duration:.4},6.8)
    .to(mk,{color:'#15100c',duration:.3},7.2)
    .to(cam,{scale:1.35,duration:.9,ease:'power2.in'},6.7)
  // 6. pull back to the lockup, letters rise, tagline spreads
    .to(cam,{scale:1,duration:1.1,ease:'power3.inOut'},7.6)
    .to(mk,{x:tgtX,y:tgtY,scale:fk,duration:1.1,ease:'power3.inOut'},7.6)
    .to(wmEl.els,{opacity:1,y:0,duration:.6,ease:'power3.out',stagger:.04},8.1)
    .to(dotEl,{scale:1.5,duration:.18,yoyo:true,repeat:1,svgOrigin:(parseFloat(dotEl.getAttribute('x')))+' '+ty},8.95)
    .to(tag,{opacity:1,duration:.5},8.8).to(tag,{attr:{'letter-spacing':24},duration:1.2,ease:'power2.out'},8.8)
    .to(cap,{opacity:1,duration:.6},9.3)
  // 7. cinematic dive into the bean, its slit becomes the crack, the page shows through
    .to([tag,cap],{opacity:0,duration:.35},9.9)
    .to('#i_skip',{opacity:0,duration:.3},10.4)
    .set(cam,{svgOrigin:bx+' '+by},9.9)
    .to(cam,{scale:38,duration:1.4,ease:'power3.in'},9.9)
    .to(ck,{t:1,duration:1.3,ease:'power2.in',onUpdate:crack},10.9)
    .fromTo(hero,{scale:1.22,transformOrigin:'50% 50%'},{scale:1,duration:1.9,ease:'power3.out',clearProps:'transform'},10.9)
    .to(bits,{opacity:1,duration:.1,stagger:.02},11)
    .to(bits,{x:function(i){return (i%2?1:-1)*(260+Math.random()*700)},y:function(){return (Math.random()*2-1)*260},rotation:function(){return Math.random()*540-270},duration:1.3,ease:'power2.out',stagger:.02},11)
    .to(bits,{opacity:0,duration:.5},11.7)
    .to({},{duration:.3},12.4);
  tl.timeScale(1.25);
}
var go=Promise.all([document.fonts.load('800 150px Montserrat','COFFEE GUSTO'),document.fonts.load('300 30px Roboto','ESPRESSO')]).catch(function(){});
Promise.race([go,new Promise(function(r){setTimeout(r,2500)})]).then(function(){return document.fonts.ready}).then(run);
})();
    return cleanup;
  }, []);
  return <div id="intro" role="img" aria-label="Coffee Gus·To concept logo intro" dangerouslySetInnerHTML={{ __html: INNER }} />;
}
