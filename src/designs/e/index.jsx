import { Link } from 'react-router-dom';
import Header from '../shared/Header';
import Footer from '../shared/Footer';
import { PalmMark } from '../../components/PalmLogo';
import academy from '../../assets/engravings/academy.png';
import column from '../../assets/engravings/column.png';
import goal from '../../assets/engravings/goal.png';
import pair from '../../assets/engravings/pair.png';
import rise from '../../assets/engravings/rise.png';
import tower from '../../assets/engravings/tower.png';
import { Rosette, lace } from './guilloche';
import '../shared/base.css';
import './design.css';

const Lace = ({ colour = '#5fa595' }) => (
  <div className="lace" style={{ backgroundImage: lace(colour) }} aria-hidden="true" />
);
const Plate = ({ src, className = '' }) => <img src={src} alt="" className={`plate ${className}`} />;
const Mark = ({ children }) => <em>{children}</em>;

function Home() {
  return (
    <main>
      <section className="note">
        <Rosette className="r1" colour="#2f7d70" petals={14} lines={46} amp={0.17} />
        <Rosette className="r2" colour="#2a7267" petals={18} lines={40} amp={0.12} twist={-1.2} />
        <div className="note-words">
          <h1>
            Take control of <Mark>your</Mark> business
          </h1>
          <Link to="/join" className="btn btn--red">
            Join now
          </Link>
        </div>
        <div className="cameo">
          <Plate src={column} />
        </div>
      </section>
      <Lace />

      <section className="thrive">
        <h2>
          We&rsquo;re here to help <Mark>you</Mark> thrive
        </h2>
        <div className="thrive-text">
          <p>
            After a decade of personal and professional experience, we have founded{' '}
            <strong>Palm Consult</strong> to help educate and grow your business. With our
            comprehensive guided resources, you&rsquo;ll unearth renewed confidence and knowledge
            to help your business thrive.
          </p>
          <Link to="/about" className="btn btn--line">
            Learn more
          </Link>
        </div>
        <Rosette className="r3" colour="#e2664a" petals={16} lines={44} amp={0.16} />
        <Rosette className="r4" colour="#0e6a5e" petals={10} lines={30} amp={0.2} twist={-0.7} />
      </section>

      <section className="partner">
        <h3>Partner with an industry expert!</h3>
        <Plate src={pair} />
        <h3 className="lead">
          The world can be an intimidating place both for new and experienced businesses;
        </h3>
        <h3 className="last">let us hold your hand!</h3>
      </section>

      <section className="closing">
        <Plate src={rise} />
        <div>
          <h1>Let&rsquo;s make your business bigger and stronger</h1>
          <h4>We&rsquo;ll be with you every step of the way.</h4>
          <Link to="/join" className="btn btn--red">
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
      <section className="about-hero">
        <Plate src={goal} />
        <h2>
          Our team will build your{' '}
          <strong>
            Educational <Mark>plan</Mark>
          </strong>{' '}
          according to your <Mark>goals.</Mark>
        </h2>
      </section>

      <section className="ledger">
        <h2>Education</h2>
        <div>
          <p>Maintaining key performance indicators.</p>
          <p>Building and monitoring workflow methodology.</p>
          <p>Maintaining an automatic reporting system.</p>
          <p>Building an online academy.</p>
          <p>Creating support manuals.</p>
        </div>
      </section>

      <Lace />
      <section className="help">
        <Rosette className="r1" colour="#2a7267" petals={20} lines={54} amp={0.14} />
        <h2>We can help.</h2>
        <div className="bonds">
          <div className="bond">
            <h4>Bring your ideas to life</h4>
            <p>
              It all begins with an idea. Maybe you want to launch a new business. Maybe you want
              tools to improve the performance of your existing one.
            </p>
            <Rosette colour="#e2664a" petals={8} lines={22} amp={0.2} />
          </div>
          <div className="bond">
            <h4>Build your confidence</h4>
            <p>
              It can be intimidating in the beginning. Learn the industry basics and educate
              yourself and your customers to gain confidence and explore.
            </p>
            <Rosette colour="#0e6a5e" petals={12} lines={22} amp={0.17} />
          </div>
          <div className="bond">
            <h4>Expand your potential</h4>
            <p>
              We want to help you meet your maximum potential, whether it&rsquo;s a new company
              that needs a guideline map or a mature business that wants to rise above its current
              boundaries.
            </p>
            <Rosette colour="#e2664a" petals={18} lines={22} amp={0.13} />
          </div>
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
      <section className="shares">
        <Link to="/services/training-xalc2" className="share">
          <Plate src={academy} />
          <h3>Training courses</h3>
        </Link>
        <Link to="/services/coaching-npxcw" className="share share--tall">
          <Plate src={tower} />
          <h3>24/7 Customer care</h3>
        </Link>
      </section>
      <Lace />
      <section className="ask">
        <Rosette className="r2" colour="#2f7d70" petals={16} lines={44} amp={0.15} />
        <p>Questions before getting started?</p>
        <Link to="/join" className="btn btn--paper">
          Contact us
        </Link>
      </section>
    </main>
  );
}

function ServiceDetail({ title, items, next }) {
  return (
    <main className={next.back ? 'care' : 'training'}>
      <section className="folio">
        <h1>{title}</h1>
        <Plate src={next.back ? tower : academy} />
      </section>
      <section className="terms">
        <h3>What&rsquo;s included</h3>
        <div>
          {items.map(([name, text]) => (
            <div key={name}>
              <h4>{name}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <Lace />
      <Link to={next.to} className="next">
        <svg viewBox="0 0 90 40" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d={next.back ? 'M90 20H3M21 2 3 20l18 18' : 'M0 20h87M69 2l18 18-18 18'} />
        </svg>
        <span>{next.label}</span>
      </Link>
    </main>
  );
}

const seal = (
  <div className="seal" aria-hidden="true">
    <Rosette colour="#ff9c84" petals={24} lines={26} inner={0.5} amp={0.1} />
    <PalmMark />
  </div>
);

export default { Header, Footer, Home, About, Services, ServiceDetail, joinBackdrop: seal };
