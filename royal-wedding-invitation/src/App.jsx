import {useState,useEffect,useRef} from 'react';import Lenis from 'lenis';import {AnimatePresence,MotionConfig} from 'framer-motion';
import OpeningScreen from './components/OpeningScreen';import CurtainReveal from './components/CurtainReveal';import WeddingHero from './components/WeddingHero';
import InvitationEnvelope from './components/InvitationEnvelope';import SaveTheDate from './components/SaveTheDate';import Celebrations from './components/Celebrations';
import MusicPlayer from './components/MusicPlayer';import Navigation from './components/Navigation';import reduced from './hooks/useReducedMotion';
export default function App(){const[started,setStarted]=useState(false),[untied,setUntied]=useState(false),[done,setDone]=useState(false);const lenis=useRef();
 useEffect(()=>{if(reduced())return;const l=new Lenis({anchors:true});lenis.current=l;let id;const raf=t=>{l.raf(t);id=requestAnimationFrame(raf)};id=requestAnimationFrame(raf);return()=>{cancelAnimationFrame(id);l.destroy()}},[]);
 useEffect(()=>{document.documentElement.style.overflow=done?'':'hidden';done?lenis.current?.start():lenis.current?.stop()},[done]);
 const go=h=>lenis.current?lenis.current.scrollTo(h):document.querySelector(h).scrollIntoView();
 return <MotionConfig reducedMotion="user"><main className="col"><WeddingHero open={done}/><InvitationEnvelope/><SaveTheDate/><Celebrations/></main>
 {!done&&<CurtainReveal lift={untied} onDone={()=>setDone(true)}/>}
 <AnimatePresence>{!untied&&<OpeningScreen onStart={()=>setStarted(true)} onDone={()=>setUntied(true)}/>}</AnimatePresence>
 <MusicPlayer started={started}/>{done&&<Navigation go={go}/>}</MotionConfig>}
