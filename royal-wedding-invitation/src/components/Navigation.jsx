import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Menu, RotateCcw, X } from 'lucide-react';

const links = [
  ['home', 'Home'], ['invitation', 'Our invitation'], ['date', 'Save the date'], ['events', 'Celebrations'],
];

const panel = {
  closed: { opacity: 0, scale: 0.85, y: 20, transition: { duration: 0.2 } },
  open: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24, staggerChildren: 0.07, delayChildren: 0.08 },
  },
};

const item = {
  closed: { opacity: 0, x: 24 },
  open: { opacity: 1, x: 0 },
};

const styles = `
.nav .pearl-button {
  display: grid; place-items: center; cursor: pointer;
  color: #5a1230;
  background: radial-gradient(circle at 30% 25%, #fff, #fbeede 55%, #e9cfa6);
  border: 1px solid #b8892d;
  box-shadow: 0 8px 22px rgb(90 18 48 / .28), inset 0 0 10px #fff;
}
.nav .pearl-button .icon { display: grid; place-items: center; }
.nav .pearl-button .ring {
  position: absolute; inset: -5px; border-radius: inherit;
  border: 1px solid #b8892d; pointer-events: none;
}
.nav nav {
  transform-origin: bottom right;
  background: linear-gradient(160deg, #fffdf9, #f8ead9);
  border: 3px double #b8892d; border-radius: 22px;
  box-shadow: 0 24px 50px -12px rgb(90 18 48 / .4);
}
.nav nav a, .nav nav button {
  position: relative; isolation: isolate; color: #5a1230;
}
.nav nav .glow {
  position: absolute; inset: 0; z-index: -1; border-radius: 12px;
  background: linear-gradient(90deg, #f6dc8b88, #f7b2bd66);
}
.nav :focus-visible { outline: 2px solid #5a1230; outline-offset: 2px; }
`;

export default function Navigation({ onReplay }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const container = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!container.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current.focus();
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', escape);
      setHovered(null);
    };
  }, [open]);

  const glow = (id) => ({
    onPointerEnter: () => setHovered(id),
    onFocus: () => setHovered(id),
    children: hovered === id && <motion.span layoutId="nav-glow" className="glow" />,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="nav fixed-control" ref={container}>
        <style dangerouslySetInnerHTML={{ __html: styles }} />

        <motion.button className="pearl-button" ref={trigger} aria-label={open ? 'Close menu' : 'Menu'}
          aria-expanded={open} aria-controls={open ? 'contents' : undefined} onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          {!open && (
            <motion.span className="ring" aria-hidden="true"
              animate={{ scale: [1, 1.35], opacity: [0.8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }} />
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span className="icon" key={open ? 'x' : 'menu'}
              initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              {open ? <X size={21} /> : <Menu size={22} strokeWidth={1.5} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>

        <AnimatePresence>
          {open && (
            <motion.nav id="contents" aria-label="Wedding invitation"
              variants={panel} initial="closed" animate="open" exit="closed"
              onPointerLeave={() => setHovered(null)}>
              {links.map(([id, label]) => {
                const { children, ...events } = glow(id);
                return (
                  <motion.a key={id} href={'#' + id} variants={item} whileHover={{ x: 6 }}
                    onClick={() => setOpen(false)} {...events}>
                    {children}{label}
                  </motion.a>
                );
              })}
              <motion.button variants={item} whileTap={{ scale: 0.95 }}
                onPointerEnter={() => setHovered('replay')} onFocus={() => setHovered('replay')}
                onClick={() => { setOpen(false); onReplay(); }}>
                {hovered === 'replay' && <motion.span layoutId="nav-glow" className="glow" />}
                <RotateCcw size={14} />Replay opening
              </motion.button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}