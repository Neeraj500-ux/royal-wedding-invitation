import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import details from '../data/weddingDetails';
import FloatingPetals from './FloatingPetals';
import { Blessing, DateLine, Names } from './Ornaments';

export default function WeddingHero({ open }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.58], [1, 0]);

  return (
    <section id="home" className={'hero' + (open ? ' revealed' : '')} ref={ref}>
      <motion.picture className="landscape" style={reduced ? {} : { y: drift }}>
        {details.portraitImage && <source media="(max-aspect-ratio: 1/1)" srcSet={details.portraitImage} />}
        <img src={details.heroImage} alt="A bride and groom looking over the hills of Mussoorie at sunset" />
      </motion.picture>
      {open && <FloatingPetals />}
      <motion.div className="hero-copy" style={reduced ? {} : { opacity: fade }}>
        <Blessing full />
        <Names />
        <DateLine />
      </motion.div>
      <a className="down-link" href="#invitation">
        Our invitation <ArrowDown size={19} strokeWidth={1.5} />
      </a>
    </section>
  );
}
