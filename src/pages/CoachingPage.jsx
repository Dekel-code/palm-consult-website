import { Link } from 'react-router-dom';

export default function CoachingPage() {
  return (
    <main>
      <section className="section-fullbleed bg-black service-detail-hero service-detail-hero--coaching">
        <div className="section-bg-media">
          <img
            src="/images/service-coaching.jpg"
            alt=""
            style={{ objectPosition: '49.3% 36.75%' }}
          />
          <div
            className="section-bg-overlay"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}
          />
        </div>
        <div className="section-content">
          <h1>24/7 customer care</h1>
        </div>
      </section>

      <section className="bg-cream service-included">
        <h3>What&rsquo;s included</h3>
        <div className="three-col-grid">
          <div className="three-col-item">
            <h4>Weekly sessions</h4>
            <p>
              When you become a partner, you get access to 1-on-1 coaching sessions every week.
              These sessions are designed to answer your questions and help you carve a path
              curated to your work ethics, business goals, and more.
            </p>
          </div>
          <div className="three-col-item">
            <h4>Always there for you</h4>
            <p>
              Depending on your business needs, we&rsquo;ll provide you with a dedicated account
              specialist who will help you address any challenges or situations you&rsquo;re
              facing as well as tips for how to stay engaged in your growth.
            </p>
          </div>
          <div className="three-col-item">
            <h4>Future-mindset mapping</h4>
            <p>
              Besides overcoming your current obstacles, we also want to help you plan the future
              of your business. Based on our 1-on-1 sessions, we will map setting you up for
              success.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream service-pagination">
        <div className="service-pagination-inner">
          <Link to="/services/training-xalc2" className="service-pagination-link">
            <svg width="16" height="26" viewBox="0 0 16 26" fill="none" stroke="currentColor" strokeWidth="1.6">
              <polyline points="14,2 3,13 14,24" />
            </svg>
            <span>Training courses</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
