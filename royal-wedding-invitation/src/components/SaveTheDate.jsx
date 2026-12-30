import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Check } from 'lucide-react';
import details from '../data/weddingDetails';
import { reveal } from '../animations/reveal';
import { Monogram } from './Ornaments';

const [year, month, day] = details.date.split('-').map(Number);
const wedding = new Date(year, month - 1, day);
const first = new Date(year, month - 1, 1);
const cells = [
  ...Array(first.getDay()).fill(''),
  ...Array.from({ length: new Date(year, month, 0).getDate() }, (_, i) => i + 1),
];

function calendarFile() {
  const stamp = date => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const start = details.date.replaceAll('-', '');
  // All-day events use a calendar date and an exclusive end date, independent of guest time zone.
  const end = stamp(new Date(Date.UTC(year, month - 1, day + 1))).slice(0, 8);
  const escape = text => text.replace(/[\\,;]/g, '\\$&').replace(/\r?\n/g, '\\n');
  const content = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT',
    'UID:' + start + '-' + details.bride + '-' + details.groom + '@wedding',
    'DTSTAMP:' + stamp(new Date()), 'DTSTART;VALUE=DATE:' + start, 'DTEND;VALUE=DATE:' + end,
    'SUMMARY:' + escape(details.bride + ' & ' + details.groom + ' Wedding'),
    'LOCATION:' + escape(details.place), 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
  return URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }));
}

export default function SaveTheDate() {
  const [saved, setSaved] = useState(false);
  const reduced = useReducedMotion();

  function download() {
    const link = document.createElement('a');
    link.href = calendarFile();
    link.download = 'wedding.ics';
    link.click();
    setSaved(true);
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);
  }

  return (
    <section id="date" className="date-spread spread" aria-labelledby="date-title">
      <div className="date-photo">
        <motion.img src="images/mandap.webp" alt="A flower-covered mandap overlooking the hills"
          loading="lazy" initial={{ scale: 1.08 }} whileInView={{ scale: 1 }}
          viewport={{ once: true }} transition={{ duration: 2, ease: 'easeOut' }} />
      </div>
      <motion.div className="date-content" {...reveal}>
        <h2 id="date-title">Save the <em>date</em></h2>
        <div className="calendar">
          <motion.div className="calendar-seal"
            initial={{ rotateY: -90 }} whileInView={{ rotateY: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.25, duration: 0.85 }}>
            <Monogram />
          </motion.div>
          <h3><span className="script">{first.toLocaleString('en', { month: 'long' })}</span> {year}</h3>
          <div className="calendar-grid" aria-hidden="true">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <b key={d}>{d}</b>)}
            {cells.map((number, index) => (
              <span key={index} className={number === day ? 'wedding-day' : ''}>
                {number}
                {number === day && (
                  <motion.svg viewBox="0 0 44 44"
                    whileInView={{ scale: [1, 1.18, 1] }} viewport={{ once: true }}
                    transition={{ delay: 1.5, duration: 0.6 }}>
                    <motion.path d="M22 39C-13 13 8 -1 22 12C35 -1 57 13 22 39Z" fill="none"
                      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
                      initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }} transition={{ delay: 0.5, duration: 1.35, ease: 'easeInOut' }} />
                  </motion.svg>
                )}
              </span>
            ))}
          </div>
          <time dateTime={details.date}>
            {wedding.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </div>
        <button className="primary" onClick={download} aria-live="polite">
          {saved ? <><Check size={17} /> Download again</> : <><CalendarPlus size={17} /> Add to calendar</>}
        </button>
      </motion.div>
    </section>
  );
}
