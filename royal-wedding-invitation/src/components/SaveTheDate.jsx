import {motion} from 'framer-motion';import d from '../data/weddingDetails';import {reveal} from '../animations/reveal';
export default function SaveTheDate(){const [y,m,day]=d.date.split('-').map(Number);const first=new Date(y,m-1,1);
 const cells=[...Array(first.getDay()).fill(''),...Array.from({length:new Date(y,m,0).getDate()},(_,i)=>i+1)];
 const ics=()=>{const s=d.date.replaceAll('-',''),n=new Date(y,m-1,day+1),p=v=>String(v).padStart(2,'0');
  const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding//EN','BEGIN:VEVENT',`UID:${s}@wedding`,`DTSTAMP:${s}T000000Z`,`DTSTART;VALUE=DATE:${s}`,`DTEND;VALUE=DATE:${n.getFullYear()}${p(n.getMonth()+1)}${p(n.getDate())}`,`SUMMARY:${d.bride} & ${d.groom} Wedding`,`LOCATION:${d.place}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 return <section id="date" className="paper !bg-[#efd0e0] py-16 px-6 text-center"><h2 className="script text-4xl mb-8">Save the date</h2>
 <motion.div {...reveal} className="relative bg-[#f8e3ea] rounded-t-[45%] border-4 border-double border-[#c49a45] shadow-xl px-4 pt-14 pb-8">
  <div className="swing absolute left-[calc(50%-28px)] -top-6 w-14 h-14 rounded-full bg-[#661c50] text-[#f3d98b] grid place-items-center text-xl shadow-lg">ॐ</div>
  <h3 className="script text-4xl mb-4">{first.toLocaleString('en',{month:'long'})} {y}</h3>
  <div className="grid grid-cols-7 gap-y-3 text-lg">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(x=><b key={x}>{x}</b>)}
  {cells.map((c,i)=><span key={i} className="relative">{c}{c===day&&<motion.svg viewBox="0 0 40 40" className="absolute -top-2 left-1/2 -ml-5 w-10 overflow-visible" whileInView={{scale:[1,1,1.2,1]}} viewport={{once:true}} transition={{delay:2.4,duration:.8}}>
   <motion.path d="M20 35C-8 18 4-2 20 11C36-2 48 18 20 35Z" fill="none" stroke="#8b1e5b" strokeWidth="2" initial={{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{delay:.8,duration:1.6}}/></motion.svg>}</span>)}</div>
  <p className="script text-2xl mt-4">{first.toLocaleString('en',{month:'long'})} {day}, {y}</p></motion.div>
 <button onClick={ics} className="mt-6 underline text-lg">Add to calendar</button></section>}
