import {useState} from 'react';import {Menu,X} from 'lucide-react';import {AnimatePresence,motion} from 'framer-motion';
export default function Navigation({go}){const[o,set]=useState(false);
 return <div className="fixed z-40 bottom-[max(16px,env(safe-area-inset-bottom))] right-[max(16px,calc(50% - 199px))] flex flex-col items-end gap-2">
 <AnimatePresence>{o&&<motion.nav initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} className="bg-white/95 rounded-2xl shadow-xl p-3 flex flex-col text-lg">
 {[['home','Home'],['invitation','Invitation'],['date','Save the date'],['events','Celebrations']].map(([i,l])=><button key={i} className="px-4 py-1 text-left" onClick={()=>{go('#'+i);set(false)}}>{l}</button>)}</motion.nav>}</AnimatePresence>
 <button aria-label="Menu" aria-expanded={o} onClick={()=>set(!o)} className="p-3 rounded-full bg-white/85 shadow-lg">{o?<X size={18}/>:<Menu size={18}/>}</button></div>}
