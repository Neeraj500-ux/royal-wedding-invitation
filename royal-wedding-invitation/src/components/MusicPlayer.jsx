import { useRef, useState } from 'react';
import { Music2, Pause } from 'lucide-react';
import details from '../data/weddingDetails';

export default function MusicPlayer() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  if (!details.music) return null;

  async function toggle() {
    const player = audio.current;
    if (!player.paused) return player.pause();
    setError(false);
    player.volume = 0.47;
    try {
      await player.play();
    } catch (error) {
      if (error.name !== 'AbortError') setError(true);
    }
  }

  return (
    <div className="music fixed-control">
      <audio ref={audio} src={details.music} preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button aria-label={playing ? 'Pause music' : 'Play music'} title={playing ? 'Pause music' : 'Play music'}
        className="pearl-button" onClick={toggle}>
        {playing ? <Pause size={18} fill="currentColor" /> : <Music2 size={20} strokeWidth={1.6} />}
      </button>
      {error && <span role="alert">Music unavailable</span>}
    </div>
  );
}
