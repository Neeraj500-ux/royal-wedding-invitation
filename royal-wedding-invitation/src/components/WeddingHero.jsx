import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion, useMotionValue, useSpring, useInView } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import details from '../data/weddingDetails';
import FloatingPetals from './FloatingPetals';
import { Blessing, DateLine, Names } from './Ornaments';

export default function WeddingHero({ open }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref);
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.58], [1, 0]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 50, damping: 20 });
  const y = useSpring(pointerY, { stiffness: 50, damping: 20 });

  // A cached image can finish before React attaches onLoad.
  const checkImage = useCallback(node => {
    if (node?.complete) setLoaded(true);
  }, []);

  function look(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    pointerX.set((event.clientX / window.innerWidth - 0.5) * -14);
    pointerY.set((event.clientY / window.innerHeight - 0.5) * -10);
  }

  function rest() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const classes = 'hero' + (open ? ' revealed' : '') + (loaded ? ' loaded' : '') + (visible ? '' : ' paused');

  return (
    <section id="home" className={classes} ref={ref} onPointerMove={look} onPointerLeave={rest}>
      <style>{css}</style>
      <motion.picture className="landscape" style={reduced ? {} : { y: drift }}>
        {details.portraitImage && <source media="(max-aspect-ratio: 1/1)" srcSet={details.portraitImage} />}
        <motion.img ref={checkImage} src={details.heroImage} alt="A bride and groom looking over the hills of Mussoorie at sunset"
          onLoad={() => setLoaded(true)} onError={() => setLoaded(true)}
          style={reduced ? {} : { x, y }}
          animate={reduced || !visible ? {} : { scale: [1.06, 1.13] }}
          transition={{ duration: 18, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }} />
      </motion.picture>
      <div className="hero-veil" aria-hidden="true" />
      {!reduced && (
        <div className="hero-glow" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <i key={i} style={{ left: (i * 41) % 99 + '%', width: 2 + (i % 3) * 2, height: 2 + (i % 3) * 2,
              animationDelay: -(i * 1.3) + 's', animationDuration: 9 + (i % 7) + 's' }} />
          ))}
        </div>
      )}
      <div className="hero-frame" aria-hidden="true" />
      {open && <FloatingPetals />}
      <motion.div className="hero-copy" style={reduced ? {} : { opacity: fade }}>
        <Blessing full />
        <Names />
        <span className="hero-rule" aria-hidden="true"><b>✦</b></span>
        <DateLine />
      </motion.div>
      <a className="down-link" href="#invitation">
        Our invitation
        <motion.span className="hero-arrow" animate={reduced || !visible ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={18} strokeWidth={1.5} />
        </motion.span>
      </a>
      <AnimatePresence>
        {!loaded && (
          <motion.div className="hero-loader" role="status" aria-label="Loading photograph"
            exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.8 }}>
            <span aria-hidden="true">✦</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

const css = `
:where(.hero) { position: relative; }
.hero { isolation: isolate; overflow: hidden; }
.hero .landscape img { opacity: 0; transition: opacity 1.4s ease; }
.hero.loaded .landscape img { opacity: 1; }
.hero-loader { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; pointer-events: none; background: #3c1228; }
.hero-loader span { display: grid; place-items: center; width: 64px; height: 64px; color: #e8cf8f; position: relative; animation: hero-pulse 1.6s ease-in-out infinite; }
.hero-loader span::before { content: ''; position: absolute; inset: 0; border-radius: 50%; border: 1px solid rgba(232, 207, 143, .25); border-top-color: #e8cf8f; animation: hero-spin 1.3s linear infinite; }
.hero-veil { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to top, rgba(60, 18, 40, .55), transparent 42%), radial-gradient(ellipse at center, transparent 55%, rgba(40, 10, 28, .3)); }
.hero-frame { position: absolute; inset: clamp(10px, 2vw, 24px); pointer-events: none; border: 1px solid rgba(232, 207, 143, .45); border-radius: 999px 999px 14px 14px / 180px 180px 14px 14px; opacity: 0; transition: opacity 1.6s ease .8s, scale 2s cubic-bezier(.2, .7, .2, 1) .8s; scale: 1.03; }
.hero.revealed.loaded .hero-frame { opacity: 1; scale: 1; }
.hero-glow { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.hero-glow::before { content: ''; position: absolute; inset: -30%; background: radial-gradient(circle at 70% 35%, rgba(255, 205, 130, .28), transparent 38%); animation: hero-breathe 8s ease-in-out infinite alternate; }
.hero-glow i { position: absolute; bottom: -10px; border-radius: 50%; background: #ffe2a3; box-shadow: 0 0 9px 2px rgba(255, 205, 120, .8); opacity: 0; animation: hero-rise linear infinite; }
.hero-rule { display: flex; align-items: center; justify-content: center; gap: 12px; margin-block: 8px; color: #c9a24a; font-size: 12px; }
.hero-rule b { display: inline-block; font-weight: 400; animation: hero-spin 12s linear infinite; }
.hero-rule::before, .hero-rule::after { content: ''; width: min(70px, 18vw); height: 1px; background: linear-gradient(90deg, transparent, #c9a24a); }
.hero-rule::after { scale: -1 1; }
.hero.revealed.loaded .hero-copy > * { animation: hero-enter 1.4s cubic-bezier(.2, .7, .2, 1) backwards; }
.hero.revealed.loaded .hero-copy > :nth-child(2) { animation-delay: .35s; }
.hero.revealed.loaded .hero-copy > :nth-child(3) { animation-delay: .6s; }
.hero.revealed.loaded .hero-copy > :nth-child(4) { animation-delay: .85s; }
.hero .down-link { min-height: 44px; box-sizing: border-box; padding: 10px 22px; border: 1px solid rgba(232, 207, 143, .75); border-radius: 999px; white-space: nowrap; transition: background-color .3s, box-shadow .3s; }
.hero .down-link:hover, .hero .down-link:focus-visible { background-color: rgba(232, 207, 143, .22); box-shadow: 0 0 24px rgba(232, 207, 143, .45); }
.hero-arrow { display: inline-flex; vertical-align: middle; margin-left: 8px; }
.hero.paused *, .hero.paused *::before { animation-play-state: paused !important; }
@keyframes hero-enter { from { opacity: 0; translate: 0 28px; filter: blur(6px); } }
@keyframes hero-breathe { to { transform: translate(-6%, 4%) scale(1.12); } }
@keyframes hero-rise { 15% { opacity: .9; } 80% { opacity: .35; } 100% { transform: translate(35px, -100vh); opacity: 0; } }
@keyframes hero-spin { to { rotate: 360deg; } }
@keyframes hero-pulse { 50% { scale: 1.12; } }
@media (max-width: 600px) {
  .hero .hero-copy { max-width: 100%; box-sizing: border-box; overflow-wrap: break-word; }
  .hero-glow i:nth-child(2n) { display: none; }
  .hero-frame { border-radius: 999px 999px 12px 12px / 110px 110px 12px 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .hero *, .hero *::before { animation: none !important; transition: none !important; }
}
`;