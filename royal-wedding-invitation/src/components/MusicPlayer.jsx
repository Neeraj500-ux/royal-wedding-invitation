import { useLayoutEffect, useRef } from 'react';
import details from '../data/weddingDetails';

export default function MusicPlayer() {
  const audio = useRef(null);

  useLayoutEffect(() => {
    const player = audio.current;
    if (!player) return;

    player.volume = 0.47;
    const controller = new AbortController();

    async function play() {
      if (!player.paused) return;
      try {
        await player.play();
        controller.abort();
      } catch (error) {
        if (error.name !== 'NotAllowedError') return controller.abort();
        // A tap, ribbon drag, or key press can unlock audio when autoplay is blocked.
        for (const event of ['pointerup', 'click', 'keydown']) {
          window.addEventListener(event, play, { capture: true, signal: controller.signal });
        }
      }
    }

    play();
    return () => controller.abort();
  }, []);

  if (!details.music) return null;
  return <audio ref={audio} src={details.music} autoPlay loop preload="auto" />;
}
