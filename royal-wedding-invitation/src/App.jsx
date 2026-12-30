import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import OpeningScreen from './components/OpeningScreen';
import WeddingHero from './components/WeddingHero';
import InvitationEnvelope from './components/InvitationEnvelope';
import SaveTheDate from './components/SaveTheDate';
import Celebrations from './components/Celebrations';
import MusicPlayer from './components/MusicPlayer';
import Navigation from './components/Navigation';

const destinations = ['#home', '#invitation', '#date', '#events'];

export default function App() {
  const [opened, setOpened] = useState(() => destinations.includes(location.hash));
  const main = useRef(null);

  useLayoutEffect(() => {
    if (opened) return;
    document.documentElement.classList.add('sealed');
    window.scrollTo(0, 0);
    return () => document.documentElement.classList.remove('sealed');
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    main.current.focus({ preventScroll: true });
    const anchor = location.hash;
    if (!destinations.includes(anchor)) return;
    const target = document.querySelector(anchor);
    target.scrollIntoView({ behavior: 'instant' });
    // Fallback font metrics can shift later sections while the page is loading.
    const controller = new AbortController();
    const cancel = () => controller.abort();
    for (const event of ['wheel', 'pointerdown', 'keydown']) {
      window.addEventListener(event, cancel, { passive: true, signal: controller.signal });
    }
    async function alignSection() {
      await document.fonts.ready;
      requestAnimationFrame(() => {
        if (!controller.signal.aborted && location.hash === anchor) {
          target.scrollIntoView({ behavior: 'instant' });
        }
        cancel();
      });
    }
    if (document.readyState === 'complete') alignSection();
    else window.addEventListener('load', alignSection, { once: true, signal: controller.signal });
    return cancel;
  }, [opened]);

  function replay() {
    history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setOpened(false);
  }

  return (
    <MotionConfig reducedMotion="user">
      <main ref={main} tabIndex={-1} inert={opened ? undefined : ''}>
        <WeddingHero open={opened} />
        {opened && <>
          <InvitationEnvelope />
          <SaveTheDate />
          <Celebrations onReplay={replay} />
        </>}
      </main>
      {opened
        ? <Navigation onReplay={replay} />
        : <OpeningScreen onDone={() => setOpened(true)} />}
      <MusicPlayer />
    </MotionConfig>
  );
}
