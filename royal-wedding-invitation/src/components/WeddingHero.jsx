import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import details from '../data/weddingDetails';
import FloatingPetals from './FloatingPetals';
import { Blessing, DateLine, Names } from './Ornaments';

export default function WeddingHero({ open }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.58], [1, 0]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 50, damping: 20 });
  const y = useSpring(pointerY, { stiffness: 50, damping: 20 });

  function look(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    pointerX.set((event.clientX / window.innerWidth - 0.5) * -14);
    pointerY.set((event.clientY / window.innerHeight - 0.5) * -10);
  }

  return (
    <section id="home" className={'hero' + (open ? ' revealed' : '')} ref={ref} onPointerMove={look}>
      <style>{css}</style>
      <motion.picture className="landscape" style={reduced ? {} : { y: drift }}>
        {details.portraitImage && <source media="(max-aspect-ratio: 1/1)" srcSet={details.portraitImage} />}
        <motion.img src={details.heroImage} alt="A bride and groom looking over the hills of Mussoorie at sunset"
          style={reduced ? {} : { x, y }}
          animate={reduced ? {} : { scale: [1.06, 1.13] }}
          transition={{ duration: 18, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }} />
      </motion.picture>
      <div className="hero-veil" aria-hidden="true" />
      {!reduced && (
        <div className="hero-glow" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} style={{ left: (i * 41) % 99 + '%', width: 2 + (i % 3) * 2, height: 2 + (i % 3) * 2,
              animationDelay: -(i * 1.3) + 's', animationDuration: 9 + (i % 7) + 's' }} />
          ))}
        </div>
      )}
      {open && <FloatingPetals />}
      <motion.div className="hero-copy" style={reduced ? {} : { opacity: fade }}>
        <Blessing full />
        <Names />
        <span className="hero-rule" aria-hidden="true">✦</span>
        <DateLine />
      </motion.div>
      <a className="down-link" href="#invitation">
        Our invitation
        <motion.span className="hero-arrow" animate={reduced ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={18} strokeWidth={1.5} />
        </motion.span>
      </a>
    </section>
  );
}

const css = `
:where(.hero) { position: relative; }
.hero { isolation: isolate; overflow: hidden; }
.hero-veil { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to top, rgba(60, 18, 40, .35), transparent 35%); }
.hero-glow { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.hero-glow::before { content: ''; position: absolute; inset: -30%; background: radial-gradient(circle at 70% 35%, rgba(255, 205, 130, .28), transparent 38%); animation: hero-breathe 8s ease-in-out infinite alternate; }
.hero-glow i { position: absolute; bottom: -10px; border-radius: 50%; background: #ffe2a3; box-shadow: 0 0 9px 2px rgba(255, 205, 120, .8); opacity: 0; animation: hero-rise linear infinite; }
.hero-rule { display: flex; align-items: center; justify-content: center; gap: 12px; margin-block: 8px; color: #c9a24a; font-size: 12px; }
.hero-rule::before, .hero-rule::after { content: ''; width: min(70px, 18vw); height: 1px; background: linear-gradient(90deg, transparent, #c9a24a); }
.hero-rule::after { scale: -1 1; }
.hero.revealed .hero-copy > * { animation: hero-enter 1.4s cubic-bezier(.2, .7, .2, 1) backwards; }
.hero.revealed .hero-copy > :nth-child(2) { animation-delay: .35s; }
.hero.revealed .hero-copy > :nth-child(3) { animation-delay: .6s; }
.hero.revealed .hero-copy > :nth-child(4) { animation-delay: .85s; }
.hero .down-link { min-height: 44px; box-sizing: border-box; padding: 10px 22px; border: 1px solid rgba(232, 207, 143, .75); border-radius: 999px; white-space: nowrap; transition: background-color .3s; }
.hero .down-link:hover, .hero .down-link:focus-visible { background-color: rgba(232, 207, 143, .22); }
.hero-arrow { display: inline-flex; vertical-align: middle; margin-left: 8px; }
@keyframes hero-enter { from { opacity: 0; translate: 0 28px; filter: blur(8px); } }
@keyframes hero-breathe { to { transform: translate(-6%, 4%) scale(1.12); } }
@keyframes hero-rise { 15% { opacity: .9; } 80% { opacity: .35; } 100% { transform: translate(35px, -100vh); opacity: 0; } }
@media (max-width: 600px) {
  .hero .hero-copy { max-width: 100%; box-sizing: border-box; overflow-wrap: break-word; }
  .hero-glow i:nth-child(2n) { display: none; }
}
`;