// @ts-nocheck
'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import '@fontsource/montserrat/800.css';
import '@fontsource/roboto/300.css';

const INNER = "\n<svg id=\"istage\" viewBox=\"0 0 1920 1080\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\">\n<defs>\n<radialGradient id=\"ibg\" cx=\"50%\" cy=\"46%\" r=\"78%\"><stop offset=\"0\" stop-color=\"#2b1a10\"/><stop offset=\".6\" stop-color=\"#150d08\"/><stop offset=\"1\" stop-color=\"#090504\"/></radialGradient><radialGradient id=\"ibnG\" cx=\"36%\" cy=\"28%\" r=\"85%\"><stop offset=\"0\" stop-color=\"#d08443\"/><stop offset=\".42\" stop-color=\"#7d3b15\"/><stop offset=\"1\" stop-color=\"#26110a\"/></radialGradient><radialGradient id=\"ibnGl\" cx=\"50%\" cy=\"50%\" r=\"50%\"><stop offset=\"0\" stop-color=\"#ff5200\" stop-opacity=\".5\"/><stop offset=\".6\" stop-color=\"#ff5200\" stop-opacity=\".16\"/><stop offset=\"1\" stop-color=\"#ff5200\" stop-opacity=\"0\"/></radialGradient>\n<mask id=\"islit\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"200\" height=\"200\"><rect width=\"200\" height=\"200\" fill=\"#fff\"/><path d=\"M77 125C97 113 83 93 103 79\" stroke=\"#000\" stroke-width=\"5.5\" fill=\"none\" stroke-linecap=\"round\"/></mask>\n<g id=\"iutDef\" fill=\"#fff\"><g transform=\"rotate(-35)\"><ellipse cy=\"-24\" rx=\"11\" ry=\"16\"/><rect x=\"-3.5\" y=\"-10\" width=\"7\" height=\"46\" rx=\"3.5\"/></g><g transform=\"rotate(35)\"><rect x=\"-3\" y=\"-8\" width=\"6\" height=\"44\" rx=\"3\"/><rect x=\"-11\" y=\"-32\" width=\"22\" height=\"6\" rx=\"3\"/><rect x=\"-11\" y=\"-32\" width=\"4\" height=\"26\" rx=\"2\"/><rect x=\"-2\" y=\"-32\" width=\"4\" height=\"26\" rx=\"2\"/><rect x=\"7\" y=\"-32\" width=\"4\" height=\"26\" rx=\"2\"/></g></g>\n<mask id=\"icrack\" maskUnits=\"userSpaceOnUse\" x=\"-200\" y=\"-200\" width=\"4400\" height=\"4400\"><rect x=\"-200\" y=\"-200\" width=\"4400\" height=\"4400\" fill=\"#fff\"/><path id=\"icrackP\" d=\"M0 0\" fill=\"#000\"/></mask>\n</defs>\n<g id=\"iall\" mask=\"url(#icrack)\">\n<rect id=\"ibgr\" width=\"1920\" height=\"1080\" fill=\"url(#ibg)\"/>\n<g id=\"icam\">\n <g id=\"igrid\" opacity=\"0\" fill=\"none\" stroke=\"#f3e8d8\" stroke-width=\"1.5\"></g>\n <g id=\"idia\"><g transform=\"translate(-972,-577)\" fill=\"none\" stroke=\"#ff5200\" stroke-width=\"72\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path id=\"ipA\" d=\"M915 640L722 834L472 580L722 335L1225 834L1475 580L1215 322L1085 452\"/><path id=\"ipB\" d=\"M985 385L1145 545\"/></g></g>\n <g id=\"imk\" opacity=\"0\" style=\"color:#ff5200\"><g transform=\"translate(-100,-100)\">\n  <path id=\"iarc\" d=\"M137.9 45.9A66 66 0 1 0 166 100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"32\"/>\n  <rect id=\"ibar\" x=\"120\" y=\"74\" width=\"62\" height=\"27.5\" fill=\"currentColor\"/>\n  <g id=\"ibean\" mask=\"url(#islit)\"><ellipse cx=\"90\" cy=\"102\" rx=\"21\" ry=\"32\" transform=\"rotate(30 90 102)\" fill=\"currentColor\"/></g>\n </g></g>\n <g id=\"iwm\" font-family=\"Montserrat,Arial,sans-serif\" font-weight=\"800\" fill=\"#f3e8d8\"></g>\n <text id=\"itag\" font-family=\"Roboto,Arial,sans-serif\" font-weight=\"300\" fill=\"#f3e8d8\" opacity=\"0\">ESPRESSO \u2715 KITCHEN</text>\n <circle id=\"ipulse\" r=\"8\" fill=\"none\" stroke=\"#ff5200\" stroke-width=\"3\" opacity=\"0\"/>\n <g id=\"ibn\" opacity=\"0\"><circle r=\"58\" fill=\"url(#ibnGl)\"/><image href=\"bean.webp\" x=\"-22.44\" y=\"-34\" width=\"44.88\" height=\"68\" preserveAspectRatio=\"none\"/><path id=\"ibnSlit\" d=\"M-1.15 -29.92L-1.33 -27.32L-1.45 -24.72L-1.52 -22.11L-1.53 -19.51L-1.47 -16.91L-1.36 -14.31L-1.19 -11.71L-0.98 -9.11L-0.73 -6.50L-0.45 -3.90L-0.15 -1.30L0.15 1.30L0.45 3.90L0.73 6.50L0.98 9.11L1.19 11.71L1.36 14.31L1.47 16.91L1.53 19.51L1.52 22.11L1.45 24.72L1.33 27.32L1.15 29.92\" fill=\"none\" stroke=\"#ff7a22\" stroke-width=\"0.8\" stroke-linecap=\"round\" opacity=\"0\"/></g>\n</g>\n<use id=\"iut\" href=\"#iutDef\" opacity=\"0\"/>\n</g>\n<g id=\"ibits\"></g>\n</svg>\n<div class=\"cap\" aria-hidden=\"true\" id=\"icap\">Concept identity \u00b7 proposal for the owner</div>\n<button class=\"skip\" type=\"button\" id=\"i_skip\">Skip intro</button>";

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
  var k=P?2.3:2.6,fk=P?1.35:1.15,dX=P?0:1,dY=P?1:0;
  var arc=$('#iarc'),bar=$('#ibar'),bean=$('#ibean'),mk=$('#imk'),grid=$('#igrid'),cam=$('#icam'),tag=$('#itag'),cap=document.getElementById('icap'),wm=$('#iwm'),bn=$('#ibn'),pulse=$('#ipulse'),slit=$('#ibnSlit');(new Image()).src='bean.webp';
  var Y=function(y){return cy+(y-100)*k};
  // faint blueprint grid
  el('line',{x1:0,y1:cy,x2:W,y2:cy},grid);el('line',{x1:cx,y1:0,x2:cx,y2:H},grid);
  [50,66,82].forEach(function(r,i){el('circle',{cx:cx,cy:cy,r:r*k,'stroke-dasharray':i==1?'6 8':'none','opacity':i==1?1:.7},grid)});
  el('line',{x1:cx-90*k,y1:Y(74),x2:cx+90*k,y2:Y(74),'stroke-dasharray':'4 8'},grid);
  el('line',{x1:cx-90*k,y1:Y(100),x2:cx+90*k,y2:Y(100),'stroke-dasharray':'4 8'},grid);
  // lockup geometry
  var fsz=P?70:104,wmEl,tgtX,tgtY,tx,ty;
  var probe=letters('COFFEE GUS·TO',fsz,0,0,false,svg,2);probe.els.forEach(function(t){svg.removeChild(t)});var tw=probe.w;
  if(P){tgtX=cx;tgtY=cy-170;tx=cx-tw/2;ty=cy+170}
  else{var mw=200*fk,gap=46,tot=mw+gap+tw,x0=cx-tot/2;tgtX=x0+mw/2;tgtY=cy;tx=x0+mw+gap;ty=cy+fsz*.15}
  wmEl=letters('COFFEE GUS·TO',fsz,tx,ty,false,wm,2);
  wmEl.els.forEach(function(t){gsap.set(t,{opacity:0,y:fsz*.9})});
  var dotEl=wmEl.els[wmEl.els.length-3]; // the middle dot
  var bx=parseFloat(dotEl.getAttribute('x')),by=ty-fsz*.34,sB=.62*fsz/68;
  gsap.set(dotEl,{svgOrigin:bx+' '+by});
  gsap.set(bn,{x:bx,y:by,scale:0,svgOrigin:'0 0',opacity:0});
  gsap.set(pulse,{attr:{cx:bx,cy:by},opacity:0});
  var tagx=P?cx:tx,tagy=P?ty+78:ty+fsz*.95+10;
  tag.setAttribute('x',tagx);tag.setAttribute('y',tagy);tag.setAttribute('font-size',30);tag.setAttribute('letter-spacing',10);tag.setAttribute('text-anchor',P?'middle':'start');
  // initial states
  var L=arc.getTotalLength();
  gsap.set(arc,{strokeDasharray:L,strokeDashoffset:L});
  gsap.set(bar,{transformBox:'fill-box',transformOrigin:'100% 50%',scaleX:0});
  gsap.set(bean,{transformBox:'fill-box',transformOrigin:'50% 50%',y:-230,rotation:-50,opacity:0});
  gsap.set(mk,{x:cx,y:cy,scale:k,svgOrigin:'0 0',opacity:0});
  gsap.set(cam,{svgOrigin:cx+' '+cy});
  var pA=$('#ipA'),pB=$('#ipB'),dia=$('#idia'),ds=.5,LA=pA.getTotalLength(),LB=pB.getTotalLength();
  gsap.set(dia,{x:cx,y:cy,scale:ds,svgOrigin:'0 0'});
  gsap.set([pA,pB],{opacity:0});gsap.set(pA,{strokeDasharray:LA,strokeDashoffset:LA});gsap.set(pB,{strokeDasharray:LB,strokeDashoffset:LB});
  var DX=function(q){return cx+(q.x-972)*ds},DY=function(q){return cy+(q.y-577)*ds};
  var s0=pA.getPointAtLength(0);gsap.set('#iut',{x:DX(s0),y:DY(s0),scale:0,svgOrigin:'0 0',opacity:0});
  var pr={a:0,b:0};
  function penA(){var q=pA.getPointAtLength(pr.a*LA);gsap.set('#iut',{x:DX(q),y:DY(q)});gsap.set(pA,{strokeDashoffset:LA*(1-pr.a)})}
  function penB(){var q=pB.getPointAtLength(pr.b*LB);gsap.set('#iut',{x:DX(q),y:DY(q)});gsap.set(pB,{strokeDashoffset:LB*(1-pr.b)})}
  // crack
  var NP=18,ys=[],prof=[],off=[],jl=[],jr=[];
  for(var i=0;i<=NP;i++){var y=-60+(H+120)*i/NP;ys.push(y);prof.push(.4+.6*Math.pow(Math.max(0,1-Math.abs(y-cy)/(H/2+60)),1.3));off.push(Math.sin(i*1.9)*(P?14:22));jl.push((Math.random()*2-1)*(P?26:38));jr.push((Math.random()*2-1)*(P?26:38))}
  var crackP=$('#icrackP'),ck={t:0},WM=W*2.9;
  function crack(){var t=ck.t,a=Math.min(1,t*7),d='',i;
    for(i=0;i<=NP;i++){var x=cx+off[i]*a-(t*WM*prof[i]/2+2)+jl[i]*a;d+=(i?'L':'M')+x.toFixed(1)+' '+ys[i].toFixed(1)}
    for(i=NP;i>=0;i--){var x2=cx+off[i]*a+(t*WM*prof[i]/2+2)+jr[i]*a;d+='L'+x2.toFixed(1)+' '+ys[i].toFixed(1)}
    crackP.setAttribute('d',d+'Z')}
  var hero=document.querySelector('.walk .stage');
  var bits=[];for(var b=0;b<14;b++){var be=el('ellipse',{rx:5+Math.random()*10,ry:8+Math.random()*14,cx:cx,cy:cy+(Math.random()*2-1)*H*.28,fill:b%3?'#5a2a10':'#ff5200'},$('#ibits'));gsap.set(be,{opacity:0});bits.push(be)}
  var S=Math.min(.62*H/(68*sB),.5*W/(44*sB));
  tl=gsap.timeline({onComplete:finish});
  // 1. quiet start: blueprint fades in, the spoon and fork draw the owner's diamond
  tl.to(grid,{opacity:.14,duration:.9,ease:'power1.out'},0)
    .set('#iut',{opacity:1},.5).to('#iut',{scale:1.1,duration:.5,ease:'back.out(2)'},.5)
    .set(pA,{opacity:1},1).to(pr,{a:1,duration:1.6,ease:'power1.inOut',onUpdate:penA},1)
    .set(pB,{opacity:1},2.55).to(pr,{b:1,duration:.4,ease:'power1.inOut',onUpdate:penB},2.55)
    .to('#iut',{scale:0,opacity:0,duration:.35,ease:'power2.in'},2.95)
  // 2. the diamond turns into the G, built on the grid
    .to(dia,{rotation:-90,scale:ds*.55,opacity:0,duration:.8,ease:'power2.in'},3.2)
    .to(grid,{opacity:.26,duration:.5},3.2)
    .set(mk,{opacity:1},3.45).to(arc,{strokeDashoffset:0,duration:1,ease:'power2.inOut'},3.5)
    .to(bar,{scaleX:1,duration:.45,ease:'power3.out'},4.3)
    .to(bean,{opacity:1,duration:.1},4.7)
    .to(bean,{y:0,rotation:0,duration:.8,ease:'bounce.out'},4.7)
    .to(grid,{opacity:0,duration:.5},5.5)
  // 3. the G steps back, the name rises
    .to(mk,{x:tgtX-dX*130,y:tgtY-dY*130,scale:fk,duration:1,ease:'power3.inOut'},5.6)
    .to(wmEl.els,{opacity:1,y:0,duration:.7,ease:'power3.out',stagger:.05},6.3)
    .to(tag,{opacity:.85,duration:.6},7)
    .to(tag,{attr:{'letter-spacing':24},duration:1.4,ease:'power2.out'},7)
    .to(cap,{opacity:.55,duration:.6},7.2)
  // 4. the G bumps into the words, everything wobbles and settles
    .to(mk,{x:tgtX+dX*22,y:tgtY+dY*22,duration:.3,ease:'power3.in'},7.4)
    .to([wm,tag],{x:dX*16,y:dY*16,duration:.1,ease:'power2.out'},7.7)
    .to([wm,tag],{x:0,y:0,duration:.9,ease:'elastic.out(1,.3)'},7.8)
    .to(mk,{x:tgtX,y:tgtY,duration:.9,ease:'elastic.out(1,.4)'},7.7)
  // 5. the middle dot turns into a coffee bean
    .to(dotEl,{scale:0,duration:.25,ease:'power2.in'},8.7)
    .set(bn,{opacity:1},8.8)
    .to(bn,{scale:sB,duration:.8,ease:'elastic.out(1.1,.45)'},8.8)
    .fromTo(pulse,{attr:{r:8},opacity:.9},{attr:{r:fsz*1.4},opacity:0,duration:1,ease:'power2.out',immediateRender:false},8.85)
  // 6. camera glides to the bean; the rest fades
    .to([mk,wm,tag,cap],{opacity:0,duration:.5,ease:'power1.in'},9.6)
    .to('#i_skip',{opacity:0,duration:.3},10)
    .set(cam,{svgOrigin:bx+' '+by},9.6)
    .to(cam,{scale:S,x:cx-bx,y:cy-by,duration:1.5,ease:'power3.inOut'},9.6)
  // 7. the slit glows, cracks open and the page shows through (Coffee Breaks style)
    .to(slit,{opacity:.85,duration:.3},10.95)
    .to(ck,{t:1,duration:1.3,ease:'power2.in',onUpdate:crack},11.25)
    .fromTo(hero,{scale:1.22,transformOrigin:'50% 50%'},{scale:1,duration:1.9,ease:'power3.out',clearProps:'transform'},11.25)
    .to(bits,{opacity:1,duration:.1,stagger:.02},11.35)
    .to(bits,{x:function(i){return (i%2?1:-1)*(240+Math.random()*700)},y:function(){return (Math.random()*2-1)*260},rotation:function(){return Math.random()*540-270},duration:1.3,ease:'power2.out',stagger:.02},11.35)
    .to(bits,{opacity:0,duration:.5},12.05)
    .to({},{duration:.3},12.7);
  tl.timeScale(1.1);
}
var go=Promise.all([document.fonts.load('800 150px Montserrat','COFFEE GUSTO'),document.fonts.load('300 30px Roboto','ESPRESSO')]).catch(function(){});
Promise.race([go,new Promise(function(r){setTimeout(r,2500)})]).then(function(){return document.fonts.ready}).then(run);
})();
    return cleanup;
  }, []);
  return <div id="intro" role="img" aria-label="Coffee Gus·To concept logo intro" dangerouslySetInnerHTML={{ __html: INNER }} />;
}
