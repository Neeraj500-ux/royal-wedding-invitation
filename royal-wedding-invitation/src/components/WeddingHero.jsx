import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion, useMotionValue, useSpring, useInView } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import details from '../data/weddingDetails';
import FloatingPetals from './FloatingPetals';
import { Blessing, DateLine, Names } from './Ornaments';

/* Names ke andar ka "&" badal kar "weds" karta hai */
function WedsNames() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const walker = document.createTreeWalker(ref.current, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue;
      if (!text.includes('&')) continue;
      if (text.trim() === '&') {
        node.nodeValue = 'weds';
        node.parentElement.classList.add('weds');
      } else {
        const [first, ...others] = text.split('&');
        const word = document.createElement('span');
        word.className = 'weds';
        word.textContent = 'weds';
        node.replaceWith(first.trim(), word, others.join('&').trim());
      }
    }
  }, []);

  return (
    <div className="hero-names" ref={ref}>
      <Names />
    </div>
  );
}

export default function WeddingHero({ open }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref);
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.58], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 0.58], [0, -60]);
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
          {/* udti hui lalten */}
          {Array.from({ length: 7 }, (_, i) => (
            <b key={'l' + i} className="lantern" style={{ left: [6, 17, 29, 68, 79, 90, 48][i] + '%',
              scale: String(0.5 + (i % 3) * 0.25), animationDelay: -(i * 4.3) + 's', animationDuration: 22 + (i % 4) * 4 + 's' }} />
          ))}
          {/* chamakte sitare */}
          {Array.from({ length: 12 }, (_, i) => (
            <s key={'s' + i} className="star" style={{ left: (i * 31 + 5) % 94 + '%', top: (i * 17 + 4) % 42 + '%',
              animationDelay: -(i * 0.55) + 's' }} />
          ))}
          <em className="shooting" />
        </div>
      )}
      <div className="hero-frame" aria-hidden="true" />
      {open && <FloatingPetals />}
      <motion.div className="hero-copy" style={reduced ? {} : { opacity: fade, y: lift }}>
        <Blessing full />
        <WedsNames />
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
@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
@property --beam { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
:where(.hero) { position: relative; }
.hero { isolation: isolate; overflow: hidden; min-height: 100vh; min-height: 100svh; }
.hero .landscape img { opacity: 0; transition: opacity 1.4s ease; }
.hero.loaded .landscape img { opacity: 1; }
.hero-loader { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; pointer-events: none; background: #3c1228; }
.hero-loader span { display: grid; place-items: center; width: 64px; height: 64px; color: #e8cf8f; position: relative; animation: hero-pulse 1.6s ease-in-out infinite; }
.hero-loader span::before { content: ''; position: absolute; inset: 0; border-radius: 50%; border: 1px solid rgba(232, 207, 143, .25); border-top-color: #e8cf8f; animation: hero-spin 1.3s linear infinite; }
.hero-veil { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to top, rgba(60, 18, 40, .7), transparent 50%), radial-gradient(ellipse 70% 45% at 50% 40%, rgba(45, 12, 30, .34), transparent 75%), radial-gradient(ellipse at center, transparent 50%, rgba(40, 10, 28, .42)); }
.hero-names { width: 100%; text-align: center; text-shadow: 0 2px 18px rgba(40, 10, 28, .65); }
.hero-names .weds { display: flex; align-items: center; justify-content: center; gap: 14px; margin: .12em auto; font-family: 'Great Vibes', cursive; font-size: clamp(32px, 6vw, 52px); font-style: normal; font-weight: 400; line-height: 1.2; letter-spacing: 0; text-transform: none; color: #f1d99a; }
.hero-names .weds::before, .hero-names .weds::after { content: ''; width: min(64px, 14vw); height: 1px; background: linear-gradient(90deg, transparent, #e8cf8f); }
.hero-names .weds::after { scale: -1 1; }
.hero-frame { position: absolute; inset: clamp(10px, 2vw, 24px); pointer-events: none; border: 1px solid rgba(232, 207, 143, .45); border-radius: 999px 999px 14px 14px / 180px 180px 14px 14px; opacity: 0; transition: opacity 1.6s ease .8s, scale 2s cubic-bezier(.2, .7, .2, 1) .8s; scale: 1.03; }
.hero.revealed.loaded .hero-frame { opacity: 1; scale: 1; }
.hero-frame::after { content: ''; position: absolute; inset: 7px; border: 1px solid rgba(232, 207, 143, .25); border-radius: inherit; }
/* frame par ghoomti roshni */
.hero-frame::before { content: ''; position: absolute; inset: -1px; padding: 2px; border-radius: inherit; background: conic-gradient(from var(--beam), transparent 0 78%, #fff3c4 90%, transparent); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: hero-beam 7s linear infinite; }
.hero-glow { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.hero-glow::before { content: ''; position: absolute; inset: -30%; background: radial-gradient(circle at 70% 35%, rgba(255, 205, 130, .28), transparent 38%); animation: hero-breathe 8s ease-in-out infinite alternate; }
.hero-glow i { position: absolute; bottom: -10px; border-radius: 50%; background: #ffe2a3; box-shadow: 0 0 9px 2px rgba(255, 205, 120, .8); opacity: 0; animation: hero-rise linear infinite; }
.hero-glow .lantern { position: absolute; bottom: -60px; width: 26px; height: 36px; border-radius: 45% 45% 30% 30%; background: radial-gradient(circle at 50% 75%, #fff6c9, #ffb04a 55%, #d9602f); box-shadow: 0 0 24px 8px rgba(255, 160, 70, .5); opacity: 0; animation: hero-lantern linear infinite; }
.hero-glow .star { position: absolute; width: 10px; height: 10px; background: #fff3c4; clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%); animation: hero-twinkle 3.2s ease-in-out infinite; }
.hero-glow .shooting { position: absolute; top: 9%; left: -130px; width: 120px; height: 1.5px; background: linear-gradient(90deg, transparent, #fff3c4); rotate: 18deg; opacity: 0; animation: hero-shoot 9s 3s ease-in infinite; }
.hero-rule { display: flex; align-items: center; justify-content: center; gap: 12px; margin-block: 8px; color: #c9a24a; font-size: 12px; }
.hero-rule b { display: inline-block; font-weight: 400; animation: hero-spin 12s linear infinite; }
.hero-rule::before, .hero-rule::after { content: ''; width: min(70px, 18vw); height: 1px; background: linear-gradient(90deg, transparent, #c9a24a); }
.hero-rule::after { scale: -1 1; }
.hero.revealed.loaded .hero-copy > * { animation: hero-enter 1.4s cubic-bezier(.2, .7, .2, 1) backwards; }
.hero.revealed.loaded .hero-copy > :nth-child(2) { animation: hero-enter 1.4s .35s cubic-bezier(.2, .7, .2, 1) backwards, hero-shine 4s 2s ease-in-out infinite; }
.hero.revealed.loaded .hero-copy > :nth-child(3) { animation-delay: .6s; }
.hero.revealed.loaded .hero-copy > :nth-child(4) { animation-delay: .85s; }
.hero .down-link { min-height: 44px; box-sizing: border-box; padding: 10px 22px; border: 1px solid rgba(232, 207, 143, .75); border-radius: 999px; white-space: nowrap; touch-action: manipulation; transition: background-color .3s; animation: hero-halo 2.4s ease-in-out infinite; }
.hero .down-link:hover, .hero .down-link:focus-visible { background-color: rgba(232, 207, 143, .22); }
.hero-arrow { display: inline-flex; vertical-align: middle; margin-left: 8px; }
.hero.paused *, .hero.paused *::before { animation-play-state: paused !important; }
@keyframes hero-enter { from { opacity: 0; translate: 0 28px; filter: blur(6px); } }
@keyframes hero-breathe { to { transform: translate(-6%, 4%) scale(1.12); } }
@keyframes hero-rise { 15% { opacity: .9; } 80% { opacity: .35; } 100% { transform: translate(35px, -100vh); opacity: 0; } }
@keyframes hero-lantern { 12% { opacity: .9; } 70% { opacity: .6; } 100% { transform: translate(50px, -115vh); opacity: 0; } }
@keyframes hero-twinkle { 0%, 100% { opacity: .1; transform: scale(.5); } 50% { opacity: 1; transform: scale(1.2) rotate(45deg); } }
@keyframes hero-shoot { 0% { translate: 0 0; opacity: 0; } 4% { opacity: 1; } 16%, 100% { translate: 90vw 30vw; opacity: 0; } }
@keyframes hero-beam { to { --beam: 360deg; } }
@keyframes hero-shine { 50% { filter: drop-shadow(0 0 14px rgba(255, 224, 150, .85)); } }
@keyframes hero-halo { 50% { box-shadow: 0 0 22px rgba(232, 207, 143, .65); } }
@keyframes hero-spin { to { rotate: 360deg; } }
@keyframes hero-pulse { 50% { scale: 1.12; } }
/* layout: copy upar, button neeche, dono kabhi overlap nahi honge */
.hero.hero { display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 20px; width: 100%; box-sizing: border-box; padding: clamp(36px, 6vh, 72px) 16px calc(28px + env(safe-area-inset-bottom, 0px)); }
.hero.hero > .landscape { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; }
.hero.hero > .landscape img { width: 100%; height: 100%; object-fit: cover; object-position: center bottom; }
.hero.hero > .hero-copy { position: relative; inset: auto; z-index: 3; width: 100%; max-width: 640px; height: auto; margin: auto; padding: 0; box-sizing: border-box; translate: none; display: flex; flex-direction: column; align-items: center; text-align: center; }
.hero.hero > .down-link { position: relative; inset: auto; z-index: 4; flex: none; display: inline-flex; flex-direction: row; align-items: center; justify-content: center; width: auto; margin: 0; translate: none; transform: none; }
@media (min-width: 601px) and (max-height: 760px) { .hero.hero > .hero-copy { zoom: .8; } }
@media (min-width: 601px) and (max-height: 560px) { .hero.hero > .hero-copy { zoom: .62; } }
@media (max-width: 600px) {
  .hero.hero > .hero-copy { margin: 0 auto auto; padding-inline: 8px; overflow-wrap: break-word; }
  .hero.hero .hero-names, .hero.hero .hero-names > * { max-width: 100%; }
  .hero-glow i:nth-of-type(2n), .hero-glow .lantern:nth-of-type(2n), .hero-glow .star:nth-of-type(3n) { display: none; }
  .hero-glow .lantern { width: 18px; height: 26px; }
  .hero-frame { border-radius: 999px 999px 12px 12px / 110px 110px 12px 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .hero *, .hero *::before { animation: none !important; transition: none !important; }
  .hero-frame::before { display: none; }
  .hero.hero > .hero-copy { transform: none !important; }
}
`;