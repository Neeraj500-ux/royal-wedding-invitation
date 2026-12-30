import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, RotateCcw, X } from 'lucide-react';

const links = [
  ['home', 'Home'], ['invitation', 'Our invitation'], ['date', 'Save the date'], ['events', 'Celebrations'],
];

export default function Navigation({ onReplay }) {
  const [open, setOpen] = useState(false);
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
    };
  }, [open]);

  return (
    <div className="nav fixed-control" ref={container}>
      <button className="pearl-button" ref={trigger} aria-label={open ? 'Close menu' : 'Menu'}
        aria-expanded={open} aria-controls={open ? 'contents' : undefined} onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={22} strokeWidth={1.5} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav id="contents" aria-label="Wedding invitation"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.23 }}>
            {links.map(([id, label]) => (
              <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <button onClick={onReplay}><RotateCcw size={14} />Replay opening</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
