import {useRef,useEffect} from 'react';import gsap from 'gsap';
export default function RibbonAnimation({onStart,onDone}){
 const root=useRef(),busy=useRef(false),startY=useRef(null),tl=useRef();
 useEffect(()=>()=>tl.current?.kill(),[]);
 const untie=()=>{if(busy.current)return;busy.current=true;onStart();
  const q=gsap.utils.selector(root);
  tl.current=gsap.timeline({onComplete:onDone,defaults:{ease:'power2.inOut'}})
  .to(q('.pearl'),{y:35,duration:.3})
  .to(q('.loopL'),{attr:{d:'M200 100C170 98 130 112 100 120C130 130 170 108 200 100'},duration:.8})
  .to(q('.loopR'),{attr:{d:'M200 100C230 98 270 112 300 120C270 130 230 108 200 100'},duration:.8},'<.15')
  .to(q('.tailL'),{attr:{d:'M195 102C150 150 160 200 90 260'},duration:.8},'<')
  .to(q('.tailR'),{attr:{d:'M205 102C260 140 230 210 320 260'},duration:.8},'<')
  .to(q('.knot'),{scale:0,transformOrigin:'center',duration:.3})
  .to(q('.left'),{x:-430,y:90,rotation:-12,duration:.9},'split')
  .to(q('.right'),{x:430,y:90,rotation:12,duration:.9},'split')
  .to(q('.pearl'),{y:500,rotation:30,opacity:0,duration:.9},'split');};
 const path=(c,d,w=20)=><path className={c} d={d} fill="none" stroke="url(#satin)" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/>;
 return <div ref={root} role="button" tabIndex={0} aria-label="Untie the ribbon to open the invitation" className="absolute inset-x-0 top-[42%] touch-none cursor-grab"
  onKeyDown={e=>(e.key==='Enter'||e.key===' ')&&untie()} onClick={untie}
  onPointerDown={e=>{startY.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}}
  onPointerMove={e=>startY.current!==null&&Math.abs(e.clientY-startY.current)>25&&untie()} onPointerUp={()=>startY.current=null}>
  <svg viewBox="0 0 400 290" className="w-full overflow-visible drop-shadow-xl">
   <defs><linearGradient id="satin" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="60" y2="140" spreadMethod="reflect"><stop stopColor="#4a123d"/><stop offset=".6" stopColor="#8d3b78"/><stop offset="1" stopColor="#c678af"/></linearGradient></defs>
   <g className="left">{path('', 'M-20 100H200',24)}{path('tailL','M195 102C180 140 165 165 145 200')}{path('loopL','M200 100C150 30 80 45 90 100C100 160 160 125 200 100')}</g>
   <g className="right">{path('', 'M200 100H420',24)}{path('tailR','M205 102C220 140 235 165 255 200')}{path('loopR','M200 100C250 30 320 45 310 100C300 160 240 125 200 100')}</g>
   <rect className="knot" x="182" y="83" width="36" height="34" rx="12" fill="url(#satin)"/>
   <g className="pearl"><g className="swing"><path d="M200 112V170" stroke="#b58a36" strokeWidth="3"/><path d="M188 185Q200 155 212 185Z" fill="#c9a04c"/><circle cx="200" cy="194" r="11" fill="#fff6ee" stroke="#c9a04c" strokeWidth="3"/></g></g>
  </svg><p className="text-center italic text-lg animate-pulse">Pull the pearl</p></div>}
