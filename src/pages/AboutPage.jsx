import TextUnderline from '../components/TextUnderline';

export default function AboutPage() {
  return (
    <main>
      {/* Section 0: Hero */}
      <section className="section-fullbleed bg-black about-hero">
        <div className="section-bg-media">
          <img
            src="/images/about-hero.jpg"
            alt=""
            style={{ objectPosition: '50% 50%' }}
          />
          <div
            className="section-bg-overlay"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}
          />
        </div>
        <div className="section-content">
          <h2>
            Our team will build your{' '}
            <strong>
              Educational{' '}
              <TextUnderline color="#F8C761" strokeWidth={5}>
                plan
              </TextUnderline>
            </strong>{' '}
            according to your{' '}
            <TextUnderline color="#F8C761" strokeWidth={5}>
              goals.
            </TextUnderline>
          </h2>
        </div>
      </section>

      {/* Section 1: Education Pillars */}
      <section className="bg-cream about-education">
        <div className="about-education-grid">
          <div className="about-education-text">
            <h2>Education</h2>
            <div className="about-education-list">
              <p>
                <strong>M</strong>aintaining key performance indicators.
              </p>
              <p>
                <strong>B</strong>uilding and monitoring workflow methodology.
              </p>
              <p>
                <strong>M</strong>aintaining an automatic reporting system.
              </p>
              <p>
                <strong>B</strong>uilding an online academy.
              </p>
              <p>
                <strong>C</strong>reating support manuals.
              </p>
            </div>
          </div>

          <div className="about-education-img-wrap">
            <img src="/images/about-education.jpg" alt="Palm Consult education" />
          </div>
        </div>
      </section>

      {/* Section 2: We Can Help (Terracotta) */}
      <section className="bg-terracotta about-help">
        <h2>We can help.</h2>
        <div className="three-col-grid">
          <div className="three-col-item">
            <h4>Bring your ideas to life</h4>
            <p>
              It all begins with an idea. Maybe you want to launch a new business. Maybe you want
              tools to improve the performance of your existing one.
            </p>
          </div>
          <div className="three-col-item">
            <h4>Build your confidence</h4>
            <p>
              It can be intimidating in the beginning. Learn the industry basics and educate
              yourself and your customers to gain confidence and explore.
            </p>
          </div>
          <div className="three-col-item">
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
