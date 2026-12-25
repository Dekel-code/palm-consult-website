import { Link } from 'react-router-dom';
import Header from '../shared/Header';
import Footer from '../shared/Footer';
import { PHOTOS } from '../shared/photos';
import { PalmMark } from '../../components/PalmLogo';
import '../shared/base.css';
import './design.css';

const Mark = ({ children }) => <span className="mark">{children}</span>;

function Home() {
  return (
    <main>
      <section className="split home-hero">
        <div className="panel panel--palm">
          <PalmMark className="palm" />
          <h1>
            Take control of <Mark>your</Mark> business
          </h1>
          <Link to="/join" className="btn btn--lime">
            Join now
          </Link>
        </div>
        <div className="photo">
          <img src={PHOTOS.homeHero} alt="" style={{ objectPosition: '62% 50%' }} />
        </div>
      </section>

      <section className="wrap thrive">
        <h2>
          We&rsquo;re here to help <Mark>you</Mark> thrive
        </h2>
        <div className="photo">
          <img src={PHOTOS.homeThrive} alt="Palm Consult advisors" style={{ objectPosition: '50% 42%' }} />
        </div>
        <div className="thrive-text">
          <p>
            After a decade of personal and professional experience, we have founded{' '}
            <strong>Palm Consult</strong> to help educate and grow your business. With our
            comprehensive guided resources, you&rsquo;ll unearth renewed confidence and knowledge
            to help your business thrive.
          </p>
          <Link to="/about" className="btn btn--deep">
            Learn more
          </Link>
        </div>
      </section>

      <section className="split split--wide-photo partner">
        <div className="photo">
          <img src={PHOTOS.homePartner} alt="" style={{ objectPosition: '62% 40%' }} />
        </div>
        <div className="panel panel--lime">
          <h3>Partner with an industry expert!</h3>
          <h3 className="lead">
            The world can be an intimidating place both for new and experienced businesses;
          </h3>
          <h3>let us hold your hand!</h3>
        </div>
      </section>

      <section className="split closing">
        <div className="panel panel--palm">
          <h1>Let&rsquo;s make your business bigger and stronger</h1>
          <h4>We&rsquo;ll be with you every step of the way.</h4>
          <Link to="/join" className="btn btn--lime">
            Join now
          </Link>
        </div>
        <div className="photo">
          <img src={PHOTOS.homeCta} alt="" style={{ objectPosition: '60% 52%' }} />
        </div>
      </section>
    </main>
  );
}

function About() {
  return (
    <main>
      <section className="about-hero">
        <div className="panel panel--palm">
          <PalmMark className="palm" />
          <h2>
            Our team will build your{' '}
            <strong>
              Educational <Mark>plan</Mark>
            </strong>{' '}
            according to your <Mark>goals.</Mark>
          </h2>
        </div>
        <div className="photo">
          <img src={PHOTOS.aboutHero} alt="" style={{ objectPosition: '50% 30%' }} />
        </div>
      </section>

      <section className="wrap education">
        <div>
          <h2>Education</h2>
          <div className="rows">
            <p>Maintaining key performance indicators.</p>
            <p>Building and monitoring workflow methodology.</p>
            <p>Maintaining an automatic reporting system.</p>
            <p>Building an online academy.</p>
            <p>Creating support manuals.</p>
          </div>
        </div>
        <div className="photo">
          <img src={PHOTOS.aboutEducation} alt="Palm Consult education" style={{ objectPosition: '50% 20%' }} />
        </div>
      </section>

      <section className="lime-band">
        <div className="wrap">
          <h2>We can help.</h2>
          <div className="three">
            <div>
              <h4>Bring your ideas to life</h4>
              <p>
                It all begins with an idea. Maybe you want to launch a new business. Maybe you
                want tools to improve the performance of your existing one.
              </p>
            </div>
            <div>
              <h4>Build your confidence</h4>
              <p>
                It can be intimidating in the beginning. Learn the industry basics and educate
                yourself and your customers to gain confidence and explore.
              </p>
            </div>
            <div>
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

function Services() {
  return (
    <main>
      <section className="services-intro">
        <PalmMark className="palm" />
        <h2>
          Gain full access to our services when you{' '}
          <Link to="/join" className="mark">
            become a partner.
          </Link>
        </h2>
      </section>

      <section className="service-cards">
        <Link to="/services/training-xalc2">
          <span className="photo">
            <img src={PHOTOS.training} alt="Training courses" style={{ objectPosition: '62% 40%' }} />
          </span>
          <h3>Training courses</h3>
        </Link>
        <Link to="/services/coaching-npxcw">
          <span className="photo">
            <img src={PHOTOS.coaching} alt="24/7 Customer care" style={{ objectPosition: '50% 35%' }} />
          </span>
          <h3>24/7 Customer care</h3>
        </Link>
      </section>

      <section className="wrap gallery">
        <div className="photo">
          <img src={PHOTOS.galleryLeft} alt="Consulting session" style={{ objectPosition: '50% 80%' }} />
        </div>
        <div className="photo">
          <img src={PHOTOS.galleryRight} alt="Business advisor" style={{ objectPosition: '55% 40%' }} />
        </div>
      </section>

      <section className="lime-band ask">
        <div className="wrap">
          <p>Questions before getting started?</p>
          <Link to="/join" className="btn btn--deep">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}

function ServiceDetail({ title, photo, position, items, next }) {
  return (
    <main>
      <section className="split detail-hero">
        <div className="panel panel--palm">
          <PalmMark className="palm" />
          <h1>{title}</h1>
        </div>
        <div className="photo">
          <img src={photo} alt="" style={{ objectPosition: position }} />
        </div>
      </section>
      <section className="wrap included">
        <h3>What&rsquo;s included</h3>
        <div className="included-list">
          {items.map(([name, text]) => (
            <div key={name}>
              <h4>{name}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <Link to={next.to} className="next">
        <span>{next.label}</span>
        <svg viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d={next.back ? 'M48 12H3M14 1 3 12l11 11' : 'M0 12h45M34 1l11 11-11 11'} />
        </svg>
      </Link>
    </main>
  );
}

export default { Header, Footer, Home, About, Services, ServiceDetail, joinBackdrop: <PalmMark className="palm" /> };
