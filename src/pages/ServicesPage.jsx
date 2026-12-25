import { Link } from 'react-router-dom';
import { Table } from '../components/exhibits';
import { Arrow, Ask, Picture, Questions, Section, Title, rich } from '../components/parts';
import { COMPARE, QUESTIONS } from '../data/copy';

export default function ServicesPage() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Title as="h1">
            <Link to="/join" className="link keep">
              Become a partner
            </Link>{' '}
            and gain <em className="keep">full access</em> to our services.
          </Title>
          <p>
            {rich(
              'Partnership brings *learning and support* together: courses to build your knowledge, and people to help you use it.'
            )}
          </p>
        </div>
        <Picture name="keyhole" />
      </Section>

      <Section className="doors">
        <Link to="/services/training-xalc2" className="panel tile">
          <Picture name="video" />
          <h2>Training courses</h2>
          <p>Build your knowledge with recorded lessons, quizzes and a full test for each course.</p>
          <span className="more">
            See the courses
            <Arrow />
          </span>
        </Link>
        <Link to="/services/coaching-npxcw" className="panel tile">
          <Picture name="dial" />
          <h2>24/7 customer care</h2>
          <p>Get answers, weekly coaching and a clear view of where your business is heading.</p>
          <span className="more">
            See how we support you
            <Arrow />
          </span>
        </Link>
      </Section>

      <Section ground="paper">
        <div className="columns-head">
          <Title>What each service *gives you*</Title>
          <p>Partners have both. Each one answers a different need, and they work best together.</p>
        </div>
        <Table className="compare" head={['Service', ...COMPARE.head]} rows={COMPARE.rows} />
      </Section>

      <Questions title="Common *questions*" items={QUESTIONS} />

      <Ask
        title="Questions *before you begin*?"
        text="Write to us and ask. It helps to tell us a little about your business and what you want to achieve."
      />
    </main>
  );
}
