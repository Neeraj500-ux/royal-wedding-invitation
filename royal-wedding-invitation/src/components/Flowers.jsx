const spots=[[30,30,28],[74,22,18],[22,76,19],[64,62,13],[112,16,11],[14,118,11]];
export default function Flowers({className=''}){return <svg aria-hidden viewBox="0 0 140 140" className={'absolute pointer-events-none w-36 '+className}>
{spots.map(([x,y,r],i)=><g key={i} transform={`translate(${x} ${y})`}>
<ellipse rx={r*.5} ry={r*1.5} fill="#7d8b72" transform="rotate(-50)"/>
{[0,72,144,216,288].map(a=><circle key={a} r={r*.65} cx={r*.55} transform={`rotate(${a})`} fill={i%2?'#a866a0':'#d58ab5'} stroke="#f2c9df"/>)}
{[.65,.45,.25].map(k=><circle key={k} r={r*k} fill="#c46f9f" stroke="#f6d3e5"/>)}</g>)}</svg>}
