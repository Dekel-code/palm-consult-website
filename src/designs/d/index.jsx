import { Link, NavLink } from 'react-router-dom';
import { PalmLogo, PalmMark } from '../../components/PalmLogo';
import Footer from '../shared/Footer';
import { useJoystick, useMural } from './motion';
import { Balloon, Bulb, Clock, Cool, Hands, Joystick, Plant, Play, Query, SIGNS, Stairs, WeedArt } from './art';
import '../shared/base.css';
import './design.css';

function Header() {
  return (
    <header className="bar">
      <Link to="/" className="bar-logo" aria-label="Palm Consult Home">
        <PalmLogo />
      </Link>
      <nav aria-label="Primary Navigation">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/join">Join</NavLink>
        <Link to="/join" className="bar-cta">
          Join Now
        </Link>
      </nav>
    </header>
  );
}

function Home() {
  const mural = useMural();
  const stick = useJoystick();
  return (
    <main ref={mural}>
      <div className="reel">
        <div className="window">
          <div className="track">
            <section className="panel p-hero" data-panel ref={stick}>
              <WeedArt className="w1" fill="#4a5bff" n={6} />
              <h1 className="elastic">
                <span>Take </span>
                <span>control </span>
                <span>of your </span>
                <span>business</span>
              </h1>
              <Joystick />
              <Link to="/join" className="btn btn--lemon">
                Join now
              </Link>
            </section>

            <section className="panel p-thrive" data-panel>
              <h2>We&rsquo;re here to help you thrive</h2>
              <Plant />
              <div className="note">
                <p>
                  After a decade of personal and professional experience, we have founded{' '}
                  <strong>Palm Consult</strong> to help educate and grow your business. With our
                  comprehensive guided resources, you&rsquo;ll unearth renewed confidence and
                  knowledge to help your business thrive.
                </p>
                <Link to="/about" className="btn btn--ink">
                  Learn more
                </Link>
              </div>
            </section>

            <section className="panel p-partner" data-panel>
              <WeedArt className="w2" fill="#ffb800" n={6} />
              <h3>Partner with an industry expert!</h3>
              <h3 className="lead">
                The world can be an intimidating place both for new and experienced businesses;
              </h3>
              <Hands />
              <h3 className="shout">let us hold your hand!</h3>
            </section>

            <section className="panel p-closing" data-panel>
              <Stairs />
              <div>
                <h1>Let&rsquo;s make your business bigger and stronger</h1>
                <h4>We&rsquo;ll be with you every step of the way.</h4>
                <Link to="/join" className="btn btn--ink">
                  Join now
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

const Brick = ({ children, i }) => (
  <span className="brick" style={{ '--i': i }}>
    {children}
  </span>
);

const ROWS = [
  'Maintaining key performance indicators.',
  'Building and monitoring workflow methodology.',
  'Maintaining an automatic reporting system.',
  'Building an online academy.',
  'Creating support manuals.',
];

function About() {
  return (
    <main>
      <section className="wall">
        <h2>
          <Brick i={0}>Our</Brick> <Brick i={1}>team</Brick> <Brick i={2}>will</Brick>{' '}
          <Brick i={3}>build</Brick> <Brick i={4}>your</Brick>{' '}
          <strong>
            <Brick i={5}>Educational</Brick> <Brick i={6}>plan</Brick>
          </strong>{' '}
          <Brick i={7}>according</Brick> <Brick i={8}>to</Brick> <Brick i={9}>your</Brick>{' '}
          <Brick i={10}>goals.</Brick>
        </h2>
      </section>

      <section className="lessons">
        <h2>Education</h2>
        {ROWS.map((row, i) => (
          <div className="lesson" key={row}>
            <p>{row}</p>
            {SIGNS[i]}
          </div>
        ))}
      </section>

      <section className="help">
        <h2>We can help.</h2>
        <div className="poster poster--1">
          <div>
            <h4>Bring your ideas to life</h4>
            <p>
              It all begins with an idea. Maybe you want to launch a new business. Maybe you want
              tools to improve the performance of your existing one.
            </p>
          </div>
          <Bulb />
        </div>
        <div className="poster poster--2">
          <div>
            <h4>Build your confidence</h4>
            <p>
              It can be intimidating in the beginning. Learn the industry basics and educate
              yourself and your customers to gain confidence and explore.
            </p>
          </div>
          <Cool />
        </div>
        <div className="poster poster--3">
          <div>
            <h4>Expand your potential</h4>
            <p>
              We want to help you meet your maximum potential, whether it&rsquo;s a new company
              that needs a guideline map or a mature business that wants to rise above its current
              boundaries.
            </p>
          </div>
          <Balloon />
        </div>
      </section>
    </main>
  );
}

function Services() {
  return (
    <main>
      <section className="access">
        <h2>
          Gain full access to our services when you <Link to="/join">become a partner.</Link>
        </h2>
      </section>
      <section className="doors">
        <Link to="/services/training-xalc2" className="door door--1">
          <Play />
          <h3>Training courses</h3>
        </Link>
        <Link to="/services/coaching-npxcw" className="door door--2">
          <Clock />
          <h3>24/7 Customer care</h3>
        </Link>
      </section>
      <section className="ask">
        <Query />
        <div>
          <p>Questions before getting started?</p>
          <Link to="/join" className="btn btn--ink">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}

function ServiceDetail({ title, items, next }) {
  const care = Boolean(next.back);
  return (
    <main className={care ? 'care' : 'training'}>
      <section className="cover">
        <h1>{title}</h1>
        {care ? <Clock /> : <Play />}
      </section>
      <section className="kit">
        <h3>What&rsquo;s included</h3>
        <div>
          {items.map(([name, text]) => (
            <div className="card" key={name}>
              <h4>{name}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <Link to={next.to} className="next">
        <span>{next.label}</span>
        <svg viewBox="0 0 120 64" fill="none" stroke="currentColor" strokeWidth="12" aria-hidden="true">
          <path d={next.back ? 'M120 32H12M38 6 12 32l26 26' : 'M0 32h108M82 6l26 26-26 26'} />
        </svg>
      </Link>
    </main>
  );
}

const stamp = (
  <div className="stamp" aria-hidden="true">
    <PalmMark />
  </div>
);

export default { Header, Footer, Home, About, Services, ServiceDetail, joinBackdrop: stamp };
