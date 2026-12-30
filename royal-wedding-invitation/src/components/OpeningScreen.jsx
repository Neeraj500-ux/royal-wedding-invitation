import {motion, useReducedMotion} from 'framer-motion';
import {useEffect, useRef, useState} from 'react';
import d from '../data/weddingDetails';
import Flowers from './Flowers';

const PHOTO = '/couple.jpg'; // put your couple photo in /public
const ease = [0.65, 0, 0.35, 1];
const satin = {fill: 'url(#satin)'};
const line = {fill: 'none', stroke: 'url(#satin)', strokeWidth: 17, strokeLinecap: 'round'};

// stages: 0 wait, 1 untie, 2 ribbon falls, 3 text fades, 4 curtain closes in, 5 curtain lifts, 6 names
const TIMES = [[2, 1400], [3, 2300], [4, 2900], [5, 4500], [6, 6400]];

export default function OpeningScreen({onStart, onDone}) {
  const [stage, setStage] = useState(0);
  const started = useRef(false);
  const timers = useRef([]);
  const reduce = useReducedMotion();
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const pull = () => {
    if (started.current) return;
    started.current = true;
    onStart?.(); // runs inside the tap, so music can play
    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
    if (reduce) { setStage(6); later(() => onDone?.(), 2500); return; }
    setStage(1);
    TIMES.forEach(([s, ms]) => later(() => setStage(s), ms));
    later(() => onDone?.(), 9500);
  };

  const untied = stage >= 1, fallen = stage >= 2;

  const half = side => (
    <motion.g
      animate={fallen ? {x: side * 130, y: 420, rotate: side * 25, opacity: 0} : {x: 0, y: 0, rotate: 0, opacity: 1}}
      transition={{duration: 1.3, ease: 'easeIn'}}>
      <motion.path {...line}
        initial={{d: `M ${200 + side * 230} 90 Q ${200 + side * 110} 100 200 92`}}
        animate={{d: untied
          ? `M ${200 + side * 230} 80 Q ${200 + side * 90} 120 200 165`
          : `M ${200 + side * 230} 90 Q ${200 + side * 110} 100 200 92`}}
        transition={{duration: 1.2, ease}} />
      {/* hanging tail */}
      <motion.path {...satin}
        d={`M 200 95 Q ${200 + side * 30} 135 ${200 + side * 46} 190 L ${200 + side * 30} 180 L ${200 + side * 18} 196 Q ${200 + side * 14} 135 ${200 - side * 6} 100 Z`}
        animate={{y: untied ? 72 : 0, rotate: untied ? -side * 10 : 0}}
        transition={{duration: 1.2, ease}} />
    </motion.g>
  );

  const loop = side => (
    <motion.g style={{originX: side > 0 ? 0 : 1, originY: 0.5}}
      animate={untied ? {scale: 0, rotate: side * 45} : {scale: 1, rotate: 0}}
      transition={{duration: 1.1, ease}}>
      <path {...satin} d={`M 200 90 C ${200 + side * 35} 40 ${200 + side * 100} 25 ${200 + side * 95} 80 C ${200 + side * 100} 140 ${200 + side * 40} 125 200 98 Z`} />
      <path fill="#3d0b31" opacity=".55" d={`M 202 92 C ${200 + side * 40} 70 ${200 + side * 70} 65 ${200 + side * 72} 85 C ${200 + side * 55} 95 ${200 + side * 30} 98 202 96 Z`} />
    </motion.g>
  );

  return (
    <motion.div className="screen z-30 text-center overflow-hidden" exit={{opacity: 0}} transition={{duration: 0.8}}>
      {/* final scene, hidden under the cover */}
      <motion.div className="absolute inset-0 bg-cover bg-bottom"
        style={{backgroundImage: `linear-gradient(#e6cdee 20%, transparent 55%), url(${PHOTO})`, backgroundColor: '#e6cdee'}}
        animate={{scale: stage >= 5 ? 1 : 1.12}} transition={{duration: 4, ease: 'easeOut'}} />
      {stage >= 6 && (
        <motion.div className="absolute inset-x-0 top-[9dvh] text-[#4a1942]"
          initial="a" animate="b" variants={{b: {transition: {staggerChildren: 0.35}}}}>
          {['॥ श्री गणेशाय नमः ॥', d.bride, '&', d.groom, `${d.dateText}, ${d.place}`].map((t, i) => (
            <motion.p key={i} className={i === 1 || i === 3 ? 'script text-5xl' : 'mt-2'}
              variants={{a: {opacity: 0, y: 14}, b: {opacity: 1, y: 0}}} transition={{duration: 0.8}}>{t}</motion.p>
          ))}
        </motion.div>
      )}

      {/* cover */}
      {stage < 5 && (
        <div className="absolute inset-0 text-[#4a1942]"
          style={{background: 'repeating-linear-gradient(0deg,#ffffff14 0 1px,transparent 1px 4px), radial-gradient(circle at 50% 35%,#ead3f2,#b98bc9)'}}>
          <Flowers className="top-0 left-0" /><Flowers className="top-0 right-0 -scale-x-100" />
          <Flowers className="bottom-0 left-0 !w-64 -scale-y-100" /><Flowers className="bottom-0 right-0 !w-64 -scale-100" />
          <motion.div className="relative pt-[13dvh]" animate={{opacity: stage >= 3 ? 0 : 1}} transition={{duration: 0.6}}>
            <p className="text-xl">ॐ<br />शुभ विवाह</p>
            <h1 className="script text-5xl mt-3">{d.bride} &amp; {d.groom}</h1>
            <p className="mt-2">{d.dateText}, {d.place}</p>
          </motion.div>

          <svg viewBox="0 0 400 300" className="absolute inset-x-0 top-[42%] w-full overflow-visible drop-shadow-xl" aria-hidden="true">
            <defs>
              <linearGradient id="satin" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="90" y2="170" spreadMethod="reflect">
                <stop offset="0" stopColor="#4a0f3c" /><stop offset=".55" stopColor="#a8508e" /><stop offset="1" stopColor="#5c1a4b" />
              </linearGradient>
            </defs>
            {half(-1)}{half(1)}
            {loop(-1)}{loop(1)}
            <motion.ellipse cx="200" cy="93" rx="17" ry="21" {...satin}
              animate={{y: untied ? 68 : 0, scale: fallen ? 0 : 1}} transition={{duration: 1, ease}} />
          </svg>

          {/* pearl pull: drag down or tap */}
          <motion.button type="button" aria-label="Pull the pearls to open"
            className="absolute left-1/2 top-[55%] -ml-10 w-20 flex flex-col items-center touch-none"
            drag={stage ? false : 'y'} dragConstraints={{top: 0, bottom: 0}} dragElastic={{top: 0, bottom: 0.6}}
            onDragEnd={(_, i) => i.offset.y > 30 && pull()} onTap={pull} onClick={pull}
            animate={stage ? {y: 260, opacity: 0} : {opacity: 1}} transition={{duration: 1.4, ease: 'easeIn'}}>
            <motion.span className="flex flex-col items-center gap-0.5"
              animate={{rotate: [-4, 4, -4]}} transition={{repeat: Infinity, duration: 2.6, ease: 'easeInOut'}} style={{originY: 0}}>
              {[...Array(5)].map((_, i) => <i key={i} className="block w-2 h-2 rounded-full bg-[#fff6e8] shadow" />)}
              <i className="block w-5 h-6 rounded-b-full bg-[#c9a15a] shadow-md" />
            </motion.span>
            <span className="mt-3 w-48 italic text-base">Pull the pearls</span>
          </motion.button>
        </div>
      )}

      {/* sheer curtain: opens from the centre line, then lifts */}
      {stage >= 4 && (
        <motion.div className="absolute inset-0 pointer-events-none"
          initial={{clipPath: 'inset(0% 50% -20% 50%)', y: '0%'}}
          animate={{clipPath: 'inset(0% 0% -20% 0%)', y: stage >= 5 ? '-125%' : '0%'}}
          transition={{clipPath: {duration: 1.4, ease}, y: {duration: 2.4, ease}}}>
          <div className="absolute inset-0"
            style={{background: 'repeating-linear-gradient(90deg,#dcc0e8 0,#f6e9fa 22px,#cfaedd 48px)'}} />
          <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="absolute top-full left-0 w-full h-24 -mt-px">
            <path d="M0 0H400V70Q300 70 260 40Q200 5 140 40Q100 70 0 70Z" fill="#d9bde6" />
            <path d="M0 70Q100 70 140 40Q200 5 260 40Q300 70 400 70" fill="none" stroke="#b8955a" strokeWidth="7" />
            <path d="M0 76Q100 76 140 48Q200 15 260 48Q300 76 400 76" fill="none" stroke="#b8955a" strokeWidth="4" strokeDasharray="2 7" />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}