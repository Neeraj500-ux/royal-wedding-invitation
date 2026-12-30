import { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export default function FloatingPetals({ count = 14 }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div ref={ref} className={'petals' + (visible ? '' : ' paused')} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{
          left: ((i * 37 + 3) % 99) + '%',
          '--period': (10 + (i % 5) * 1.9) + 's',
          '--delay': (-i * 3.19) + 's',
          '--size': (7 + (i * 5) % 13) + 'px',
          '--drift': ((i % 2 ? 1 : -1) * (24 + i * 3)) + 'px',
        }} />
      ))}
    </div>
  );
}
