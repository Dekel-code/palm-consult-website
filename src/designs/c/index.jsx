import { Link, NavLink } from 'react-router-dom';
import { PalmLogo } from '../../components/PalmLogo';
import Footer from '../shared/Footer';
import Stage from './Stage';
import '../shared/base.css';
import './design.css';

const Mark = ({ children }) => <span className="mark">{children}</span>;

function Header() {
  return (
    <header>
      <Link to="/" className="logo" aria-label="Palm Consult Home">
        <PalmLogo />
      </Link>
      <nav className="dock" aria-label="Primary Navigation">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/join">Join</NavLink>
        <Link to="/join" className="dock-cta">
          Join Now
        </Link>
      </nav>
    </header>
  );
}

function WaveFooter() {
  return (
    <div className="under">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70C160 10 300 10 480 60s330 60 500 10 300-50 460 10v50H0z" />
      </svg>
      <Footer />
    </div>
  );
}

function Home() {
  return (
    <main>
      <section className="scene hero" data-scene>
        <div className="hold light">
          <h1>
            Take control of <Mark>your</Mark> business
          </h1>
          <Link to="/join" className="btn btn--sun">
            Join now
          </Link>
        </div>
      </section>

      <section className="scene thrive" data-scene>
        <div className="hold">
          <h2>
            We&rsquo;re here to help <Mark>you</Mark> thrive
          </h2>
          <div className="slab">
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
        </div>
      </section>

      <section className="scene partner" data-scene>
        <div className="hold">
          <h3>Partner with an industry expert!</h3>
          <h3 className="lead">
            The world can be an intimidating place both for new and experienced businesses;
          </h3>
          <h3>let us hold your hand!</h3>
        </div>
      </section>

      <section className="scene closing" data-scene>
        <div className="hold light">
          <h1>Let&rsquo;s make your business bigger and stronger</h1>
          <h4>We&rsquo;ll be with you every step of the way.</h4>
          <Link to="/join" className="btn btn--sun">
            Join now
          </Link>
        </div>
      </section>
    </main>
  );
}

function About() {
  return (
    <main>
      <section className="scene about-hero" data-scene>
        <div className="hold">
          <h2>
            Our team will build your{' '}
            <strong>
              Educational <Mark>plan</Mark>
            </strong>{' '}
            according to your <Mark>goals.</Mark>
          </h2>
        </div>
      </section>

      <section className="scene education" data-scene>
        <div className="hold">
          <h2>Education</h2>
          <div className="steps">
            <p>Maintaining key performance indicators.</p>
            <p>Building and monitoring workflow methodology.</p>
            <p>Maintaining an automatic reporting system.</p>
            <p>Building an online academy.</p>
            <p>Creating support manuals.</p>
          </div>
        </div>
      </section>

      <section className="scene help" data-scene>
        <div className="hold">
          <h2>We can help.</h2>
          <div className="trio">
            <div className="slab">
              <h4>Bring your ideas to life</h4>
              <p>
                It all begins with an idea. Maybe you want to launch a new business. Maybe you
                want tools to improve the performance of your existing one.
              </p>
            </div>
            <div className="slab">
              <h4>Build your confidence</h4>
              <p>
                It can be intimidating in the beginning. Learn the industry basics and educate
                yourself and your customers to gain confidence and explore.
              </p>
            </div>
            <div className="slab">
              <h4>Expand your potential</h4>
              <p>
                We want to help you meet your maximum potential, whether it&rsquo;s a new company
                that needs a guideline map or a mature business that wants to rise above its
                current boundaries.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const Arrow = ({ back }) => (
  <svg className="arrow" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="7" aria-hidden="true">
    <path d={back ? 'M60 32H8M30 8 6 32l24 24' : 'M4 32h52M34 8l24 24-24 24'} />
  </svg>
);

function Services() {
  return (
    <main>
      <section className="scene services-intro" data-scene>
        <div className="hold light">
          <h2>
            Gain full access to our services when you{' '}
            <Link to="/join" className="mark">
              become a partner.
            </Link>
          </h2>
        </div>
      </section>
      <section className="scene door" data-scene>
        <Link to="/services/training-xalc2" className="hold">
          <h3>Training courses</h3>
          <Arrow />
        </Link>
      </section>
      <section className="scene door" data-scene>
        <Link to="/services/coaching-npxcw" className="hold light">
          <h3>24/7 Customer care</h3>
          <Arrow />
        </Link>
      </section>
      <section className="scene ask" data-scene>
        <div className="hold">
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
  const light = next.back ? 'light' : '';
  return (
    <main>
      <section className="scene detail-hero" data-scene>
        <div className={`hold ${light}`}>
          <h1>{title}</h1>
        </div>
      </section>
      <section className="scene included" data-scene>
        <div className={`hold ${light}`}>
          <h3>What&rsquo;s included</h3>
          <div className="deck">
            {items.map(([name, text]) => (
              <div key={name} className="slab">
                <h4>{name}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <Link to={next.to} className="next">
            <span>{next.label}</span>
            <Arrow back={next.back} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default { Header, Footer: WaveFooter, Stage, Home, About, Services, ServiceDetail };
