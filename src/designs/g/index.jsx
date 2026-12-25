import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SharedHeader from '../shared/Header';
import SharedFooter from '../shared/Footer';
import { createSwell } from './blocks';
import { Arrow, Ask, Ledger, Picture, Steps } from './parts';
import { HowItWorks, WhoWeHelp } from './extra';
import { TRAINING, COACHING, HOME_STEPS, EDUCATION, AIMS, QUESTIONS } from './copy';
import '../shared/base.css';
import './design.css';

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

      <section className="wrap ways">
        <h2>Two services, one direction</h2>
        <p className="ways-lead">
          Training gives you the knowledge. Customer care helps you put it to work in your own
          business.
        </p>
        <Link to="/services/training-xalc2" className="panel way">
          <h3>Training courses</h3>
          <p>
            More than 200 recorded lessons, with short quizzes along the way and a full interactive
            test at the end of each course.
          </p>
          <Arrow />
        </Link>
        <Link to="/services/coaching-npxcw" className="panel way">
          <h3>24/7 customer care</h3>
          <p>
            Weekly 1-on-1 coaching, a dedicated account specialist and help with planning the
            future of your business.
          </p>
          <Arrow />
        </Link>
      </section>

      <Steps title="From first goal to steady growth" items={HOME_STEPS} />

      <section className="band">
        <div className="wrap partner">
          <div className="partner-words">
            <h3>Partner with an industry expert</h3>
            <h3 className="lead">
              Business can be daunting, whether you are just starting out or have years behind you.
            </h3>
            <h3>We&rsquo;ll guide you through it.</h3>
            <p>
              A new business meets questions it has never had to answer. An established one can
              outgrow the answers it has always relied on. In both cases, an expert at your side
              helps you see the situation clearly and choose your next step.
            </p>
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
        <div className="copy">
          <h2>
            Your <strong>education plan</strong>, built by our team around your goals.
          </h2>
          <p>
            No two businesses need to learn the same things in the same order. We begin with what
            you want to achieve, look at what you need to get there, and build the plan from that.
          </p>
        </div>
        <Picture name="plan" />
      </section>

      <section className="wrap">
        <div className="panel education">
          <div className="education-head">
            <h2>Education</h2>
            <Picture name="five" />
          </div>
          <div className="index">
            {EDUCATION.map(([name, text]) => (
              <div key={name} className="entry">
                <h4>{name}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Ledger
        title="What we help organizations do"
        lead="Education is most useful when it changes how an organization works. These are the four things we aim for."
        items={AIMS}
      />

      <section className="wrap help">
        <h2>How we can help</h2>
        <div className="cells cells--rise">
          <div className="cell">
            <Picture name="one" />
            <h4>Bring your ideas to life</h4>
            <p>
              Every business begins with an idea. You may be launching something new, or looking for
              tools to improve the performance of the business you already have. Either way, we help you turn the
              idea into a plan.
            </p>
          </div>
          <div className="cell">
            <Picture name="two" />
            <h4>Build your confidence</h4>
            <p>
              The beginning can be intimidating. Learn the fundamentals of your industry, educate
              yourself and your customers, and gain the confidence to explore. Once the basics are in place, the next decision is easier to
              make.
            </p>
          </div>
          <div className="cell">
            <Picture name="four" />
            <h4>Expand your potential</h4>
            <p>
              We want to help you reach your full potential, whether you are a new company in need of
              a roadmap or a mature business ready to rise above its current limits.
              We start from where you are today.
            </p>
          </div>
        </div>
      </section>

      <Ask
        picture="join"
        title="Where do you want to take your business?"
        text="Tell us about your goals, and let’s talk about the plan that could get you there."
      />
    </main>
  );
}

function Services() {
  return (
    <main>
      <section className="wrap split intro">
        <div className="copy">
          <h2>
            <Link to="/join" className="link">
              Become a partner
            </Link>{' '}
            and gain full access to our services.
          </h2>
          <p>
            Partnership brings learning and support together: courses to build your knowledge, and
            people to help you use it.
          </p>
        </div>
        <Picture name="keyhole" />
      </section>

      <section className="wrap doors">
        <Link to="/services/training-xalc2" className="panel door">
          <Picture name="video" />
          <h3>Training courses</h3>
          <Arrow />
          <p>Build your knowledge with recorded lessons, quizzes and a full test for each course.</p>
        </Link>
        <Link to="/services/coaching-npxcw" className="panel door">
          <Picture name="dial" />
          <h3>24/7 customer care</h3>
          <Arrow />
          <p>Get answers, weekly coaching and a clear view of where your business is heading.</p>
        </Link>
      </section>

      <Ledger title="Common questions" items={QUESTIONS} />

      <Ask
        title="Questions before you begin?"
        text="Write to us and ask. It helps to tell us a little about your business and what you want to achieve."
      />
    </main>
  );
}

function ServiceDetail({ title, intro, items, stepsTitle, steps, fitTitle, fit, next }) {
  return (
    <main>
      <section className="wrap split intro">
        <div className="copy">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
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
      </section>
      <Steps title={stepsTitle} items={steps} />
      <Ledger title={fitTitle} items={fit} />
      <section className="wrap">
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

const LINKS = [
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/how-it-works', 'How it works'],
  ['/who-we-help', 'Who we help'],
  ['/join', 'Join'],
];
const Header = () => <SharedHeader links={LINKS} />;

export default {
  Header,
  Footer,
  Home,
  About,
  Services,
  ServiceDetail,
  extraPages: [
    ['/how-it-works', HowItWorks],
    ['/who-we-help', WhoWeHelp],
  ],
  services: { TRAINING, COACHING },
  joinIntro: 'Tell us who you are and how to reach you. If you prefer to write, our email address is below.',
  joinBackdrop: <Picture name="envelope" />,
};
