import { Link } from 'react-router-dom';

export default function TrainingPage() {
  return (
    <main>
      <section className="section-fullbleed bg-black service-detail-hero service-detail-hero--training">
        <div className="section-bg-media">
          <img
            src="/images/service-training.jpg"
            alt=""
            style={{ objectPosition: '50% 50%' }}
          />
          <div
            className="section-bg-overlay"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}
          />
        </div>
        <div className="section-content">
          <h1>Training courses</h1>
        </div>
      </section>

      <section className="bg-cream service-included">
        <h3>What&rsquo;s included</h3>
        <div className="three-col-grid">
          <div className="three-col-item">
            <h4>Courses</h4>
            <p>
              A full-size educational video library, divided into categories, with more than 200
              recorded lessons from different experience levels.
            </p>
          </div>
          <div className="three-col-item">
            <h4>Assignments</h4>
            <p>
              Throughout the lessons, short quizzes are introduced. This will also allow you to
              grow and interact with the knowledge base and receive live feedback.
            </p>
          </div>
          <div className="three-col-item">
            <h4>Evaluations</h4>
            <p>
              After a course is completed, a full interactive test is presented to test the
              knowledge gained and progress throughout the educational journey.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream service-pagination">
        <div className="service-pagination-inner">
          <Link
            to="/services/coaching-npxcw"
            className="service-pagination-link service-pagination-link--next"
          >
            <span>24/7 Customer care</span>
            <svg width="16" height="26" viewBox="0 0 16 26" fill="none" stroke="currentColor" strokeWidth="1.6">
              <polyline points="2,2 13,13 2,24" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
