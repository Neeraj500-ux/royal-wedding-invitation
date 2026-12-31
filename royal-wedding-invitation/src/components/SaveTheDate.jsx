import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useMotionValue, useSpring, useScroll, useTransform, useMotionTemplate } from 'framer-motion';
import { CalendarPlus, Check } from 'lucide-react';
import details from '../data/weddingDetails';
import { reveal } from '../animations/reveal';
import { Monogram } from './Ornaments';

const [year, month, day] = details.date.split('-').map(Number);
const wedding = new Date(year, month - 1, day);
const first = new Date(year, month - 1, 1);
const cells = [
  ...Array(first.getDay()).fill(''),
  ...Array.from({ length: new Date(year, month, 0).getDate() }, (_, i) => i + 1),
];
const gridVariants = { show: { transition: { staggerChildren: 0.018, delayChildren: 0.2 } } };
const cellVariants = { hide: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };
const HEART = 'M22 39C-13 13 8 -1 22 12C35 -1 57 13 22 39Z';

function calendarFile() {
  const stamp = date => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const start = details.date.replaceAll('-', '');
  // All-day events use a calendar date and an exclusive end date, independent of guest time zone.
  const end = stamp(new Date(Date.UTC(year, month - 1, day + 1))).slice(0, 8);
  const escape = text => text.replace(/[\\,;]/g, '\\$&').replace(/\r?\n/g, '\\n');
  const content = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT',
    'UID:' + start + '-' + details.bride + '-' + details.groom + '@wedding',
    'DTSTAMP:' + stamp(new Date()), 'DTSTART;VALUE=DATE:' + start, 'DTEND;VALUE=DATE:' + end,
    'SUMMARY:' + escape(details.bride + ' weds ' + details.groom),
    'LOCATION:' + escape(details.place), 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
  return URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }));
}

function Countdown() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = wedding.getTime() - now;
  if (left <= 0) {
    const today = new Date(now).toDateString() === wedding.toDateString();
    return <p className="std-note">{today ? 'Today is the day' : 'Happily married'}</p>;
  }
  const units = [
    ['Days', Math.floor(left / 864e5)],
    ['Hours', Math.floor(left / 36e5) % 24],
    ['Minutes', Math.floor(left / 6e4) % 60],
    ['Seconds', Math.floor(left / 1000) % 60],
  ];
  return (
    <div className="std-count" role="timer" aria-label={units[0][1] + ' days to go'}>
      {units.map(([label, value]) => (
        <div key={label} aria-hidden="true">
          <strong>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={value} initial={{ y: '-100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                exit={{ y: '100%', opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                {String(value).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
          </strong>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

// A ring of gold sparks; remounting it (new key) replays the burst.
function Burst() {
  return (
    <span className="std-burst" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const distance = 46 + (i % 3) * 18;
        return (
          <motion.i key={i} initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(angle) * distance, y: Math.sin(angle) * distance, opacity: 0, scale: 0.3 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}>
            {i % 2 ? '✦' : '♥'}
          </motion.i>
        );
      })}
    </span>
  );
}

// Two wedding rings that draw themselves and interlock.
function Rings({ still }) {
  const draw = delay => ({
    initial: still ? false : { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
    transition: { duration: 1.6, delay, ease: 'easeInOut' },
  });
  return (
    <svg className="std-rings" viewBox="0 0 90 44" aria-hidden="true">
      <motion.circle cx="33" cy="22" r="17" {...draw(0.2)} />
      <motion.circle cx="57" cy="22" r="17" {...draw(0.9)} />
    </svg>
  );
}

export default function SaveTheDate() {
  const [saved, setSaved] = useState(false);
  const [burst, setBurst] = useState(0);
  const [love, setLove] = useState(0);
  const [kisses, setKisses] = useState([]);
  const reduced = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 18 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(10);
  const glare = useMotionTemplate`radial-gradient(260px circle at ${glareX}% ${glareY}%, rgba(255,226,160,.35), transparent 70%)`;
  const section = useRef(null);
  const nextKiss = useRef(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  function tilt(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    glareX.set(x * 100);
    glareY.set(y * 100);
    tiltY.set((x - 0.5) * 6);
    tiltX.set((y - 0.5) * -6);
  }

  // Tapping the photograph releases a heart from that spot.
  function sendLove(event) {
    if (reduced) return;
    const box = event.currentTarget.getBoundingClientRect();
    const kiss = { id: ++nextKiss.current, x: event.clientX - box.left, y: event.clientY - box.top };
    setKisses(list => [...list.slice(-7), kiss]);
  }

  function download() {
    const link = document.createElement('a');
    link.href = calendarFile();
    link.download = 'wedding.ics';
    link.click();
    setSaved(true);
    setBurst(n => n + 1);
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);
  }

  return (
    <section ref={section} id="date" className="date-spread spread" aria-labelledby="date-title">
      <style>{css}</style>
      <div className="date-photo" onPointerDown={sendLove}>
        <motion.div className="std-parallax" style={{ y: reduced ? 0 : drift }}>
          <motion.img src="images/mandap.webp" alt="A flower-covered mandap overlooking the hills"
            loading="lazy" initial={reduced ? false : { scale: 1.18 }} whileInView={{ scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 3.2, ease: [0.22, 1, 0.36, 1] }} />
        </motion.div>
        <div className="std-dusk" aria-hidden="true" />
        <motion.p className="std-couple" initial={reduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.5 }}>
          {details.bride} <span>weds</span> {details.groom}
        </motion.p>
        {kisses.map(k => (
          <motion.span key={k.id} className="std-kiss" aria-hidden="true" style={{ left: k.x, top: k.y }}
            initial={{ opacity: 1, scale: 0.3, y: 0 }} animate={{ opacity: 0, scale: 1.8, y: -110 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}>♥</motion.span>
        ))}
      </div>

      <motion.div className="date-content" {...reveal}>
        {!reduced && (
          <div className="std-sky" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} style={{ left: (i * 37 + 3) % 94 + '%', animationDelay: -(i * 1.9) + 's',
                animationDuration: 12 + (i % 5) * 2 + 's', '--size': 7 + (i % 3) * 3 + 'px' }} />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <b key={i} style={{ left: (i * 29 + 6) % 92 + '%', fontSize: 11 + (i % 3) * 5,
                animationDelay: -(i * 2.3) + 's', animationDuration: 11 + (i % 4) * 3 + 's' }}>♥</b>
            ))}
          </div>
        )}
        <Rings still={reduced} />
        <h2 id="date-title">Save the <em>date</em></h2>
        <p className="std-line-text">Two hearts, one promise</p>

        <motion.div className="std-card" style={{ rotateX, rotateY, transformPerspective: 1100 }}
          onPointerMove={tilt} onPointerLeave={() => { tiltX.set(0); tiltY.set(0); glareX.set(50); glareY.set(10); }}>
          {!reduced && <motion.span className="std-glare" aria-hidden="true" style={{ background: glare }} />}
          <div className="std-seal"><Monogram /></div>
          <h3><span className="script">{first.toLocaleString('en', { month: 'long' })}</span><span>{year}</span></h3>
          <motion.div className="std-grid" variants={gridVariants}
            initial={reduced ? false : 'hide'} whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <b key={d} aria-hidden="true">{d}</b>)}
            {cells.map((number, index) => number !== day ? (
              <motion.span key={index} variants={cellVariants} aria-hidden="true">{number}</motion.span>
            ) : (
              <motion.span key={index} className="std-special" variants={cellVariants}>
                <motion.button type="button" className="std-day" onClick={() => setLove(n => n + 1)}
                  aria-label={'Wedding day, ' + wedding.toDateString() + '. Celebrate'}
                  initial={reduced ? false : 'away'} whileInView={reduced ? undefined : 'land'}
                  viewport={{ once: true, amount: 1 }}>
                  <span className="std-ring" /><span className="std-ring std-ring-late" />
                  <motion.span className="std-heart" aria-hidden="true" variants={{
                    away: { x: -130, y: -170, scale: 0.4, rotate: -35, opacity: 0, transition: { duration: 0 } },
                    land: { x: [-130, 70, -18, 0], y: [-170, -100, -35, 0], scale: [0.4, 1.5, 1.25, 1],
                      rotate: [-35, 18, -8, 0], opacity: [0, 1, 1, 1],
                      transition: { duration: 2, delay: 0.5, ease: 'easeInOut' } },
                  }}>
                    <svg viewBox="0 0 44 44">
                      <path className="std-fill" d={HEART} />
                      <path className="std-line" d={HEART} />
                    </svg>
                  </motion.span>
                  <motion.span className="std-num" variants={{
                    away: { color: '#632346', transition: { duration: 0 } },
                    land: { color: '#ffffff', transition: { delay: 2.3, duration: 0.3 } },
                  }}>{number}</motion.span>
                  {love > 0 && !reduced && <Burst key={love} />}
                </motion.button>
              </motion.span>
            ))}
          </motion.div>
          <time dateTime={details.date}>
            {wedding.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </motion.div>

        <Countdown />
        <motion.button type="button" className="primary std-button" onClick={download} aria-live="polite"
          whileHover={reduced ? {} : { y: -3 }} whileTap={{ scale: 0.96 }}>
          {saved ? <><Check size={17} /> Download again</> : <><CalendarPlus size={17} /> Add to calendar</>}
          {burst > 0 && !reduced && <Burst key={burst} />}
        </motion.button>
      </motion.div>
    </section>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
.date-spread { --plum: #632346; --rose: #a83261; --gold: #b8903f; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); width: 100%; min-height: 100svh; overflow: hidden; overflow: clip; }
.date-spread > div { min-width: 0; }
.date-spread .date-content { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: clamp(32px, 5vw, 64px) clamp(14px, 4vw, 40px); box-sizing: border-box; background: radial-gradient(ellipse at 50% 35%, #fffaf5, #f8e3e6); }
.date-content > :not(.std-sky) { position: relative; }
.date-spread h2 { margin: 0; text-align: center; font-size: clamp(2rem, 4.2vw, 3.5rem); line-height: 1.1; color: var(--plum); text-wrap: balance; }
.date-spread h2 em { background: linear-gradient(100deg, var(--rose) 35%, #e0b45c 50%, var(--rose) 65%) 0 0 / 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; padding-inline: .1em; animation: std-sheen 5s ease-in-out infinite; }
.std-line-text { margin: 4px 0 0; font-family: 'Great Vibes', cursive; font-size: 1.7rem; color: var(--rose); text-align: center; }
.std-rings { width: 90px; height: 44px; flex: none; margin-bottom: 8px; fill: none; stroke: var(--gold); stroke-width: 2.5; filter: drop-shadow(0 0 5px rgba(232, 207, 143, .9)); }
.std-sky { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.std-sky i { position: absolute; top: 0; height: 100%; width: var(--size); animation: std-fall linear infinite; }
.std-sky i::before { content: ''; position: absolute; top: -20px; width: var(--size); height: calc(var(--size) * 1.35); border-radius: 100% 0 100% 0; background: linear-gradient(135deg, #f6c9d3, #c65a7e); opacity: .5; animation: std-flutter 3.5s ease-in-out infinite alternate; }
.std-sky b { position: absolute; top: 100%; color: var(--rose); opacity: 0; font-weight: 400; animation: std-float linear infinite; }

.std-card { width: min(100%, 420px); box-sizing: border-box; margin-top: 48px; padding: 50px clamp(10px, 3vw, 30px) 22px; text-align: center; color: var(--plum);
  border: 1px solid transparent; border-radius: 210px 210px 22px 22px;
  background: linear-gradient(175deg, #fffdfb, #fdf1f1) padding-box, linear-gradient(160deg, #e8cf8f, #a87d2f 45%, #f1dfae 70%, #b8903f) border-box;
  box-shadow: 0 34px 60px -34px rgba(99, 35, 70, .55); }
.std-card::before { content: ''; position: absolute; inset: 8px; border: 1px solid rgba(184, 144, 63, .45); border-radius: 200px 200px 15px 15px; pointer-events: none; }
.std-glare { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; }
.std-seal { position: absolute; top: -34px; left: 50%; translate: -50% 0; width: 68px; height: 68px; display: grid; place-items: center; overflow: hidden; border-radius: 50%; background: #fffaf6; border: 1px solid var(--gold); box-shadow: 0 0 0 5px rgba(232, 207, 143, .3); }
.std-seal > * { max-width: 80%; max-height: 80%; }
.std-seal::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(transparent 65%, rgba(232, 207, 143, .75), transparent); mix-blend-mode: multiply; animation: std-halo 5s linear infinite; }
.std-card h3 { display: flex; flex-direction: column; align-items: center; margin: 0 0 18px; font-weight: 400; }
.std-card h3 .script { font-size: clamp(2.6rem, 11vw, 3.6rem); line-height: 1.15; }
.std-card h3 span + span { font-size: 1.05rem; letter-spacing: .25em; color: var(--gold); }

.std-grid { position: relative; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); row-gap: 4px; place-items: center; font-variant-numeric: lining-nums tabular-nums; }
.std-grid b { width: 100%; padding-bottom: 10px; margin-bottom: 6px; border-bottom: 1px solid rgba(184, 144, 63, .35); font-size: .78rem; font-weight: 600; color: var(--rose); }
.std-grid > span { display: grid; place-items: center; height: 40px; font-size: clamp(.95rem, 3.8vw, 1.15rem); }
.std-grid > .std-special { position: relative; z-index: 2; }
.std-day { position: relative; display: grid; place-items: center; width: clamp(34px, 11vw, 52px); aspect-ratio: 1; padding: 0; border: 0; background: none; font: inherit; color: var(--plum); cursor: pointer; }
.std-day:focus-visible { outline: 2px solid var(--gold); border-radius: 50%; }
.std-day svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; animation: std-beat 2.4s ease-in-out 2.5s infinite; }
.std-heart { position: absolute; inset: 0; pointer-events: none; }
.std-fill { fill: var(--plum); filter: drop-shadow(0 4px 6px rgba(99, 35, 70, .4)); }
.std-line { fill: none; stroke: #e8cf8f; stroke-width: 1.8; }
.std-num { position: relative; font-weight: 700; }
.std-ring { position: absolute; inset: 4px; border: 1px solid var(--rose); border-radius: 50%; opacity: 0; animation: std-ripple 2.4s ease-out 2.5s infinite; }
.std-ring-late { animation-delay: 3.7s; }
.std-card time { display: block; margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(184, 144, 63, .35); font-style: italic; font-size: 1.2rem; }

.date-spread .date-photo { position: relative; overflow: hidden; align-self: stretch; height: auto; min-height: 100%; cursor: pointer; }
.date-spread .std-parallax { position: absolute; inset: -5% 0; }
.date-spread .date-photo img { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; }
.std-dusk { position: absolute; inset: 0; background: linear-gradient(to top, rgba(60, 18, 40, .75), transparent 42%); pointer-events: none; }
.date-spread .std-couple { position: absolute; left: 16px; right: 16px; bottom: 28px; margin: 0; text-align: center; font-family: 'Great Vibes', cursive; font-size: clamp(2rem, 4.5vw, 3.4rem); line-height: 1.3; color: #fff; text-shadow: 0 2px 14px rgba(40, 10, 28, .8); pointer-events: none; }
.std-couple span { display: inline-block; font-size: .65em; color: #f1d99a; margin-inline: .2em; }
.std-kiss { position: absolute; margin: -16px 0 0 -12px; font-size: 32px; color: #ff8fb0; text-shadow: 0 0 12px #fff; pointer-events: none; }

.std-count { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); width: min(100%, 420px); margin: 24px 0; text-align: center; color: var(--plum); border-block: 1px solid rgba(184, 144, 63, .55); }
.std-count div { padding: 12px 2px; }
.std-count div + div { border-left: 1px solid rgba(184, 144, 63, .3); }
.std-count strong { position: relative; display: block; overflow: hidden; line-height: 1.25; font-size: clamp(1.5rem, 7vw, 2.2rem); font-weight: 500; font-variant-numeric: lining-nums tabular-nums; }
.std-count strong > span { display: block; }
.std-count small { font-size: .78rem; opacity: .75; }
.std-note { text-align: center; font-size: 1.4rem; color: var(--plum); }
.date-spread .std-button { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; color: #fff; background: linear-gradient(110deg, var(--plum) 40%, var(--rose) 50%, var(--plum) 60%) 100% 0 / 280% 100%; animation: std-sheen 5s ease-in-out infinite; box-shadow: 0 0 0 4px rgba(232, 207, 143, .35), 0 14px 28px -14px var(--plum); }
.std-burst { position: absolute; left: 50%; top: 50%; pointer-events: none; z-index: 3; }
.std-burst i { position: absolute; margin: -7px; color: #c9a24a; font-style: normal; font-size: 13px; line-height: 1; }

@keyframes std-fall { to { transform: translate3d(24px, 105%, 0); } }
@keyframes std-float { 10% { opacity: .5; } 50% { transform: translate(22px, -45vh) rotate(18deg); } 85% { opacity: .25; } 100% { transform: translate(-10px, -90vh) rotate(-14deg); opacity: 0; } }
@keyframes std-flutter { from { transform: translateX(-12px) rotate(-30deg); } to { transform: translateX(14px) rotate(60deg) rotateY(65deg); } }
@keyframes std-halo { to { transform: rotate(360deg); } }
@keyframes std-sheen { 0%, 55% { background-position: 100% 0; } 100% { background-position: 0 0; } }
@keyframes std-beat { 0%, 40%, 100% { transform: scale(1); } 10%, 30% { transform: scale(1.12); } }
@keyframes std-ripple { from { opacity: .8; transform: scale(.7); } to { opacity: 0; transform: scale(1.5); } }

@media (max-width: 800px) {
  .date-spread { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .date-spread .date-photo { min-height: 0; aspect-ratio: 4 / 5; max-height: 70svh; width: 100%; }
  .date-spread .date-content { padding-bottom: calc(56px + env(safe-area-inset-bottom, 0px)); }
}
@media (max-width: 600px) { .date-spread .std-button { width: min(100%, 320px); } }
@media (max-width: 360px) {
  .std-card { padding-inline: 8px; }
  .std-grid > span { height: 34px; }
  .std-count small { font-size: .68rem; }
}
@media (min-width: 801px) and (max-height: 900px) {
  .date-spread .date-content { padding-block: 20px; }
  .date-spread h2 { font-size: 2.2rem; }
  .std-rings { height: 32px; margin-bottom: 2px; }
  .std-line-text { font-size: 1.3rem; margin: 0; }
  .std-card { margin-top: 42px; padding-top: 38px; padding-bottom: 14px; }
  .std-card h3 { flex-direction: row; justify-content: center; align-items: baseline; gap: 12px; margin-bottom: 8px; }
  .std-card h3 .script { font-size: 2.4rem; }
  .std-grid { row-gap: 0; }
  .std-grid b { padding-bottom: 5px; margin-bottom: 2px; }
  .std-grid > span { height: 34px; font-size: 1rem; }
  .std-grid .std-day { width: 40px; }
  .std-card time { margin-top: 8px; padding-top: 8px; font-size: 1rem; }
  .std-count { margin: 14px 0; }
  .std-count div { padding-block: 5px; }
  .std-count strong { font-size: 1.6rem; }
}
@media (prefers-reduced-motion: reduce) { .std-day svg, .std-ring, .std-seal::after, .date-spread h2 em, .date-spread .std-button { animation: none; } }
`;