import details from '../data/weddingDetails';

export function Blessing({ full = false }) {
  return (
    <div className="blessing" lang="hi">
      <svg viewBox="0 0 88 78" aria-hidden="true" fill="none" stroke="currentColor"
        strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 4c-6 7-5 10 0 13 5-3 6-6 0-13Z" fill="currentColor" stroke="none"/>
        <path d="M40 18q-8-8-14-6 2 8 9 10m13-4q8-8 14-6-2 8-9 10M28 28q16-14 32 0M24 33q20-13 40 0"/>
        <path d="M28 36C15 27 9 33 4 39c11-2 7 21 24 16M60 36c13-9 19-3 24 3-11-2-7 21-24 16"/>
        <path d="M25 37c-1 9 13 11 13 21-1 11 7 16 15 13 10-4 7-16 2-14-5 2 1 6-5 7-5 0-5-8-2-13m15-14c-1 6-9 10-10 13M31 45l-3 7 6-2m23-5 3 7-5-2M40 35q4 4 8 0"/>
        <path d="M32 39q2 6 7 4m17-4q-2 6-7 4" fill="currentColor"/>
        <circle cx="44" cy="41" r="1.7" fill="currentColor" stroke="none"/>
      </svg>
      <span>{full ? '॥ श्री गणेशाय नमः ॥' : 'शुभ विवाह'}</span>
    </div>
  );
}

export function Names({ as: Tag = 'h1' }) {
  return (
    <Tag className="names">
      <span>{details.bride}</span>
      <span className="ampersand">&amp;</span>
      <span className="script">{details.groom}</span>
    </Tag>
  );
}

export function DateLine() {
  return (
    <p className="date-line">
      <time dateTime={details.date}>{details.dateText}</time>
      <span className="diamond" aria-hidden="true" />
      {details.place}
    </p>
  );
}

export function Divider() {
  return <span aria-hidden="true" className="divider"><span className="diamond" /></span>;
}

export function Monogram() {
  return <span className="monogram" aria-hidden="true">{details.bride[0]}<small>&amp;</small>{details.groom[0]}</span>;
}
