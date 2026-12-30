import details from '../data/weddingDetails';
import { Divider } from './Ornaments';

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&display=swap');

.letter.royal {
  --wine: #5a1230;
  --gold: #b8892d;
  --shine: #f6dc8b;
  --paper: #fffaf3;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  box-sizing: border-box;
  max-width: 640px;
  margin: 2rem auto;
  padding: clamp(2rem, 7vw, 4rem) clamp(1.25rem, 6vw, 3.5rem);
  text-align: center;
  font: 500 1.2rem/1.65 'Cormorant Garamond', Georgia, serif;
  color: var(--wine);
  background: radial-gradient(circle at top, #fff, var(--paper) 55%, #f7e8d8);
  border-radius: 220px 220px 12px 12px; /* wedding arch shape */
  box-shadow: 0 30px 60px -20px rgb(90 18 48 / 0.35);
  opacity: 0;
  transform: perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.2s ease-out, opacity 0.4s;
}

.letter.royal.is-open {
  opacity: 1;
  animation: unfold 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
}

/* double gold frame */
.royal::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 3px double var(--gold);
  border-radius: 210px 210px 6px 6px;
  pointer-events: none;
}

.royal .seal {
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
.royal .greeting { font-size: 1.5rem; font-style: italic; }

.royal .families {
  display: grid;
  gap: 0.5rem;
  margin: 1.5rem 0;
}

.royal .family { display: flex; flex-direction: column; }

.royal .name {
  font: 400 clamp(2.8rem, 11vw, 4.2rem)/1.3 'Great Vibes', cursive;
  padding: 0 0.15em;
  background: linear-gradient(100deg, var(--wine) 35%, var(--gold) 45%, var(--shine) 50%, var(--gold) 55%, var(--wine) 65%);
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.royal .amp { font-size: 2.5rem; color: var(--gold); }

.royal .closing { font-style: italic; }

/* entrance animations run only when the letter is open */
.royal.is-open .reveal { animation: rise 0.9s var(--d) both; }
.royal.is-open .from-left { animation: left 1s 1.7s both; }
.royal.is-open .from-right { animation: right 1s 1.9s both; }
.royal.is-open .amp { animation: pop 0.8s 2.1s both, beat 2s 3s ease-in-out infinite; }
.royal.is-open .name { animation: shimmer 4s 2.5s linear infinite; }

.royal .petals {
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

@keyframes unfold {
  from { opacity: 0; transform: perspective(1200px) rotateX(-70deg) translateY(60px) scale(0.9); }
}
@keyframes rise {
  from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
}
@keyframes left {
  from { opacity: 0; transform: translateX(-60px); }
}
@keyframes right {
  from { opacity: 0; transform: translateX(60px); }
}
@keyframes pop {
  from { opacity: 0; transform: scale(0) rotate(-180deg); }
}
@keyframes beat {
  50% { transform: scale(1.2); }
}
@keyframes shimmer {
  from { background-position: 100% 0; }
  to { background-position: -66% 0; }
}
@keyframes fall {
  0% { opacity: 0; transform: translate(0, 0) rotate(0); }
  10%, 80% { opacity: 0.55; }
  100% { opacity: 0; transform: translate(var(--drift), 900px) rotate(540deg); }
}

@media (prefers-reduced-motion: reduce) {
  .letter.royal, .royal * { animation: none !important; transition: none !important; }
  .letter.royal { transform: none; }
  .royal .petals { display: none; }
}
`;

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  '--x': `${(i * 37) % 100}%`,
  '--size': `${8 + (i % 4) * 3}px`,
  '--time': `${7 + (i % 5)}s`,
  '--wait': `${(i * 0.6).toFixed(1)}s`,
  '--drift': `${i % 2 ? 50 : -50}px`,
}));

// Gentle 3D tilt that follows a mouse (ignored on touch screens)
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
  const initial = (name) => String(name).trim().charAt(0);

  return (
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

      <div className="seal reveal" style={{ '--d': '0.5s' }} aria-hidden="true">
        {initial(details.bride)}<small>&amp;</small>{initial(details.groom)}
      </div>

      <p className="greeting reveal" style={{ '--d': '0.8s' }}>Dear family and friends,</p>
      <p className="reveal" style={{ '--d': '1.1s' }}>{details.message}</p>

      <div className="reveal" style={{ '--d': '1.4s' }}><Divider /></div>

      <div className="families">
        <div className="family from-left">
          <span className="name">{details.bride}</span>
          {details.brideFamily}
        </div>
        <i className="amp">&amp;</i>
        <div className="family from-right">
          <span className="name">{details.groom}</span>
          {details.groomFamily}
        </div>
      </div>

      <div className="reveal" style={{ '--d': '2.3s' }}><Divider /></div>

      <p className="closing reveal" style={{ '--d': '2.6s' }}>{details.closing}</p>
    </article>
  );
}