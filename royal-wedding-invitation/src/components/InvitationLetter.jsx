import details from '../data/weddingDetails';
import { Divider } from './Ornaments';

export default function InvitationLetter({ hidden }) {
  return (
    <article id="letter" className="letter" aria-hidden={hidden}>
      <p className="greeting">Dear family and friends,</p>
      <p>{details.message}</p>
      <Divider />
      <div className="families">
        <div><span>{details.bride}</span>{details.brideFamily}</div>
        <i>&amp;</i>
        <div><span className="script">{details.groom}</span>{details.groomFamily}</div>
      </div>
      <Divider />
      <p className="closing">{details.closing}</p>
    </article>
  );
}
