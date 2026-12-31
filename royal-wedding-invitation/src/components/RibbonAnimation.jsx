import { memo, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PULL_LIMIT = 34;
const OPEN_DELAY = 750;

// Place each pearl on the strand's curve so the highlights stay round as the page resizes.
const PearlStrands = memo(function PearlStrands() {
  return (
    <>
      {[0, 1].map(side => (
        <div className="strand" key={side}>
          <span className="satin">
            <span className="silk" />
          </span>
          {[0, 1].map(row => (
            <span className={'drape row-' + row} key={row}>
              {Array.from({ length: row ? 72 : 91 }, (_, i) => {
                const t = i / (row ? 71 : 90);
                return <i key={i} style={{ left: t * 100 + '%', top: 400 * t * (1 - t) + '%' }} />;
              })}
            </span>
          ))}
        </div>
      ))}
    </>
  );
});

// Hearts and gold sparks that fly out from the charm as the invitation opens.
function Bloom() {
  return (
    <span className="pull-bloom" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const distance = 70 + (i % 3) * 32;
        return (
          <i key={i} style={{ '--x': Math.cos(angle) * distance + 'px', '--y': Math.sin(angle) * distance + 'px' }}>
            {i % 2 ? '✦' : '♥'}
          </i>
        );
      })}
    </span>
  );
}

export default function RibbonAnimation({ onOpen }) {
  const start = useRef(null);
  const opened = useRef(false);
  const timer = useRef(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  // A pull is followed by a click event, so this guard makes sure it opens only once.
  function open() {
    if (opened.current) return;
    opened.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onOpen();
      return;
    }
    setOpening(true);
    navigator.vibrate?.(25);
    timer.current = setTimeout(onOpen, OPEN_DELAY);
  }

  function press(event) {
    if (opened.current || event.button !== 0) return;
    start.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pull(event) {
    if (start.current == null) return;
    const distance = Math.max(0, event.clientY - start.current);
    event.currentTarget.style.setProperty('--pull', 1 + Math.min(distance, PULL_LIMIT) * 0.005);
    if (distance > PULL_LIMIT) {
      reset(event);
      open();
    }
  }

  function reset(event) {
    start.current = null;
    event.currentTarget.style.removeProperty('--pull');
  }

  return (
    <div className={'ribbon' + (opening ? ' is-opening' : '')}>
      <style>{css}</style>
      <div aria-hidden="true"><PearlStrands /></div>
      <button type="button" className="pearl-pull" aria-label="Pull the pearl to open the invitation"
        onClick={open} onPointerDown={press} onPointerMove={pull} onPointerCancel={reset} onPointerUp={reset}>
        <span className="bow" aria-hidden="true">
          <span className="tails" />
          <span className="loop left" />
          <span className="loop right" />
          <span className="charm">
            <img src="images/charm.webp" alt="" draggable="false" />
          </span>
          <span className="knot" />
          {opening && <Bloom />}
        </span>
        <span className="pull-label">
          {opening ? 'Opening with love' : 'Pull the pearl'}
          <ChevronDown size={23} strokeWidth={1.35} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

// Uses translate, rotate, scale and filter, so your existing transform styles keep working.
const css = `
.ribbon .pearl-pull { touch-action: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; cursor: grab; }
.ribbon .pearl-pull:active { cursor: grabbing; }
.ribbon .pearl-pull:focus-visible { outline: 2px solid #c9a24a; outline-offset: 6px; border-radius: 24px; }

/* Lambi satin patti par chalti roshni */
.ribbon .satin .silk { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: linear-gradient(105deg, transparent 40%, rgba(255, 244, 250, .45) 50%, transparent 60%) no-repeat; background-size: 250% 100%; animation: silk-shine 3.6s ease-in-out infinite; }

/* Bow ki chamak: filter shape ke andar hi rehta hai, koi dabba nahi banta */
.ribbon .bow { animation: bow-shine 3.6s ease-in-out infinite; }

/* Jhumka dheere jhoolta hai */
.ribbon .charm { transform-origin: 50% 0; animation: charm-swing 3s ease-in-out infinite; }
.ribbon .charm img { animation: pull-glow 2.4s ease-in-out infinite; }

.ribbon .pull-label { white-space: nowrap; padding: 8px 22px 4px; border: 1px solid rgba(201, 162, 74, .55); border-radius: 999px; background: rgba(255, 248, 252, .6); box-shadow: 0 6px 18px rgba(80, 40, 85, .16); animation: pull-shimmer 2.4s ease-in-out infinite; }
.ribbon .pull-label svg { animation: pull-nudge 1.4s ease-in-out infinite; }

.ribbon.is-opening .charm { animation: pull-drop .75s ease-in forwards; }
.pull-bloom { position: absolute; left: 50%; top: 60%; z-index: 10; pointer-events: none; }
.pull-bloom i { position: absolute; margin: -9px; font-style: normal; font-size: 18px; line-height: 1; color: #c9a24a; animation: pull-bloom .75s ease-out forwards; }
.pull-bloom i:nth-child(odd) { color: #c4507a; }

@keyframes silk-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes bow-shine {
  0%, 100% { filter: drop-shadow(0 8px 8px rgba(80, 30, 60, .28)) brightness(1); }
  50% { filter: drop-shadow(0 8px 8px rgba(80, 30, 60, .28)) brightness(1.14); }
}
@keyframes charm-swing { 0%, 100% { rotate: -4deg; } 50% { rotate: 4deg; } }
@keyframes pull-glow { 50% { filter: drop-shadow(0 0 12px rgba(255, 214, 140, .95)); scale: 1.05; } }
@keyframes pull-shimmer { 50% { text-shadow: 0 0 14px rgba(255, 224, 160, .95); } }
@keyframes pull-nudge { 50% { translate: 0 6px; opacity: .55; } }
@keyframes pull-drop { to { translate: 0 22px; } }
@keyframes pull-bloom { to { translate: var(--x) var(--y); scale: .3; opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .ribbon .bow, .ribbon .charm, .ribbon .charm img, .ribbon .pull-label, .ribbon .pull-label svg { animation: none; }
  .ribbon .silk { display: none; }
}
`;