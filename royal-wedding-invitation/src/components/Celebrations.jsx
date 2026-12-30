import {motion} from 'framer-motion';import d from '../data/weddingDetails';import {reveal} from '../animations/reveal';import Flowers from './Flowers';
export default ()=><section id="events" className="paper py-16 px-6 pb-28 text-center"><h2 className="script text-4xl mb-8">The celebrations</h2>
{d.events.map(e=><motion.article {...reveal} key={e.name} className="relative mb-8 bg-[#fbeff0] rounded-t-full border-4 border-double border-[#c49a45] overflow-hidden pb-6 shadow-xl">
<div className="relative h-44 bg-[#d7b4dc]">{e.image?<img loading="lazy" src={e.image} alt={e.name} className="w-full h-full object-cover"/>:<Flowers className="left-[calc(50%-72px)] top-6"/>}</div>
<h3 className="script text-4xl mt-3">{e.name}</h3><p className="text-lg">{e.date}, {e.time}<br/>{e.venue}</p></motion.article>)}</section>;
