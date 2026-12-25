import { Link } from 'react-router-dom';
import Header from '../shared/Header';
import Footer from '../shared/Footer';
import { PHOTOS } from '../shared/photos';
import '../shared/base.css';
import './design.css';

const Mark = ({ children }) => <em className="mark">{children}</em>;

function Home() {
  return (
    <main>
      <section className="home-hero">
        <h1>
          Take control of <Mark>your</Mark> business
        </h1>
        <Link to="/join" className="btn btn--red">
          Join now
        </Link>
        <img src={PHOTOS.homeHero} alt="" style={{ objectPosition: '50% 42%' }} />
      </section>

      <section className="thrive">
        <img src={PHOTOS.homeThrive} alt="Palm Consult advisors" />
        <div>
          <h2>
            We&rsquo;re here to help <Mark>you</Mark> thrive
          </h2>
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
      </section>

      <section className="partner">
        <div>
          <h3>Partner with an industry expert!</h3>
          <h3 className="lead">
            The world can be an intimidating place both for new and experienced businesses;
          </h3>
          <h3>let us hold your hand!</h3>
        </div>
        <img src={PHOTOS.homePartner} alt="" style={{ objectPosition: '66% 40%' }} />
      </section>

      <section className="closing">
        <img src={PHOTOS.homeCta} alt="" style={{ objectPosition: '50% 56%' }} />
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
        <img src={PHOTOS.aboutHero} alt="" style={{ objectPosition: '50% 25%' }} />
        <h2>
          Our team will build your{' '}
          <strong>
            Educational <Mark>plan</Mark>
          </strong>{' '}
          according to your <Mark>goals.</Mark>
        </h2>
      </section>

      <section className="education">
        <img src={PHOTOS.aboutEducation} alt="Palm Consult education" style={{ objectPosition: '50% 10%' }} />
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
      </section>

      <section className="help">
        <h2>We can help.</h2>
        <div className="three">
          <div>
            <h4>Bring your ideas to life</h4>
            <p>
              It all begins with an idea. Maybe you want to launch a new business. Maybe you want
              tools to improve the performance of your existing one.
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
              that needs a guideline map or a mature business that wants to rise above its current
              boundaries.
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
      <section className="services-intro">
        <h2>
          Gain full access to our services when you{' '}
          <Link to="/join" className="mark">
            become a partner.
          </Link>
        </h2>
      </section>

      <section className="service-cards">
        <Link to="/services/training-xalc2">
          <span>
            <img src={PHOTOS.training} alt="Training courses" style={{ objectPosition: '66% 40%' }} />
          </span>
          <h3>Training courses</h3>
        </Link>
        <Link to="/services/coaching-npxcw">
          <span>
            <img src={PHOTOS.coaching} alt="24/7 Customer care" style={{ objectPosition: '46% 35%' }} />
          </span>
          <h3>24/7 Customer care</h3>
        </Link>
      </section>

      <section className="gallery">
        <img src={PHOTOS.galleryRight} alt="Business advisor" style={{ objectPosition: '55% 30%' }} />
        <img src={PHOTOS.galleryLeft} alt="Consulting session" style={{ objectPosition: '50% 85%' }} />
      </section>

      <section className="ask">
        <p>Questions before getting started?</p>
        <Link to="/join" className="btn btn--light">
          Contact us
        </Link>
      </section>
    </main>
  );
}

function ServiceDetail({ title, photo, items, next }) {
  return (
    <main>
      <section className="detail-hero">
        <h1>{title}</h1>
        <img src={photo} alt="" style={{ objectPosition: '50% 30%' }} />
      </section>
      <section className="included">
        <h3>What&rsquo;s included</h3>
        <div className="three">
          {items.map(([name, text]) => (
            <div key={name}>
              <h4>{name}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <Link to={next.to} className={`next ${next.back ? 'next--back' : ''}`}>
        <span>{next.label}</span>
        <svg viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d={next.back ? 'M48 12H2M13 1 2 12l11 11' : 'M0 12h46M35 1l11 11-11 11'} />
        </svg>
      </Link>
    </main>
  );
}

export default { Header, Footer, Home, About, Services, ServiceDetail };
