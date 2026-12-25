// Building blocks shared by the pages of design G
import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOnView } from './blocks';
import palm from '../../assets/blocks/palm.webp';
import join from '../../assets/blocks/join.webp';
import summit from '../../assets/blocks/summit.webp';
import plan from '../../assets/blocks/plan.webp';
import five from '../../assets/blocks/five.webp';
import one from '../../assets/blocks/one.webp';
import two from '../../assets/blocks/two.webp';
import four from '../../assets/blocks/four.webp';
import keyhole from '../../assets/blocks/keyhole.webp';
import video from '../../assets/blocks/video.webp';
import dial from '../../assets/blocks/dial.webp';
import question from '../../assets/blocks/question.webp';
import envelope from '../../assets/blocks/envelope.webp';
import route from '../../assets/blocks/route.webp';
import steps from '../../assets/blocks/steps.webp';

const STILLS = { palm, join, summit, plan, five, one, two, four, keyhole, video, dial, question, envelope, route, steps };

// A block picture. It builds itself once when it comes into view; without WebGL, or with reduced
// motion, the finished still is shown instead.
export function Picture({ name }) {
  const canvas = useRef(null);
  const [live, setLive] = useState(false);
  useLayoutEffect(() => {
    setLive(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    try {
      return buildOnView(canvas.current, name, () => setLive(true)) || undefined;
    } catch {
      return undefined;
    }
  }, [name]);
  return (
    <div className={`picture ${live ? 'is-live' : ''}`} aria-hidden="true">
      <img src={STILLS[name]} alt="" width="1500" height="1000" />
      <canvas ref={canvas} />
    </div>
  );
}

export const Arrow = ({ back }) => (
  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <path d={back ? 'M21 12H4M11 5l-7 7 7 7' : 'M3 12h17M13 5l7 7-7 7'} />
  </svg>
);

export const Steps = ({ title, items }) => (
  <section className="wrap steps">
    <h2>{title}</h2>
    <ol>
      {items.map(([name, text]) => (
        <li key={name}>
          <h4>{name}</h4>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  </section>
);

// A heading beside a ruled list of short entries
export const Ledger = ({ title, lead, items }) => (
  <section className="wrap ledger">
    <div className="ledger-head">
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
    <div>
      {items.map(([name, text]) => (
        <div key={name} className="entry">
          <h4>{name}</h4>
          <p>{text}</p>
        </div>
      ))}
    </div>
  </section>
);

export const Ask = ({ title, text, picture = 'question' }) => (
  <section className="band">
    <div className="wrap split ask">
      <div className="copy">
        <p className="ask-line">{title}</p>
        <p className="ask-text">{text}</p>
        <Link to="/join" className="btn">
          Contact us
        </Link>
      </div>
      <Picture name={picture} />
    </div>
  </section>
);
