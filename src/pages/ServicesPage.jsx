import { Link } from 'react-router-dom';

export default function ServicesPage() {
  return (
    <main>
      {/* Section 0: Intro */}
      <section className="bg-terracotta services-intro">
        <h2>
          Gain full access to our services when you{' '}
          <Link to="/join">become a partner.</Link>
        </h2>
      </section>

      {/* Section 1: Two Portfolio Cards */}
      <section className="bg-terracotta services-cards-sec">
        <div className="services-cards-grid">
          <Link to="/services/training-xalc2" className="service-card">
            <img src="/images/service-training.jpg" alt="Training courses" />
            <div className="service-card-overlay">
              <h3>Training courses</h3>
            </div>
          </Link>

          <Link to="/services/coaching-npxcw" className="service-card">
            <img src="/images/service-coaching.jpg" alt="24/7 Customer care" />
            <div className="service-card-overlay">
              <h3>24/7 Customer care</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Section 2: Asymmetric Visual Gallery */}
      <section className="bg-terracotta services-gallery-sec">
        <div className="services-gallery-grid">
          <div className="services-gallery-item">
            <img src="/images/services-gallery-left.jpg" alt="Consulting session" />
          </div>
          <div className="services-gallery-item">
            <img src="/images/services-gallery-right.jpg" alt="Business advisor" />
          </div>
        </div>
      </section>

      {/* Section 3: Contact CTA */}
      <section className="bg-cream services-cta-sec">
        <p>Questions before getting started?</p>
        <Link to="/join" className="btn btn-outline-black">
          Contact us
        </Link>
      </section>
    </main>
  );
}
