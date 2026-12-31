import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { Blessing, DateLine, Names } from './Ornaments';
import FloatingPetals from './FloatingPetals';
import RibbonAnimation from './RibbonAnimation';
import '../opening.css';

// Phone par kam pattiyan, taaki animation smooth chale
const getStripCount = () => (window.innerWidth < 600 ? 20 : 32);

const curtainCss = `
/* Screen ki poori height, mobile address bar ke saath bhi */
.opening {
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}

/* Poori width, side me koi gap nahi. z-index aapke opening.css wala hi rahega */
.opening .curtain {
  --folds: 10; /* silk ki silvaton ki ginti */
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  margin: 0;
  transform: none;
  background: none;
  container-type: size;
  pointer-events: none;
}

.curtain-strip {
  position: absolute;
  top: -3%; /* screen ke upar se shuru, top par gap nahi */
  left: calc(var(--i) * 100cqw / var(--n));
  width: calc(100cqw / var(--n) + 1px); /* 1px overlap: beech me line nahi dikhegi */
  height: 105%;
  overflow: hidden;
  transform-origin: top center;
  will-change: transform;
}

.curtain-strip img {
  position: absolute;
  top: 0;
  left: calc(var(--i) * -100cqw / var(--n));
  width: 100cqw;
  height: 100%;
  max-width: none;
  object-fit: cover;
  object-position: center bottom; /* lace hamesha dikhegi */
}

/* Silk folds: poore parde par ek jaisi, strips ke jod par nahi tootti */
.curtain-strip::after,
.curtain-valance::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: linear-gradient(
    90deg,
    rgba(70, 25, 80, 0.24) 0%,
    rgba(70, 25, 80, 0.08) 22%,
    rgba(255, 245, 250, 0.10) 38%,
    rgba(255, 250, 252, 0.34) 50%,
    rgba(255, 245, 250, 0.10) 62%,
    rgba(70, 25, 80, 0.08) 78%,
    rgba(70, 25, 80, 0.24) 100%
  );
  background-size: calc(100cqw / var(--folds)) 100%;
}

.curtain-strip::after {
  left: calc(var(--i) * -100cqw / var(--n));
  right: auto;
  width: 100cqw;
}

/* Effect sirf kapde par dikhe, lace ke khaali hisson par nahi */
.curtain-strip::after,
.curtain-valance::before,
.curtain-valance::after {
  -webkit-mask: url("images/curtain.webp") center bottom / cover no-repeat;
  mask: url("images/curtain.webp") center bottom / cover no-repeat;
}

/* Silk ki chalti hui chamak */
.silk-sheen {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.silk-sheen::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 60%;
  background: linear-gradient(
    105deg,
    transparent 20%,
    rgba(255, 240, 248, 0.12) 38%,
    rgba(255, 255, 255, 0.32) 50%,
    rgba(255, 240, 248, 0.12) 62%,
    transparent 80%
  );
  animation: silk-glide 3.2s ease-in-out infinite;
  will-change: transform;
}

@keyframes silk-glide {
  from { transform: translateX(-100%); }
  to { transform: translateX(170%); }
}

/* Upar ki jhalar: usi parde ki lace wala hissa */
.curtain-valance {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: clamp(72px, 15vh, 140px);
  filter: drop-shadow(0 10px 12px rgba(80, 40, 85, 0.32));
}

.curtain-valance img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  object-position: center bottom;
}

/* Sabse upar halki gehraai, taaki parda tanga hua lage */
.curtain-valance::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(rgba(80, 40, 85, 0.35), transparent 60%);
}

.opening .cover-copy {
  box-sizing: border-box;
  max-width: 100%;
  overflow-wrap: anywhere;
}

@media (max-width: 600px) {
  .opening .curtain {
    --folds: 5;
  }

  .opening .cover-copy {
    padding-inline: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .silk-sheen {
    display: none;
  }
}
`;

export default function OpeningScreen({ onDone }) {
  const scene = useRef(null);
  const timeline = useRef(null);
  const reduce = useReducedMotion();
  const [count] = useState(getStripCount);
  const wave = useRef({ strength: 0.007 });

  useEffect(() => {
    function skip(event) {
      if (event.key === 'Escape') onDone();
    }
    document.addEventListener('keydown', skip);
    return () => {
      document.removeEventListener('keydown', skip);
      timeline.current?.kill();
      timeline.current = null;
    };
  }, [onDone]);

  // Natural lachak: do alag raftaar ki lehrein milkar kapde jaisi harkat banati hain
  useEffect(() => {
    if (reduce) return;
    wave.current.strength = 0.007;
    const strips = gsap.utils.selector(scene)('.curtain-strip');
    const setters = strips.map(strip => gsap.quickSetter(strip, 'scaleY'));

    function sway(time) {
      setters.forEach((setScale, i) => {
        const x = i / (setters.length - 1); // 0 = left, 1 = right
        const ripple = Math.sin(time * 1.7 - x * 9) * 0.7 + Math.sin(time * 1.1 + x * 5) * 0.3;
        setScale(1 + ripple * wave.current.strength);
      });
    }

    gsap.ticker.add(sway);
    return () => gsap.ticker.remove(sway);
  }, [reduce]);

  function open() {
    if (timeline.current) return;
    if (reduce) return onDone();
    const find = gsap.utils.selector(scene);
    const strips = find('.curtain-strip');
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
      // Ribbon khinchte hi halka jhatka
      .to(wave.current, { strength: 0.014, duration: 0.35, yoyo: true, repeat: 1 }, 0.3)
      // Darwaze khulte hi lehar tez, phir dheere dheere shaant
      .to(wave.current, { strength: 0.026, duration: 0.6, ease: 'sine.out' }, 1.6)
      .to(wave.current, { strength: 0.008, duration: 1.8, ease: 'sine.inOut' }, 2.4)
      // Parda uthne se pehle chamak dheere se gayab
      .to(find('.silk-sheen'), { opacity: 0, duration: 0.5 }, 2.5)
      // Parda beech se pehle uthta hai, kinare thoda peeche aate hain
      .to(strips, {
        yPercent: -108,
        duration: 1.7,
        ease: 'back.in(1.15)',
        stagger: { amount: 0.3, from: 'center', ease: 'sine.in' },
      }, 2.9)
      .to(find('.curtain-valance'), { yPercent: -130, duration: 1.1, ease: 'power2.in' }, 3.8);
  }

  return (
    <div ref={scene} className="opening">
      <style>{curtainCss}</style>
      <div className="curtain" style={{ '--n': count }} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="curtain-strip" style={{ '--i': i }}>
            <img src="images/curtain.webp" alt="" />
          </div>
        ))}
        <div className="silk-sheen" />
        <div className="curtain-valance">
          <img src="images/curtain.webp" alt="" />
        </div>
      </div>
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
    </div>
  );
}