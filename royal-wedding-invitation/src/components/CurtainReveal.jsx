import {useEffect,useRef} from 'react';import gsap from 'gsap';
export default function CurtainReveal({lift,onDone}){const ref=useRef();
 useEffect(()=>{if(!lift)return;const c=gsap.context(()=>{gsap.timeline({onComplete:onDone,delay:.6})
  .to('.curtain',{scaleX:1.06,skewX:2,duration:.5,ease:'sine.inOut'})
  .to('.curtain',{yPercent:-108,skewX:-2,scaleY:.75,duration:2.6,ease:'power2.inOut'})},ref);return()=>c.revert()},[lift]);
 return <div ref={ref} className="screen z-20 pointer-events-none"><div className="curtain h-full w-full"/></div>}
