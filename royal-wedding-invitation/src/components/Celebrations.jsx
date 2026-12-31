import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Heart, MapPin, Pause, Play, RotateCcw } from 'lucide-react';
import details from '../data/weddingDetails';
import { reveal } from '../animations/reveal';
import { DateLine, Divider, Names } from './Ornaments';

const { events } = details;
const AUTO_DELAY = 5000;
const HEART = '♥\uFE0E'; // \uFE0E: iPhone par emoji na ban jaaye

// Decorative background. CSS moves only transform and opacity, and pauses off screen.
function Ambient({ petals = 10, motes = 14, hearts = 8 }) {
  const ref = useRef(null);
  const visible = useInView(ref);

  return (
    <div className={'ambient' + (visible ? '' : ' paused')} ref={ref} aria-hidden="true">
      <b className="aura aura-rose" />
      <b className="aura aura-gold" />
      <b className="ring ring-left" />
      <b className="ring ring-right" />
      {Array.from({ length: motes }, (_, i) => (
        <span key={'m' + i} className="mote" style={{ left: (i * 37 + 7) % 97 + '%',
          animationDuration: 14 + (i % 6) * 2 + 's', animationDelay: -(i * 2.3) + 's' }}>
          <i style={{ width: 3 + (i % 3) * 2, height: 3 + (i % 3) * 2, animationDelay: -(i * 0.7) + 's' }} />
        </span>
      ))}
      {Array.from({ length: petals }, (_, i) => (
        <span key={'p' + i} className="petal" style={{ left: (i * 53 + 11) % 95 + '%',
          animationDuration: 17 + (i % 5) * 3 + 's', animationDelay: -(i * 3.7) + 's' }}>
          <i style={{ scale: String(0.7 + (i % 3) * 0.25), animationDelay: -(i * 1.1) + 's' }} />
        </span>
      ))}
      {Array.from({ length: hearts }, (_, i) => (
        <span key={'h' + i} className="mote float-heart" style={{ left: (i * 41 + 19) % 93 + '%',
          animationDuration: 16 + (i % 4) * 3 + 's', animationDelay: -(i * 4.1) + 's' }}>
          <i style={{ fontSize: 10 + (i % 3) * 5, animationDelay: -(i * 0.9) + 's' }}>{HEART}</i>
        </span>
      ))}
    </div>
  );
}

// Golden thread that draws itself into a heart.
function HeartThread({ reduced }) {
  return (
    <svg className="heart-thread" viewBox="0 0 240 40" aria-hidden="true">
      <motion.path
        d="M4 22C40 32 70 12 100 22C108 25 116 30 120 34C104 24 100 8 111 6C116 5 120 9 120 13C120 9 124 5 129 6C140 8 136 24 120 34C124 30 132 25 140 22C170 12 200 32 236 22"
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: 'easeInOut' }} />
    </svg>
  );
}

export default function Celebrations({ onReplay }) {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: null });
  const [loaded, setLoaded] = useState({});
  const [playing, setPlaying] = useState(true);
  const [bursts, setBursts] = useState([]);
  const start = useRef(null);
  const burstId = useRef(0);
  const gallery = useRef(null);
  const visible = useInView(gallery, { amount: 0.5 });
  const reduced = useReducedMotion();
  const autoplay = playing && visible && !reduced;

  function show(getIndex) {
    setSlide(slide => {
      const next = (getIndex(slide.active) + events.length) % events.length;
      return next === slide.active ? slide : { active: next, previous: slide.active };
    });
  }

  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(() => show(index => index + 1), AUTO_DELAY);
    return () => clearTimeout(timer);
  }, [autoplay, active]);

  // User ne khud chuna to autoplay band
  function choose(getIndex) {
    setPlaying(false);
    show(getIndex);
  }

  const step = direction => choose(index => index + direction);

  function release(event) {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 45) return step(dx > 0 ? -1 : 1);
    if (Math.hypot(dx, dy) < 10 && !reduced) {
      const box = event.currentTarget.getBoundingClientRect();
      const burst = { id: burstId.current++, x: event.clientX - box.left, y: event.clientY - box.top };
      setBursts(list => [...list.slice(-3), burst]);
    }
  }

  function keys(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function markLoaded(i) {
    setLoaded(state => (state[i] ? state : { ...state, [i]: true }));
  }

  // Lets the soft highlight follow the mouse across an agenda row.
  function spotlight(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', event.clientX - box.left + 'px');
    event.currentTarget.style.setProperty('--my', event.clientY - box.top + 'px');
  }

  return (
    <>
      <style>{css}</style>
      <section id="events" className="events spread" aria-labelledby="event-title">
        <Ambient />
        <motion.div {...reveal}>
          <Divider />
          <h2 id="event-title">The <em>celebrations</em></h2>
          <HeartThread reduced={reduced} />
        </motion.div>
        <div className="program">
          <motion.div ref={gallery} className="gallery" {...reveal}>
            <div className={'arch' + (loaded[active] ? '' : ' loading')} tabIndex={0} role="group"
              aria-label="Celebration photographs" onKeyDown={keys}
              onPointerDown={event => {
                start.current = { x: event.clientX, y: event.clientY };
                event.currentTarget.setPointerCapture(event.pointerId);
              }} onPointerUp={release} onPointerCancel={() => { start.current = null; }}>
              {events.map((event, i) => (
                <img key={event.name} src={event.image} alt="" loading="lazy" draggable="false"
                  className={i === active ? 'current' : i === previous ? 'previous' : ''}
                  ref={node => { if (node?.complete && node.naturalWidth) markLoaded(i); }}
                  onLoad={() => markLoaded(i)} onError={() => markLoaded(i)} />
              ))}
              <p aria-live={autoplay ? 'off' : 'polite'}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={active}
                    initial={reduced ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={reduced ? undefined : { opacity: 0, y: -14, filter: 'blur(6px)' }}
                    transition={{ duration: 0.32 }}>
                    {events[active].name}
                  </motion.span>
                </AnimatePresence>
              </p>
              {bursts.map(burst => (
                <span key={burst.id} className="love-burst" aria-hidden="true"
                  style={{ left: burst.x, top: burst.y }}
                  onAnimationEnd={() => setBursts(list => list.filter(item => item.id !== burst.id))}>
                  {Array.from({ length: 9 }, (_, i) => (
                    <i key={i} style={{ '--x': (i - 4) * 16 + 'px', '--y': -60 - (i % 3) * 34 + 'px' }}>{HEART}</i>
                  ))}
                </span>
              ))}
            </div>
            <div className="gallery-progress" aria-hidden="true">
              {events.map((event, i) => (
                <span key={event.name} className={i < active ? 'done' : ''}>
                  {i === active && (
                    <b key={String(autoplay)} className={autoplay ? 'filling' : ''} />
                  )}
                </span>
              ))}
            </div>
            <div className="gallery-controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous celebration"><ArrowLeft size={19} /></button>
              <span>{String(active + 1).padStart(2, '0')} <i /> {String(events.length).padStart(2, '0')}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next celebration"><ArrowRight size={19} /></button>
              {!reduced && (
                <button type="button" onClick={() => setPlaying(value => !value)}
                  aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
                  {playing ? <Pause size={17} /> : <Play size={17} />}
                </button>
              )}
            </div>
          </motion.div>
          <motion.div {...reveal} className="agenda">
            {events.map((event, index) => (
              <motion.button type="button" key={event.name} onClick={() => choose(() => index)}
                aria-pressed={active === index} onPointerMove={spotlight}
                initial={reduced ? false : { opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} whileTap={reduced ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}>
                <span className="thread-heart" aria-hidden="true">
                  <Heart size={14} fill="currentColor" />
                </span>
                {active === index && (
                  <motion.i className="agenda-glow" layoutId="agenda-glow" aria-hidden="true"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30 }} />
                )}
                <span className="agenda-date">{event.date.split(' ')[0]}<small>{event.date.split(' ')[1]}</small></span>
                <span className="event-info">
                  <span>{event.name}</span>
                  <small>{event.time} <span aria-hidden="true">·</span> {event.venue}</small>
                </span>
                <ArrowRight className="agenda-arrow" size={19} />
              </motion.button>
            ))}
          </motion.div>
        </div>
        <motion.div className="location" {...reveal}>
          <motion.a className="location-btn" target="_blank" rel="noopener noreferrer"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(events[active].mapQuery || events[active].venue)}`}
            aria-label={`Open ${events[active].venue} in Google Maps`}
            whileHover={reduced ? undefined : { scale: 1.05, y: -3 }}
            whileTap={reduced ? undefined : { scale: 0.95 }}>
            <span className="location-pin" aria-hidden="true"><MapPin size={20} /></span>
            <span className="location-text">
              View location
              <motion.small key={active} initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}>
                {events[active].venue}
              </motion.small>
            </span>
          </motion.a>
        </motion.div>
      </section>
      <footer className="finale">
        <Ambient petals={6} motes={8} hearts={10} />
        <motion.div {...reveal}>
          <span className="finale-heart" aria-hidden="true"><Heart size={34} fill="currentColor" /></span>
          <Names as="p" />
          <DateLine />
          <HeartThread reduced={reduced} />
          <button type="button" className="text-link" onClick={onReplay}><RotateCcw size={15} /> Replay opening</button>
        </motion.div>
      </footer>
    </>
  );
}

const css = `
.events, .finale { position: relative; isolation: isolate; overflow: clip; }
.ambient { position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; -webkit-mask-image: linear-gradient(transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(transparent, #000 10%, #000 90%, transparent); }
.ambient b, .ambient span, .ambient i { position: absolute; display: block; }
.ambient .aura { width: max(70%, 320px); aspect-ratio: 1; border-radius: 50%; animation: amb-drift 18s ease-in-out infinite alternate; }
.ambient .aura-rose { top: -10%; left: -30%; background: radial-gradient(closest-side, rgba(190, 70, 120, .22), transparent); }
.ambient .aura-gold { bottom: -10%; right: -30%; background: radial-gradient(closest-side, rgba(255, 190, 90, .28), transparent); animation-delay: -9s; }
.ambient .ring { width: clamp(220px, 40vw, 460px); aspect-ratio: 1; border-radius: 50%; border: 1px dashed rgba(201, 162, 74, .35); animation: amb-turn 80s linear infinite; }
.ambient .ring::before, .ambient .ring::after { content: ''; position: absolute; border-radius: 50%; }
.ambient .ring::before { inset: 9%; border: 6px dotted rgba(201, 162, 74, .22); }
.ambient .ring::after { inset: 22%; border: 1px solid rgba(201, 162, 74, .28); }
.ambient .ring-left { left: -140px; top: 8%; }
.ambient .ring-right { right: -150px; bottom: 4%; animation-direction: reverse; }
.ambient .mote, .ambient .petal { top: 0; width: 0; height: 100%; }
.ambient .mote { animation: amb-rise linear infinite; }
.ambient .mote i { bottom: 0; border-radius: 50%; background: #e8b84f; box-shadow: 0 0 10px 3px rgba(232, 184, 79, .55); animation: amb-twinkle 3s ease-in-out infinite alternate; }
.ambient .float-heart i { background: none; box-shadow: none; border-radius: 0; font-style: normal; line-height: 1; color: #c4507a; }
.ambient .petal { animation: amb-fall linear infinite; }
.ambient .petal i { top: -20px; width: 11px; height: 16px; border-radius: 100% 0 100% 0; background: linear-gradient(135deg, #ffc46b, #d9577f); opacity: .65; animation: amb-sway 4s ease-in-out infinite alternate; }
.ambient.paused *, .ambient.paused *::before { animation-play-state: paused; }
@keyframes amb-drift { to { transform: translate(18%, 12%) scale(1.18); } }
@keyframes amb-turn { to { rotate: 360deg; } }
@keyframes amb-rise { from { transform: translateY(0); opacity: 0; } 15%, 75% { opacity: 1; } to { transform: translateY(-100%); opacity: 0; } }
@keyframes amb-fall { from { transform: translateY(0); } to { transform: translateY(calc(100% + 40px)); } }
@keyframes amb-twinkle { from { opacity: .25; } to { opacity: .9; } }
@keyframes amb-sway { from { transform: translateX(-24px) rotate(-35deg); } to { transform: translateX(24px) rotate(70deg) rotateY(55deg); } }

.heart-thread { display: block; width: min(240px, 70%); height: auto; margin: 4px auto 0; overflow: visible; }
.heart-thread path { fill: none; stroke: #c9a24a; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.events .program > * { min-width: 0; }
.events .arch { position: relative; overflow: hidden; isolation: isolate; aspect-ratio: 4 / 5; width: 100%; border-radius: 999px 999px 18px 18px; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; cursor: pointer; box-shadow: 0 0 0 1px #c9a24a, 0 24px 50px -24px rgba(60, 18, 40, .55); animation: arch-glow 4s ease-in-out infinite; }
.events .arch img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; }
.events .arch img.previous { opacity: 1; z-index: 1; transform: scale(1.04); }
.events .arch img.current { opacity: 1; z-index: 2; animation: photo-bloom 1.2s cubic-bezier(.6, 0, .2, 1) both, ken-burns 9s ease-in-out infinite alternate; }
.events .arch::after { content: ''; position: absolute; inset: 0; z-index: 3; pointer-events: none; border-radius: inherit; border: 1px solid rgba(255, 232, 180, .65); margin: 9px; box-shadow: 0 0 0 10px transparent; background: linear-gradient(to top, rgba(60, 18, 40, .75), transparent 40%); }
.events .arch.loading::before { content: ''; position: absolute; inset: 0; z-index: 4; background: linear-gradient(110deg, #3c1228 35%, #6a2b4a 50%, #3c1228 65%) 0 0 / 250% 100%; animation: event-shimmer 1.4s linear infinite; }
.events .arch p { position: absolute; z-index: 5; left: 16px; right: 16px; bottom: 24px; margin: 0; text-align: center; color: #fff4df; text-shadow: 0 2px 10px rgba(40, 8, 24, .7); }
.events .arch p span { display: block; }

.events .love-burst { position: absolute; z-index: 6; pointer-events: none; }
.events .love-burst i { position: absolute; margin: -12px; font-style: normal; font-size: 24px; line-height: 1; color: #ff8fb3; text-shadow: 0 0 10px rgba(255, 255, 255, .7); animation: love-fly 1.1s ease-out forwards; }
.events .love-burst i:nth-child(even) { color: #f6dc8b; font-size: 17px; }

.events .gallery-progress { display: flex; gap: 6px; margin-top: 14px; }
.events .gallery-progress span { flex: 1; height: 3px; border-radius: 3px; overflow: hidden; background: rgba(201, 162, 74, .25); }
.events .gallery-progress span.done { background: #c9a24a; }
.events .gallery-progress b { display: block; height: 100%; background: #c9a24a; transform-origin: left; }
.events .gallery-progress b.filling { animation: fill-bar ${AUTO_DELAY}ms linear both; }
.events .gallery-controls button { min-width: 44px; min-height: 44px; border-radius: 50%; transition: background-color .3s, scale .2s; }
.events .gallery-controls button:hover { background-color: rgba(201, 162, 74, .2); }
.events .gallery-controls button:active { scale: .92; }

.events .agenda { position: relative; padding-left: 34px; }
.events .agenda::before { content: ''; position: absolute; left: 12px; top: 20px; bottom: 20px; width: 1px; background: linear-gradient(transparent, #c9a24a 12%, #c9a24a 88%, transparent); }
.events .agenda button { position: relative; isolation: isolate; overflow: visible; min-height: 76px; }
.events .thread-heart { position: absolute; left: -34px; top: 50%; translate: 0 -50%; display: grid; place-items: center; width: 25px; height: 25px; border-radius: 50%; border: 1px solid #c9a24a; background: #fff4f8; color: #d8a9bd; transition: color .3s, box-shadow .3s; }
.events .agenda button[aria-pressed="true"] .thread-heart { color: #9b2f5c; box-shadow: 0 0 0 5px rgba(201, 162, 74, .22); }
.events .agenda button[aria-pressed="true"] .thread-heart svg { animation: heartbeat 1.4s ease-in-out infinite; }
.events .agenda button::before { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(201, 162, 74, .2), transparent 70%); }
.events .agenda button:hover::before, .events .agenda button:focus-visible::before { opacity: 1; }
.events .agenda-glow { position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: 12px; background: linear-gradient(90deg, rgba(201, 162, 74, .22), rgba(196, 80, 122, .07)); box-shadow: inset 3px 0 0 #c9a24a; }
.events .agenda-arrow { flex-shrink: 0; transition: translate .3s; }
.events .agenda button:hover .agenda-arrow, .events .agenda button[aria-pressed="true"] .agenda-arrow { translate: 5px 0; }
.events .event-info { min-width: 0; overflow-wrap: anywhere; }

.events .location { display: flex; justify-content: center; margin-top: 40px; padding: 0 16px; }
.events .location-btn { display: inline-flex; align-items: center; gap: 14px; box-sizing: border-box; max-width: 100%; min-height: 60px; padding: 8px 28px 8px 10px; border: 1px solid #c9a24a; border-radius: 999px; color: #fff4df; text-align: left; text-decoration: none; background: linear-gradient(110deg, #5a1230 40%, #9b3b62 50%, #5a1230 60%) 0 0 / 250% 100%; box-shadow: 0 16px 30px -12px rgba(60, 18, 40, .6); animation: event-shimmer 3.5s linear infinite; }
.events .location-btn:focus-visible { outline: 2px solid #c9a24a; outline-offset: 3px; }
.events .location-pin { position: relative; flex-shrink: 0; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #f6dc8b; color: #5a1230; }
.events .location-pin::after { content: ''; position: absolute; inset: 0; border: 2px solid #f6dc8b; border-radius: 50%; animation: pin-ring 1.8s ease-out infinite; }
.events .location-pin svg { animation: pin-bounce 1.2s ease-in-out infinite; }
.events .location-text { min-width: 0; overflow-wrap: anywhere; }
.events .location-text small { display: block; opacity: .8; }

.finale-heart { display: inline-block; color: #c4507a; filter: drop-shadow(0 0 12px rgba(196, 80, 122, .5)); animation: heartbeat 1.4s ease-in-out infinite; }
.events button:focus-visible, .events .arch:focus-visible, .finale button:focus-visible { outline: 2px solid #c9a24a; outline-offset: 3px; }
.finale .text-link { min-height: 44px; }
.finale .text-link svg { transition: rotate .6s cubic-bezier(.2, .7, .2, 1); }
.finale .text-link:hover svg { rotate: -360deg; }

@keyframes photo-bloom { from { clip-path: circle(0% at 50% 75%); } to { clip-path: circle(130% at 50% 75%); } }
@keyframes ken-burns { to { transform: scale(1.09); } }
@keyframes fill-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes love-fly { from { translate: 0 0; scale: .4; opacity: 1; } to { translate: var(--x) var(--y); scale: 1.2; opacity: 0; } }
@keyframes heartbeat { 0%, 40%, 100% { scale: 1; } 15% { scale: 1.25; } 28% { scale: 1.05; } }
@keyframes event-shimmer { from { background-position: 100% 0; } to { background-position: -50% 0; } }
@keyframes arch-glow { 50% { box-shadow: 0 0 0 3px #e8c673, 0 0 32px rgba(232, 184, 79, .55); } }
@keyframes pin-ring { from { opacity: .9; } to { opacity: 0; transform: scale(1.7); } }
@keyframes pin-bounce { 50% { translate: 0 -5px; } }

@media (max-width: 800px) {
  .events .program { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .events .gallery { width: 100%; max-width: 440px; margin-inline: auto; }
  .events .agenda { width: 100%; max-width: 520px; margin-inline: auto; box-sizing: border-box; }
}
@media (max-width: 600px) {
  .ambient .mote:nth-of-type(2n), .ambient .petal:nth-of-type(3n) { display: none; }
  .events .gallery { max-width: 360px; }
  .events .agenda { padding-left: 30px; }
  .events .agenda::before { left: 10px; }
  .events .thread-heart { left: -30px; width: 21px; height: 21px; }
  .events .agenda button { width: 100%; box-sizing: border-box; gap: 12px; padding: 12px 8px 12px 10px; margin-bottom: 8px; text-align: left; border: 1px solid rgba(201, 162, 74, .35); border-radius: 14px; background: rgba(255, 248, 252, .55); }
  .events .location-btn { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  .ambient .mote, .ambient .petal { display: none; }
  .ambient *, .events *, .events *::before, .events *::after, .finale * { animation: none !important; transition: none !important; }
}
`;