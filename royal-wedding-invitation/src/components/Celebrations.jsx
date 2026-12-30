import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import details from '../data/weddingDetails';
import { reveal } from '../animations/reveal';
import { DateLine, Divider, Names } from './Ornaments';

const { events } = details;

export default function Celebrations({ onReplay }) {
  const [active, setActive] = useState(0);
  const start = useRef(null);

  function step(direction) {
    setActive(index => (index + direction + events.length) % events.length);
  }

  function swipe(event) {
    if (start.current == null) return;
    const delta = event.clientX - start.current;
    if (Math.abs(delta) > 45) step(delta > 0 ? -1 : 1);
    start.current = null;
  }

  return (
    <>
      <section id="events" className="events spread" aria-labelledby="event-title">
        <motion.div {...reveal}>
          <Divider />
          <h2 id="event-title">The <em>celebrations</em></h2>
        </motion.div>
        <div className="program">
          <motion.div className="gallery" {...reveal}>
            <div className="arch" onPointerDown={event => {
              start.current = event.clientX;
              event.currentTarget.setPointerCapture(event.pointerId);
            }} onPointerUp={swipe} onPointerCancel={() => { start.current = null; }}>
              {events.map((event, i) => (
                <img key={event.name} className={active === i ? 'current' : ''} src={event.image}
                  alt="" loading="lazy" draggable="false" />
              ))}
              <p aria-live="polite">{events[active].name}</p>
            </div>
            <div className="gallery-controls">
              <button onClick={() => step(-1)} aria-label="Previous celebration"><ArrowLeft size={19} /></button>
              <span>{String(active + 1).padStart(2, '0')} <i /> {String(events.length).padStart(2, '0')}</span>
              <button onClick={() => step(1)} aria-label="Next celebration"><ArrowRight size={19} /></button>
            </div>
          </motion.div>
          <motion.div {...reveal} className="agenda">
            {events.map((event, index) => (
              <button key={event.name} onClick={() => setActive(index)} aria-pressed={active === index}>
                <span className="agenda-date">{event.date.split(' ')[0]}<small>{event.date.split(' ')[1]}</small></span>
                <span className="event-info">
                  <span>{event.name}</span>
                  <small>{event.time} <span aria-hidden="true">·</span> {event.venue}</small>
                </span>
                <ArrowRight size={19} />
              </button>
            ))}
          </motion.div>
        </div>
      </section>
      <footer>
        <motion.div {...reveal}>
          <Names as="p" />
          <DateLine />
          <button className="text-link" onClick={onReplay}><RotateCcw size={15} /> Replay opening</button>
        </motion.div>
      </footer>
    </>
  );
}
