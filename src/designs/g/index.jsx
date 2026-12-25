import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../shared/Header';
import SharedFooter from '../shared/Footer';
import { buildOnView, createSwell } from './blocks';
import { TRAINING, COACHING } from './copy';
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
import '../shared/base.css';
import './design.css';

const STILLS = { palm, join, summit, plan, five, one, two, four, keyhole, video, dial, question, envelope };

// A block picture. It builds itself once when it comes into view; without WebGL, or with reduced
// motion, the finished still is shown instead.
function Picture({ name }) {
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

function Swell() {
  const canvas = useRef(null);
  useEffect(() => {
    try {
      return createSwell(canvas.current, {
        still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    } catch {
      return undefined; // No WebGL: the hero keeps its plain background.
    }
  }, []);
  return <canvas ref={canvas} className="swell" aria-hidden="true" />;
}

const Arrow = ({ back }) => (
  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <path d={back ? 'M21 12H4M11 5l-7 7 7 7' : 'M3 12h17M13 5l7 7-7 7'} />
  </svg>
);

function Home() {
  return (
    <main>
      <section className="hero">
        <Swell />
        <div className="wrap">
          <h1>Take control of your business</h1>
          <Link to="/join" className="btn btn--main">
            Join now
          </Link>
        </div>
      </section>

      <section className="wrap split thrive">
        <Picture name="palm" />
        <div className="copy">
          <h2>Here to help you thrive</h2>
          <p>
            After a decade of personal and professional experience, we founded{' '}
            <strong>Palm Consult</strong> to educate businesses and help them grow. Our
            comprehensive, guided resources give you the knowledge and renewed confidence to move
            yours forward.
          </p>
          <Link to="/about" className="btn btn--line">
            More about us
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap partner">
          <div className="partner-words">
            <h3>Partner with an industry expert</h3>
            <h3 className="lead">
              Business can be daunting, whether you are just starting out or have years behind you.
            </h3>
            <h3>We&rsquo;ll guide you through it.</h3>
          </div>
          <Picture name="join" />
        </div>
      </section>

      <section className="wrap split closing">
        <div className="copy">
          <h1>Let&rsquo;s build a bigger, stronger business</h1>
          <h4>We&rsquo;ll be with you at every step.</h4>
          <Link to="/join" className="btn btn--main">
            Join now
          </Link>
        </div>
        <Picture name="summit" />
      </section>
    </main>
  );
}

function About() {
  return (
    <main>
      <section className="wrap split intro">
        <h2>
          Your <strong>education plan</strong>, built by our team around your goals.
        </h2>
        <Picture name="plan" />
      </section>

      <section className="wrap">
        <div className="panel education">
          <div className="education-head">
            <h2>Education</h2>
            <Picture name="five" />
          </div>
          <div className="index">
            <p>Managing key performance indicators</p>
            <p>Designing and monitoring workflow methods</p>
            <p>Maintaining automated reporting</p>
            <p>Building an online academy</p>
            <p>Producing support manuals</p>
          </div>
        </div>
      </section>

      <section className="wrap help">
        <h2>How we can help</h2>
        <div className="cells cells--rise">
          <div className="cell">
            <Picture name="one" />
            <h4>Bring your ideas to life</h4>
            <p>
              Every business begins with an idea. You may be launching something new, or looking for
              tools to improve the performance of the business you already have.
            </p>
          </div>
          <div className="cell">
            <Picture name="two" />
            <h4>Build your confidence</h4>
            <p>
              The beginning can be intimidating. Learn the fundamentals of your industry, educate
              yourself and your customers, and gain the confidence to explore.
            </p>
          </div>
          <div className="cell">
            <Picture name="four" />
            <h4>Expand your potential</h4>
            <p>
              We want to help you reach your full potential, whether you are a new company in need of
              a roadmap or a mature business ready to rise above its current limits.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function Services() {
  return (
    <main>
      <section className="wrap split intro">
        <h2>
          <Link to="/join" className="link">
            Become a partner
          </Link>{' '}
          and gain full access to our services.
        </h2>
        <Picture name="keyhole" />
      </section>

      <section className="wrap doors">
        <Link to="/services/training-xalc2" className="panel door">
          <Picture name="video" />
          <h3>Training courses</h3>
          <Arrow />
        </Link>
        <Link to="/services/coaching-npxcw" className="panel door">
          <Picture name="dial" />
          <h3>24/7 customer care</h3>
          <Arrow />
        </Link>
      </section>

      <section className="band">
        <div className="wrap split ask">
          <div className="copy">
            <p className="ask-line">Questions before you begin?</p>
            <Link to="/join" className="btn">
              Contact us
            </Link>
          </div>
          <Picture name="question" />
        </div>
      </section>
    </main>
  );
}

function ServiceDetail({ title, items, next }) {
  return (
    <main>
      <section className="wrap split intro">
        <h1>{title}</h1>
        <Picture name={next.back ? 'dial' : 'video'} />
      </section>
      <section className="wrap included">
        <h3>What&rsquo;s included</h3>
        <div className="cells">
          {items.map(([name, text]) => (
            <div key={name} className="cell">
              <h4>{name}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <Link to={next.to} className="panel next">
          <span>{next.label}</span>
          <Arrow back={next.back} />
        </Link>
      </section>
    </main>
  );
}

const Footer = () => (
  <SharedFooter line="An education adviser that helps organizations identify and assess their needs, grow toward their targets, ensure compliance and make sound decisions." />
);

export default {
  Header,
  Footer,
  Home,
  About,
  Services,
  ServiceDetail,
  services: { TRAINING, COACHING },
  joinBackdrop: <Picture name="envelope" />,
};
