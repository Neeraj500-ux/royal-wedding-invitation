import d from '../data/weddingDetails';import Flowers from './Flowers';
export default ()=><div className="relative h-full bg-[#fbeff0] border-4 border-double border-[#c49a45] p-6 text-center flex flex-col justify-center gap-3 text-lg">
<Flowers className="top-0 left-0 !w-20"/><Flowers className="bottom-0 right-0 !w-20 -scale-100"/>
<p>Dear family and friends,</p><p>{d.message}</p><p className="script text-4xl">{d.bride}</p><p className="text-base">{d.brideFamily}</p><p className="script text-4xl">{d.groom}</p><p className="text-base">{d.groomFamily}</p><p className="script text-2xl">{d.closing}</p></div>;
