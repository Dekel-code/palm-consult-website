import { Link } from 'react-router-dom';
import TextUnderline from '../components/TextUnderline';

export default function HomePage() {
  return (
    <main>
      {/* Section 0: Hero */}
      <section className="section-fullbleed bg-black home-hero">
        <div className="section-bg-media">
          <img
            src="/images/home-hero.jpg"
            alt=""
            style={{ objectPosition: '50% 50%' }}
          />
          <div
            className="section-bg-overlay"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}
          />
        </div>
        <div className="section-content">
          <h1>
            Take control of{' '}
            <TextUnderline color="#FFFFFF" strokeWidth={5}>
              your
            </TextUnderline>{' '}
            business
          </h1>
          <Link to="/join" className="btn btn-gold">
            Join now
          </Link>
        </div>
      </section>

      {/* Section 1: Value Proposition */}
      <section className="bg-cream home-thrive">
        <div className="home-thrive-grid">
          <div className="home-thrive-text">
            <h2>
              We&rsquo;re here to help{' '}
              <TextUnderline color="#000000" strokeWidth={4}>
                you
              </TextUnderline>{' '}
              thrive
            </h2>
            <p>
              After a decade of personal and professional experience, we have founded{' '}
              <strong>Palm Consult</strong> to help educate and grow your business. With our
              comprehensive guided resources, you&rsquo;ll unearth renewed confidence and
              knowledge to help your business thrive.
            </p>
            <Link to="/about" className="btn btn-black">
              Learn more
            </Link>
          </div>
          <div className="home-thrive-img-wrap">
            <img src="/images/home-thrive.jpg" alt="Palm Consult advisors" />
          </div>
        </div>
      </section>

      {/* Section 2: Partner Statement */}
      <section className="section-fullbleed bg-black home-partner">
        <div className="section-bg-media">
          <img
            src="/images/home-partner.jpg"
            alt=""
            style={{ objectPosition: '50.7% 38.3%' }}
          />
          <div
            className="section-bg-overlay"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.39)' }}
          />
        </div>
        <div className="section-content">
          <div className="home-partner-stack">
            <h3>Partner with an industry expert!</h3>
            <h3>
              The world can be an intimidating place both for new and experienced businesses;
            </h3>
            <h3>let us hold your hand!</h3>
          </div>
        </div>
      </section>

      {/* Section 3: Closing CTA */}
      <section className="section-fullbleed bg-black home-cta">
        <div className="section-bg-media">
          <img
            src="/images/home-cta.jpg"
            alt=""
            style={{ objectPosition: '63.5% 54.5%' }}
          />
          <div
            className="section-bg-overlay"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}
          />
        </div>
        <div className="section-content">
          <h1>Let&rsquo;s make your business bigger and stronger</h1>
          <h4>We&rsquo;ll be with you every step of the way.</h4>
          <Link to="/join" className="btn btn-outline-gold">
            Join now
          </Link>
        </div>
      </section>
    </main>
  );
}
