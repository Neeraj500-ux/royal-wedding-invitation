import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin, RotateCcw } from 'lucide-react';
import details from '../data/weddingDetails';
import { reveal } from '../animations/reveal';
import { DateLine, Divider, Names } from './Ornaments';

const { events } = details;

// Decorative background. CSS moves only transform and opacity, and pauses off screen.
function Ambient({ petals = 10, motes = 18 }) {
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
    </div>
  );
}

export default function Celebrations({ onReplay }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState({});
  const start = useRef(null);
  const reduced = useReducedMotion();

  function step(direction) {
    setActive(index => (index + direction + events.length) % events.length);
  }

  function swipe(event) {
    if (start.current == null) return;
    const delta = event.clientX - start.current;
    if (Math.abs(delta) > 45) step(delta > 0 ? -1 : 1);
    start.current = null;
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
        </motion.div>
        <div className="program">
          <motion.div className="gallery" {...reveal}>
            <div className={'arch' + (loaded[active] ? '' : ' loading')} tabIndex={0} role="group"
              aria-label="Celebration photographs" onKeyDown={keys}
              onPointerDown={event => {
                start.current = event.clientX;
                event.currentTarget.setPointerCapture(event.pointerId);
              }} onPointerUp={swipe} onPointerCancel={() => { start.current = null; }}>
              {events.map((event, i) => (
                <img key={event.name} className={active === i ? 'current' : ''} src={event.image}
                  alt="" loading="lazy" draggable="false"
                  ref={node => { if (node?.complete && node.naturalWidth) markLoaded(i); }}
                  onLoad={() => markLoaded(i)} onError={() => markLoaded(i)} />
              ))}
              <p aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={active} initial={reduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.28 }}>
                    {events[active].name}
                  </motion.span>
                </AnimatePresence>
              </p>
            </div>
            <div className="gallery-controls">
              <button onClick={() => step(-1)} aria-label="Previous celebration"><ArrowLeft size={19} /></button>
              <span>{String(active + 1).padStart(2, '0')} <i /> {String(events.length).padStart(2, '0')}</span>
              <button onClick={() => step(1)} aria-label="Next celebration"><ArrowRight size={19} /></button>
            </div>
            <div className="gallery-progress" aria-hidden="true">
              <motion.b animate={{ scaleX: (active + 1) / events.length }} initial={false}
                transition={{ duration: reduced ? 0 : 0.6, ease: [0.2, 0.7, 0.2, 1] }} />
            </div>
          </motion.div>
          <motion.div {...reveal} className="agenda">
            {events.map((event, index) => (
              <motion.button key={event.name} onClick={() => setActive(index)} aria-pressed={active === index}
                onPointerMove={spotlight}
                initial={reduced ? false : { opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} whileTap={reduced ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}>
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
        <Ambient petals={6} motes={10} />
        <motion.div {...reveal}>
          <Names as="p" />
          <DateLine />
          <button className="text-link" onClick={onReplay}><RotateCcw size={15} /> Replay opening</button>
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
.ambient .petal { animation: amb-fall linear infinite; }
.ambient .petal i { top: -20px; width: 11px; height: 16px; border-radius: 100% 0 100% 0; background: linear-gradient(135deg, #ffc46b, #d9577f); opacity: .65; animation: amb-sway 4s ease-in-out infinite alternate; }
.ambient.paused *, .ambient.paused *::before { animation-play-state: paused; }
@keyframes amb-drift { to { transform: translate(18%, 12%) scale(1.18); } }
@keyframes amb-turn { to { rotate: 360deg; } }
@keyframes amb-rise { from { transform: translateY(0); opacity: 0; } 15%, 75% { opacity: 1; } to { transform: translateY(-100%); opacity: 0; } }
@keyframes amb-fall { from { transform: translateY(0); } to { transform: translateY(calc(100% + 40px)); } }
@keyframes amb-twinkle { from { opacity: .25; } to { opacity: .9; } }
@keyframes amb-sway { from { transform: translateX(-24px) rotate(-35deg); } to { transform: translateX(24px) rotate(70deg) rotateY(55deg); } }
@media (max-width: 600px) {
  .ambient .mote:nth-of-type(2n), .ambient .petal:nth-of-type(3n) { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ambient .mote, .ambient .petal { display: none; }
  .ambient * { animation: none !important; }
}
.events .program > * { min-width: 0; }
.events .arch { position: relative; overflow: hidden; isolation: isolate; aspect-ratio: 4 / 5; width: 100%; border-radius: 999px 999px 18px 18px; touch-action: pan-y; user-select: none; cursor: grab; box-shadow: 0 0 0 1px #c9a24a, 0 24px 50px -24px rgba(60, 18, 40, .55); animation: arch-glow 4s ease-in-out infinite; }
.events .arch:active { cursor: grabbing; }
.events .arch img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; scale: 1.12; transition: opacity .9s ease, scale 1.8s cubic-bezier(.2, .7, .2, 1); }
.events .arch img.current { opacity: 1; scale: 1; animation: ken-burns 9s ease-in-out infinite alternate; }
.events .arch::after { content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(to top, rgba(60, 18, 40, .75), transparent 38%); }
.events .arch.loading::before { content: ''; position: absolute; inset: 0; z-index: 2; background: linear-gradient(110deg, #3c1228 35%, #6a2b4a 50%, #3c1228 65%) 0 0 / 250% 100%; animation: event-shimmer 1.4s linear infinite; }
.events .arch p { position: absolute; z-index: 3; left: 16px; right: 16px; bottom: 18px; margin: 0; text-align: center; color: #fff4df; }
.events .arch p span { display: block; }
.events .gallery-controls button { min-width: 44px; min-height: 44px; border-radius: 50%; transition: background-color .3s, scale .2s; }
.events .gallery-controls button:hover { background-color: rgba(201, 162, 74, .2); }
.events .gallery-controls button:active { scale: .92; }
.events .gallery-progress { height: 2px; margin-top: 12px; background: rgba(201, 162, 74, .25); }
.events .gallery-progress b { display: block; height: 100%; background: #c9a24a; transform-origin: left; }
.events .agenda button { position: relative; isolation: isolate; overflow: hidden; min-height: 76px; }
.events .agenda button::before { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(201, 162, 74, .2), transparent 70%); }
.events .agenda button:hover::before, .events .agenda button:focus-visible::before { opacity: 1; }
.events .agenda-glow { position: absolute; inset: 0; z-index: -1; pointer-events: none; background: linear-gradient(90deg, rgba(201, 162, 74, .22), rgba(201, 162, 74, .05)); box-shadow: inset 3px 0 0 #c9a24a; }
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
@keyframes pin-ring { from { opacity: .9; } to { opacity: 0; transform: scale(1.7); } }
@keyframes pin-bounce { 50% { translate: 0 -5px; } }
.events button:focus-visible, .events .arch:focus-visible, .finale button:focus-visible { outline: 2px solid #c9a24a; outline-offset: 3px; }
.finale .text-link { min-height: 44px; }
.finale .text-link svg { transition: rotate .6s cubic-bezier(.2, .7, .2, 1); }
.finale .text-link:hover svg { rotate: -360deg; }
@keyframes event-shimmer { from { background-position: 100% 0; } to { background-position: -50% 0; } }
@keyframes arch-glow { 50% { box-shadow: 0 0 0 3px #e8c673, 0 0 32px rgba(232, 184, 79, .55); } }
@keyframes ken-burns { to { transform: scale(1.09); } }
@media (max-width: 800px) {
  .events .program { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .events .gallery { width: 100%; max-width: 440px; margin-inline: auto; }
}
@media (prefers-reduced-motion: reduce) {
  .events *, .events *::before, .events *::after, .finale * { animation: none !important; transition: none !important; }
}
`;