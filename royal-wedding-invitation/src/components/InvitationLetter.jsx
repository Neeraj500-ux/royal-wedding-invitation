import { useState } from 'react';
import details from '../data/weddingDetails';
import { Divider } from './Ornaments';

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&display=swap');

@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}

.letter-wrap {
  position: relative;
  width: min(640px, calc(100% - 24px));
  margin: 2rem auto;
  scroll-margin-top: 1rem;
}

.letter.royal {
  --wine: #5a1230;
  --gold: #b8892d;
  --shine: #f6dc8b;
  --paper: #fffaf3;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  box-sizing: border-box;
  padding: clamp(2rem, 7vw, 4rem) clamp(1.5rem, 7vw, 3.5rem);
  text-align: center;
  font: 500 clamp(1.05rem, 4.2vw, 1.2rem)/1.65 'Cormorant Garamond', Georgia, serif;
  color: var(--wine);
  background: radial-gradient(circle at top, #fff, var(--paper) 55%, #f7e8d8);
  border-radius: 999px 999px 12px 12px / 220px 220px 12px 12px; /* wedding arch */
  box-shadow: 0 30px 60px -20px rgb(90 18 48 / 0.35);
  overflow-wrap: anywhere;
  opacity: 0;
  transform: perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.2s ease-out, opacity 0.4s;
}

.letter.royal.is-open {
  opacity: 1;
  animation: unfold 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
}

/* double gold frame, dheere chamakta hai */
.royal::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 3px double var(--gold);
  border-radius: 999px 999px 6px 6px / 210px 210px 6px 6px;
  pointer-events: none;
}
.royal.is-open::before { animation: glow 3s ease-in-out infinite; }

.royal .seal {
  position: relative;
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  gap: 0.15em;
  width: 90px;
  height: 90px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #9b2b52, var(--wine) 70%);
  box-shadow: 0 0 0 4px var(--gold), 0 8px 20px rgb(90 18 48 / 0.4);
  color: var(--shine);
  font: 2rem 'Great Vibes', cursive;
}
.royal .seal small { font-size: 0.65em; }
.royal .seal::after {
  content: '';
  position: absolute;
  inset: -4px;
  border: 2px solid var(--gold);
  border-radius: 50%;
  opacity: 0;
}
.royal.is-open .seal::after { animation: ring 2.4s 1.5s ease-out infinite; }

.royal .greeting { font-size: 1.3em; font-style: italic; }
.royal .families { display: grid; gap: 0.5rem; margin: 1.5rem 0; }
.royal .family { display: flex; flex-direction: column; }

.royal .amp { font-size: 2.5rem; color: var(--gold); }
.royal .closing { font-style: italic; }

.royal.is-open .reveal { animation: rise 0.9s var(--d) both; }
.royal.is-open .from-left { animation: left 1s 1.7s both; }
.royal.is-open .from-right { animation: right 1s 1.9s both; }
.royal.is-open .amp { animation: pop 0.8s 2.1s both, beat 2s 3s ease-in-out infinite; }

.royal .petals,
.royal .sparkles {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.royal .petals span {
  position: absolute;
  top: -30px;
  left: var(--x);
  width: var(--size);
  height: calc(var(--size) * 1.4);
  border-radius: 100% 0 100% 0;
  background: linear-gradient(135deg, #f7b2bd, #d9536f);
  opacity: 0;
}
.royal.is-open .petals span { animation: fall var(--time) var(--wait) linear infinite; }

.royal .sparkles span {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: 12px;
  height: 12px;
  background: var(--gold);
  clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
  opacity: 0;
}
.royal.is-open .sparkles span { animation: twinkle 2.6s var(--wait) ease-in-out infinite; }

/* 3D smile heart, card ke top right corner par */
.letter-wrap .heart {
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 2;
  width: clamp(58px, 17vw, 86px);
  aspect-ratio: 100 / 92;
  padding: 0;
  border: 0;
  background: none;
  perspective: 500px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.6s 1s, visibility 0s 1s;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.letter-wrap.is-open .heart { opacity: 1; visibility: visible; }
.letter-wrap .heart:focus-visible { outline: 2px solid #b8892d; border-radius: 12px; }

/* zameen par parchhai */
.letter-wrap .heart::after {
  content: '';
  position: absolute;
  left: 20%;
  right: 20%;
  bottom: -12px;
  height: 8px;
  border-radius: 50%;
  background: rgb(90 0 30 / 0.3);
  filter: blur(4px);
}

.letter-wrap .solid {
  display: block;
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
}
.letter-wrap.is-open .solid { animation: spin3d 4s ease-in-out infinite; }

.letter-wrap .solid svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transform: translateZ(var(--z));
}
.letter-wrap .eyes { transform-origin: 50px 40px; }
.letter-wrap.is-open .eyes { animation: blink 3.5s infinite; }

.letter-wrap .burst {
  position: absolute;
  left: 40%;
  top: 30%;
  color: #e11d48;
  font-size: 1.1rem;
  pointer-events: none;
  animation: burst 1.2s var(--wait) ease-out both;
}

/* Dulhan left, dulha right. Naam hamesha ek hi line me */
.letter.royal .families {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: start;
  gap: clamp(0.25rem, 2vw, 1rem);
  width: 100%;
}
.letter.royal .family {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  text-align: center;
  width: 100%;
  overflow: visible;
  overflow-wrap: break-word;
}
.letter.royal .name {
  display: block;
  width: auto;
  height: auto;
  max-width: none;
  overflow: visible;
  opacity: 1;
  visibility: visible;
  white-space: nowrap;
  overflow-wrap: normal;
  word-break: normal;
  padding: 0 0.15em;
  background: none;
  color: #5a1230 !important;
  -webkit-text-fill-color: #5a1230 !important;
  font-family: 'Great Vibes', cursive;
  font-weight: 400;
  font-size: clamp(1.5rem, calc(48vw / var(--len)), 3.6rem) !important;
  line-height: 1.5;
}
.letter.royal.is-open .name { animation: nameglow 3s 2.5s ease-in-out infinite; }
.letter.royal .amp { align-self: start; margin-top: 0.4em; }

/* chhote phone */
@media (max-width: 480px) {
  .letter-wrap { width: calc(100% - 16px); margin: 1rem auto; }
  .letter.royal { padding: 2.5rem 1.1rem 2rem; }
  .letter.royal .family { font-size: 0.9em; }
  .letter.royal .amp { font-size: 1.8rem; }
  .royal::before { inset: 8px; }
  .royal .seal { width: 76px; height: 76px; font-size: 1.7rem; }
  .letter-wrap .heart { width: 52px; top: 0; right: 0; }
}

@keyframes unfold { from { opacity: 0; transform: perspective(1200px) rotateX(-70deg) translateY(60px) scale(0.9); } }
@keyframes rise { from { opacity: 0; transform: translateY(24px); filter: blur(6px); } }
@keyframes left { from { opacity: 0; transform: translateX(-60px); } }
@keyframes right { from { opacity: 0; transform: translateX(60px); } }
@keyframes pop { from { opacity: 0; transform: scale(0) rotate(-180deg); } }
@keyframes beat { 50% { transform: scale(1.2); } }
@keyframes nameglow { 50% { text-shadow: 0 0 14px #f6dc8b, 0 0 4px #f6dc8b; } }
@keyframes glow { 50% { box-shadow: 0 0 18px var(--shine), inset 0 0 18px var(--shine); } }
@keyframes ring { 0% { opacity: 0.8; transform: scale(1); } 100% { opacity: 0; transform: scale(1.6); } }
@keyframes twinkle { 50% { opacity: 0.9; transform: scale(1.4) rotate(90deg); } }
@keyframes spin3d {
  0%, 100% { transform: translateY(0) rotateY(-28deg) rotateX(6deg); }
  50% { transform: translateY(-6px) rotateY(28deg) rotateX(-4deg) scale(1.08); }
}
@keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
@keyframes burst { to { opacity: 0; transform: translate(var(--bx), 110px) scale(1.5); } }
@keyframes fall {
  0% { opacity: 0; transform: translate(0, 0) rotate(0); }
  10%, 80% { opacity: 0.55; }
  100% { opacity: 0; transform: translate(var(--drift), 900px) rotate(540deg); }
}

@media (prefers-reduced-motion: reduce) {
  .letter.royal, .royal *, .royal::before, .royal *::after { animation: none !important; transition: none !important; }
  .letter.royal { transform: none; }
  .royal .petals, .royal .sparkles, .letter-wrap .burst { display: none; }
  .letter-wrap .heart, .letter-wrap .heart * { animation: none !important; transition: none !important; }
}
`;

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  '--x': `${(i * 37) % 100}%`,
  '--size': `${8 + (i % 4) * 3}px`,
  '--time': `${7 + (i % 5)}s`,
  '--wait': `${(i * 0.6).toFixed(1)}s`,
  '--drift': `${i % 2 ? 50 : -50}px`,
}));

const HEART = 'M50 89C22 68 4 50 4 29 4 14 15 4 28 4c10 0 18 6 22 14C54 10 62 4 72 4c13 0 24 10 24 25 0 21-18 39-46 60Z';

const SPARKLES = Array.from({ length: 10 }, (_, i) => ({
  '--x': `${i % 2 ? 84 + (i % 3) * 3 : 8 + (i % 3) * 3}%`,
  '--y': `${18 + i * 7}%`,
  '--wait': `${(i * 0.37).toFixed(2)}s`,
}));

// Mouse ke saath halka 3D jhukav (touch par band)
function tilt(e) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  el.style.setProperty('--ry', `${x * 6}deg`);
  el.style.setProperty('--rx', `${y * -4}deg`);
}

function resetTilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
}

export default function InvitationLetter({ hidden }) {
  const [taps, setTaps] = useState(0);
  const initial = (name) => String(name).trim().charAt(0);

  return (
    <div className={`letter-wrap ${hidden ? '' : 'is-open'}`}>
    <article
      id="letter"
      className={`letter royal ${hidden ? '' : 'is-open'}`}
      aria-hidden={hidden}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
    >
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div className="petals" aria-hidden="true">
        {PETALS.map((style, i) => <span key={i} style={style} />)}
      </div>
      <div className="sparkles" aria-hidden="true">
        {SPARKLES.map((style, i) => <span key={i} style={style} />)}
      </div>

      <div className="seal reveal" style={{ '--d': '0.5s' }} aria-hidden="true">
        {initial(details.bride)}<small>&amp;</small>{initial(details.groom)}
      </div>

      <p className="greeting reveal" style={{ '--d': '0.8s' }}>Dear family and friends,</p>
      <p className="reveal" style={{ '--d': '1.1s' }}>{details.message}</p>

      <div className="reveal" style={{ '--d': '1.4s' }}><Divider /></div>

      <div className="families">
        <div className="family from-left">
          <span className="name" style={{ '--len': Math.max(String(details.bride).length, 6) }}>{details.bride}</span>
          {details.brideFamily}
        </div>
        <i className="amp">&amp;</i>
        <div className="family from-right">
          <span className="name" style={{ '--len': Math.max(String(details.groom).length, 6) }}>{details.groom}</span>
          {details.groomFamily}
        </div>
      </div>

      <div className="reveal" style={{ '--d': '2.3s' }}><Divider /></div>

      <p className="closing reveal" style={{ '--d': '2.6s' }}>{details.closing}</p>

    </article>

      <button
        type="button"
        className="heart"
        aria-label="Send love"
        aria-hidden={hidden}
        tabIndex={hidden ? -1 : 0}
        onClick={() => setTaps(n => n + 1)}
      >
        <span className="solid" aria-hidden="true">
          {/* peeche ki parten: inse heart ko motai milti hai */}
          {[6, 5, 4, 3, 2, 1].map(n => (
            <svg key={n} viewBox="0 0 100 92" style={{ '--z': `${-n * 2}px` }}>
              <path d={HEART} fill="#8f0a2a" />
            </svg>
          ))}
          <svg viewBox="0 0 100 92" style={{ '--z': '0px' }}>
            <defs>
              <radialGradient id="heart3d" cx="35%" cy="28%" r="75%">
                <stop offset="0" stopColor="#ff8a9e" />
                <stop offset="0.45" stopColor="#ee1c45" />
                <stop offset="1" stopColor="#a30828" />
              </radialGradient>
            </defs>
            <path d={HEART} fill="url(#heart3d)" />
            <ellipse cx="24" cy="22" rx="11" ry="6" fill="#fff" opacity="0.6" transform="rotate(-35 24 22)" />
            <g className="eyes" fill="#4a0014">
              <circle cx="36" cy="40" r="5.5" />
              <circle cx="64" cy="40" r="5.5" />
            </g>
            <g fill="#fff">
              <circle cx="34" cy="38" r="1.8" />
              <circle cx="62" cy="38" r="1.8" />
            </g>
            <path d="M34 53q16 18 32 0" fill="none" stroke="#4a0014" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </span>
        {taps > 0 && Array.from({ length: 6 }, (_, i) => (
          <span
            key={`${taps}-${i}`}
            className="burst"
            style={{ '--bx': `${(i - 4) * 18}px`, '--wait': `${i * 0.06}s` }}
            aria-hidden="true"
          >
            ♥
          </span>
        ))}
      </button>
    </div>
  );
}