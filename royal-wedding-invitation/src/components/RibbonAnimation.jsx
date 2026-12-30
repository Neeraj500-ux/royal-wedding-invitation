import { memo, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

// Place each pearl on the strand's curve so the highlights stay round as the page resizes.
const PearlStrands = memo(function PearlStrands() {
  return (
    <>
      {[0, 1].map(side => (
        <div className="strand" key={side}>
          <span className="satin" />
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

export default function RibbonAnimation({ onOpen }) {
  const start = useRef(null);

  function pull(event) {
    if (start.current == null) return;
    const distance = Math.max(0, event.clientY - start.current);
    event.currentTarget.style.setProperty('--pull', 1 + Math.min(distance, 34) * 0.005);
    if (distance > 34) {
      reset(event);
      onOpen();
    }
  }

  function reset(event) {
    start.current = null;
    event.currentTarget.style.removeProperty('--pull');
  }

  return (
    <div className="ribbon">
      <div aria-hidden="true"><PearlStrands /></div>
      <button type="button" className="pearl-pull" aria-label="Pull the pearl to open the invitation"
        onClick={onOpen} onPointerDown={event => {
          start.current = event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={pull} onPointerCancel={reset} onPointerUp={reset}>
        <span className="bow" aria-hidden="true">
          <span className="tails" />
          <span className="loop left" />
          <span className="loop right" />
          <span className="charm">
            <img src="images/charm.webp" alt="" draggable="false" />
          </span>
          <span className="knot" />
        </span>
        <span className="pull-label">
          Pull the pearl
          <ChevronDown size={23} strokeWidth={1.35} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
