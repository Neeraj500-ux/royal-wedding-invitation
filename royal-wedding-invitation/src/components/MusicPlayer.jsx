import {useRef,useState,useEffect} from 'react';import {Play,Pause} from 'lucide-react';import d from '../data/weddingDetails';
export default function MusicPlayer({started}){const a=useRef();const[on,set]=useState(false);
 const play=()=>a.current.play().catch(()=>{});
 useEffect(()=>{if(started)play()},[started]);
 return <><audio ref={a} src={d.music} loop onPlay={()=>set(true)} onPause={()=>set(false)}/>
 <button aria-label={on?'Pause music':'Play music'} onClick={()=>on?a.current.pause():play()} className="fixed z-40 bottom-[max(16px,env(safe-area-inset-bottom))] left-[max(16px,calc(50% - 199px))] p-3 rounded-full bg-white/85 shadow-lg">{on?<Pause size={18}/>:<Play size={18}/>}</button></>}
