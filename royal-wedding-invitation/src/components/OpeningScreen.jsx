import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { Blessing, DateLine, Names } from './Ornaments';
import FloatingPetals from './FloatingPetals';
import RibbonAnimation from './RibbonAnimation';
import '../opening.css';

export default function OpeningScreen({ onDone }) {
  const scene = useRef(null);
  const timeline = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    function skip(event) {
      if (event.key === 'Escape') onDone();
    }
    document.addEventListener('keydown', skip);
    return () => {
      document.removeEventListener('keydown', skip);
      timeline.current?.kill();
    };
  }, [onDone]);

  function open() {
    if (timeline.current) return;
    if (reduce) return onDone();
    const find = gsap.utils.selector(scene);
    find('.pearl-pull')[0].disabled = true;
    const animation = gsap.timeline({ onComplete: onDone, defaults: { ease: 'power2.inOut' } });
    timeline.current = animation;
    const drop = find('.bow')[0].offsetHeight * 0.19;
    const angle = Math.atan2(drop, scene.current.clientWidth / 2) * 180 / Math.PI;

    // Draw the knot down, take the slack out of each loop, then let the ribbon fall.
    animation
      .to(find('.pull-label'), { opacity: 0, y: 10, duration: 0.22 }, 0)
      .to(find('.bow'), { yPercent: 19, duration: 0.72 }, 0)
      .to(find('.strand'), { skewY: i => i ? -angle : angle, duration: 0.72 }, 0)
      .to(find('.loop'), { scaleX: 0.08, scaleY: 0.31, rotation: i => i ? 58 : -58, duration: 0.72 }, 0.08)
      .to(find('.tails'), { scaleX: 0.35, scaleY: 1.22, duration: 0.65 }, 0.08)
      .to(find('.bow'), { y: '65vh', rotate: 12, duration: 0.74, ease: 'power2.in' }, 0.76)
      .to(find('.strand'), { xPercent: i => i ? 110 : -110, y: '14vh', duration: 0.95 }, 0.71)
      .to(find('.cover-copy'), { opacity: 0, y: -20, duration: 0.55 }, 1.02)
      .to(find('.cover-door'), { xPercent: i => i ? 101 : -101, duration: 1.24, ease: 'power3.inOut' }, 1.35)
      .to(find('.curtain'), { yPercent: -106, duration: 1.65, ease: 'power3.inOut' }, 2.36);
  }

  return (
    <div ref={scene} className="opening">
      <img className="curtain" src="images/curtain.webp" alt="" fetchpriority="low" />
      {[0, 1].map(side => (
        <div key={side} className="cover-door" aria-hidden="true">
          <div className="embroidery">
            <div className="top-flowers" />
            <div className="bottom-flowers" />
            <i className="glint" />
            <i className="glint" />
            <i className="glint" />
            <i className="glint" />
          </div>
        </div>
      ))}
      <FloatingPetals count={12} />
      <div className="cover-copy">
        <Blessing />
        <Names />
        <DateLine />
      </div>
      <RibbonAnimation onOpen={open} />
      <button type="button" className="skip fixed-control" onClick={onDone}>
        Skip opening <ArrowRight size={16} strokeWidth={1.5} />
      </button>
    </div>
  );
}
