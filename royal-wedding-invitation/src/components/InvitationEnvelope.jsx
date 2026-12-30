import {useRef,useState,useEffect} from 'react';import gsap from 'gsap';import Letter from './InvitationLetter';import Flowers from './Flowers';
export default function InvitationEnvelope(){const ref=useRef(),ctx=useRef();const[open,set]=useState(false);
 useEffect(()=>{ctx.current=gsap.context(()=>{},ref);return()=>ctx.current.revert()},[]);
 const go=()=>{set(true);ctx.current.add(()=>gsap.timeline()
  .to('.seal',{scale:1.3,rotate:25,duration:.35}).to('.seal',{scale:0,y:60,duration:.5})
  .to('.rl',{xPercent:-110,duration:.7},'s').to('.rr',{xPercent:110,duration:.7},'s')
  .to('.fl',{rotateY:-105,opacity:0,duration:1.3,ease:'power2.inOut'},'f').to('.fr',{rotateY:105,opacity:0,duration:1.3,ease:'power2.inOut'},'f')
  .fromTo('.letter',{y:40,scale:.9},{y:0,scale:1,duration:1.1,ease:'back.out(1.7)'},'-=.8'))};
 return <section id="invitation" className="paper py-16 px-6 text-center"><h2 className="script text-4xl mb-6">Our invitation</h2>
 <div ref={ref} className="relative h-[560px]" style={{perspective:1200}}>
  <div className="letter absolute inset-0 shadow-xl"><Letter/></div>
  {['fl left-0 origin-left','fr right-0 origin-right'].map((c,i)=><div key={c} className={`absolute inset-y-0 w-1/2 curtain overflow-hidden shadow-2xl ${open?'pointer-events-none':''} ${c}`}><Flowers className={i?'bottom-0 right-0 -scale-100':'top-0 left-0'}/></div>)}
  <div className="rl absolute left-0 w-1/2 top-1/2 h-5 bg-[#6b1f58]"/><div className="rr absolute right-0 w-1/2 top-1/2 h-5 bg-[#6b1f58]"/>
  {<button onClick={go} disabled={open} aria-label="Open invitation" className="seal absolute left-[calc(50%-36px)] top-[calc(50%-26px)] w-[72px] h-[72px] rounded-full bg-[radial-gradient(#f3d98b,#a87a2c)] border-4 border-double border-white/60 shadow-xl text-2xl">ॐ</button>}
 </div></section>}
