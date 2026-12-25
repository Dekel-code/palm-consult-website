import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createLandscape } from './blocks';
import { FACTS, HOME_STEPS } from './copy';
import { GuideList } from './education';
import { GUIDES } from './guides';
import landscape from '../../assets/blocks/landscape.webp';
import { Arrow, Columns, Picture, Section, calm, keep } from './parts';

function Landscape() {
  const canvas = useRef(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    try {
      return createLandscape(canvas.current, { still: calm() });
    } catch {
      setStill(true); // No WebGL
      return undefined;
    }
  }, []);
  return still ? (
    <img src={landscape} alt="" className="landscape" />
  ) : (
    <canvas ref={canvas} className="landscape" aria-hidden="true" />
  );
}

function Areas() {
  const [picked, setPicked] = useState(0);
  return (
    <Section ground="paper" className="areas">
      <div>
        <h2>Five areas that keep a business running well</h2>
        <p className="lead">
          Our education covers five practical areas. Each one has a short guide that you can read
          right now.
        </p>
        <GuideList picked={picked} onPick={setPicked} />
      </div>
      <Picture name={GUIDES[picked].picture} tone="day" />
    </Section>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Landscape />
        <div className="wrap">
          <h1>Take control of your business</h1>
          <p>
            Training, coaching and practical guidance for businesses that want to follow their
            numbers, organize their work and grow with confidence.
          </p>
          <div className="buttons">
            <Link to="/join" className="btn btn--main">
              Join now
            </Link>
            <Link to="/how-it-works" className="btn btn--line">
              See how it works
            </Link>
          </div>
        </div>
      </section>

      <section className="facts">
        <dl className="wrap">
          {FACTS.map(([value, text]) => (
            <div key={value}>
              <dt>{keep(value)}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section className="split thrive">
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
      </Section>

      <Areas />

      <Section className="ways">
        <h2>Two services, one direction</h2>
        <p className="lead">
          Training gives you the knowledge. Customer care helps you put it to work in your own
          business.
        </p>
        <Link to="/services/training-xalc2" className="panel way">
          <h3>Training courses</h3>
          <p>
            More than 200 recorded lessons, with short quizzes along the way and a full interactive
            test at the end of each course.
          </p>
          <span className="more">
            See the courses
            <Arrow />
          </span>
          <Picture name="video" />
        </Link>
        <Link to="/services/coaching-npxcw" className="panel way">
          <h3>24/7 customer care</h3>
          <p>
            {keep(
              'Weekly 1-on-1 coaching, a dedicated account specialist and help with planning the future of your business.'
            )}
          </p>
          <span className="more">
            See how we support you
            <Arrow />
          </span>
          <Picture name="dial" />
        </Link>
      </Section>

      <Columns
        numbered
        title="From first goal to steady growth"
        lead="Each partnership moves through four steps. What you learn along the way depends on your goals."
        items={HOME_STEPS}
      />

      <Section ground="band" className="partner">
        <div className="partner-words">
          <h3>Partner with an industry expert</h3>
          <h2>
            Business can be daunting, whether you are just starting out or have years behind you.
          </h2>
          <h3>We&rsquo;ll guide you through it.</h3>
          <p>
            A new business meets questions it has never had to answer. An established one can
            outgrow the answers it has always relied on. In both cases, an expert at your side
            helps you see the situation clearly and choose your next step.
          </p>
        </div>
        <Picture name="join" />
      </Section>

      <Section ground="paper" className="who">
        <div>
          <h2>For the first step, and for the next one</h2>
          <p className="lead">
            Some businesses begin with an idea. Others have years of experience behind them. Both
            move forward with a clear goal.
          </p>
          <Link to="/who-we-help" className="btn btn--line">
            See who we help
          </Link>
        </div>
        <div>
          <Picture name="one" tone="day" />
          <h3>New businesses</h3>
          <p>
            You have an idea and the drive to make it work. We help you learn the fundamentals in a
            sensible order.
          </p>
        </div>
        <div>
          <Picture name="four" tone="day" />
          <h3>Established businesses</h3>
          <p>
            You have experience, and a feeling that more is possible. We help you take a fresh look
            and move past your current limits.
          </p>
        </div>
      </Section>

      <Section className="split closing">
        <div className="copy">
          <h2>Let&rsquo;s build a bigger, stronger business</h2>
          <p className="lead">We&rsquo;ll be with you at every step.</p>
          <Link to="/join" className="btn btn--main">
            Join now
          </Link>
        </div>
        <Picture name="peak" />
      </Section>
    </main>
  );
}
