import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { reveal } from '../animations/reveal';
import { Divider, Monogram } from './Ornaments';
import Letter from './InvitationLetter';

export default function InvitationEnvelope() {
  const [open, setOpen] = useState(false);
  return (
    <section id="invitation" className="invitation spread" aria-labelledby="letter-title">
      <motion.div {...reveal}>
        <Divider />
        <h2 id="letter-title">Our <em>invitation</em></h2>
      </motion.div>
      <motion.div {...reveal} className={'stationery' + (open ? ' unsealed' : '')}>
        <Letter hidden={!open} />
        <div className="flap flap-left" aria-hidden="true"><i /></div>
        <div className="flap flap-right" aria-hidden="true"><i /></div>
        <button className="seal" onClick={() => setOpen(true)} disabled={open}
          aria-label="Open invitation" aria-expanded={open} aria-controls="letter">
          <Monogram />
        </button>
        {open && (
          <div className="blossoms" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => (
              <i key={i} style={{
                '--size': 8 + (i * 7) % 10 + 'px',
                '--delay': 0.55 + (i % 5) * 0.055 + 's',
                '--x': (i % 2 ? -1 : 1) * (15 + (i * 13) % 104) + 'px',
                '--y': -18 - (i * 37) % 100 + 'px',
              }} />
            ))}
          </div>
        )}
      </motion.div>
      <button className="text-link" onClick={() => setOpen(!open)} aria-controls="letter" aria-expanded={open}>
        {open ? <><RotateCcw size={14} /> Close invitation</> : 'Break the seal to open'}
      </button>
    </section>
  );
}
