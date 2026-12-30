import {motion,useScroll,useTransform} from 'framer-motion';import d from '../data/weddingDetails';import Flowers from './Flowers';import FloatingPetals from './FloatingPetals';
const Person=({x,c,bride})=><g transform={`translate(${x})`}><path d={bride?'M-18 70Q0 55 18 70L14 130L65 290Q0 310 -65 290L-14 130Z':'M-25 65Q0 50 25 65L36 230H14L8 290H-8L-14 230H-36Z'} fill={c} stroke="#d8b25e" strokeWidth="4"/><circle cy="38" r="20" fill="#3b1c28"/><path d={bride?'M-24 35Q0-5 24 35L30 130Q0 150-30 130Z':'M-22 30Q0-8 22 30Z'} fill={bride?'#c47aa9cc':'#d9b06a'}/></g>;
export default function WeddingHero({open}){const {scrollY}=useScroll();const y=useTransform(scrollY,[0,800],[0,140]);
 const lines=['ॐ',d.bride,'&',d.groom,`${d.dateText}, ${d.place}`];
 return <section id="home" className="relative h-[100dvh] overflow-hidden text-center bg-gradient-to-b from-[#dfc4ea] via-[#f7d3d8] to-[#8f9a7b]">
 <motion.div style={{y}} className="absolute inset-0">{d.heroImage?<img src={d.heroImage} alt="" className="w-full h-full object-cover"/>:
 <motion.svg animate={{scale:open?1.06:1}} transition={{duration:12}} viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" className="absolute bottom-0 w-full h-[65%]">
 <path d="M0 190L90 90L160 170L260 60L400 180V500H0Z" fill="#b399bd"/><path d="M0 240Q130 160 250 240T400 220V500H0Z" fill="#8f9a7b"/>
 <g fill="none" stroke="#f3dfe6" strokeWidth="14"><path d="M70 370V200Q200 40 330 200V370"/><path d="M70 200Q200 90 330 200" stroke="#c46f9f" strokeDasharray="1 18" strokeLinecap="round" strokeWidth="24"/></g>
 <path d="M140 500L175 340H225L260 500Z" fill="#ead3cc"/><Person x={165} c="#c99a8f"/><g transform="translate(0 8)"><Person x={240} c="#a4528b" bride/></g></motion.svg>}</motion.div>
 <Flowers className="top-0 left-0"/><Flowers className="top-0 right-0 -scale-x-100"/><FloatingPetals/>
 <div className="relative pt-[8dvh]">{lines.map((l,i)=><motion.p key={i} initial={{opacity:0,y:24}} animate={open?{opacity:1,y:0}:{}} transition={{delay:.3+i*.25,duration:.8}} className={i===1||i===3?'script text-5xl':'text-xl'}>{l}</motion.p>)}</div>
 <a href="#invitation" className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/80 rounded-full px-5 py-2 animate-bounce">Our invitation</a></section>}
