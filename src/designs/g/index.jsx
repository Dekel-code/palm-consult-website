import { Link } from 'react-router-dom';
import SharedHeader from '../shared/Header';
import { PalmLogo } from '../../components/PalmLogo';
import Home from './home';
import { Education, Guide, GuideList } from './education';
import { HowItWorks, WhoWeHelp } from './extra';
import { Table } from './exhibits';
import { GUIDES, pathOf } from './guides';
import { Arrow, Ask, Columns, Crumbs, Ledger, Next, Picture, Questions, Section, keep } from './parts';
import { AIMS, COACHING, COMPANY, COMPARE, MENTION, PRINCIPLES, QUESTIONS, TRAINING } from './copy';
import '../shared/base.css';
import './design.css';

const EMAIL = (
  <a href={`mailto:${COMPANY.email}`} className="link">
    {COMPANY.email}
  </a>
);

function About() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <h1>
            Your <strong>education plan</strong>, built by our team around your goals.
          </h1>
          <p>
            No two businesses need to learn the same things in the same order. We begin with what
            you want to achieve, look at what you need to get there, and build the plan from that.
          </p>
        </div>
        <Picture name="plan" />
      </Section>

      <Section ground="paper" className="ledger">
        <div className="ledger-head">
          <h2>Education</h2>
          <p>
            The plan draws on five areas. Each one has a guide that explains the idea and suggests a
            first step.
          </p>
          <Picture name="five" tone="day" />
        </div>
        <GuideList />
      </Section>

      <Ledger
        title="What we help organizations do"
        lead="Education is most useful when it changes how an organization works. These are the four things we aim for."
        items={AIMS}
      />

      <Section className="help">
        <h2>How we can help</h2>
        <div className="rise">
          <div className="panel">
            <Picture name="one" />
            <h3>Bring your ideas to life</h3>
            <p>
              Every business begins with an idea. You may be launching something new, or looking for
              tools to improve the performance of the business you already have. Either way, we help
              you turn the idea into a plan.
            </p>
          </div>
          <div className="panel">
            <Picture name="two" />
            <h3>Build your confidence</h3>
            <p>
              The beginning can be intimidating. Learn the fundamentals of your industry, educate
              yourself and your customers, and gain the confidence to explore. Once the basics are
              in place, the next decision is easier to make.
            </p>
          </div>
          <div className="panel">
            <Picture name="four" />
            <h3>Expand your potential</h3>
            <p>
              We want to help you reach your full potential, whether you are a new company in need
              of a roadmap or a mature business ready to rise above its current limits. We start
              from where you are today.
            </p>
          </div>
        </div>
      </Section>

      <Columns ground="paper" title="How we think about learning" items={PRINCIPLES} />

      <Section className="ledger">
        <div className="ledger-head">
          <h2>The company</h2>
        </div>
        <dl className="record">
          <div>
            <dt>Name</dt>
            <dd>{COMPANY.name}</dd>
          </div>
          <div>
            <dt>Registration number</dt>
            <dd>{COMPANY.number}</dd>
          </div>
          <div>
            <dt>Office</dt>
            <dd>{COMPANY.address}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{EMAIL}</dd>
          </div>
        </dl>
      </Section>

      <Ask
        picture="join"
        title="Where do you want to take your business?"
        text="Tell us about your goals, and let’s talk about the plan that could get you there."
      />
    </main>
  );
}

function Services() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <h1>
            <Link to="/join" className="link">
              Become a partner
            </Link>{' '}
            and gain full access to our services.
          </h1>
          <p>
            Partnership brings learning and support together: courses to build your knowledge, and
            people to help you use it.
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
          <h2>What each service gives you</h2>
          <p>Partners have both. Each one answers a different need, and they work best together.</p>
        </div>
        <Table head={['Service', ...COMPARE.head]} rows={COMPARE.rows} />
      </Section>

      <Questions title="Common questions" items={QUESTIONS} />

      <Ask
        title="Questions before you begin?"
        text="Write to us and ask. It helps to tell us a little about your business and what you want to achieve."
      />
    </main>
  );
}

function ServiceDetail({ title, picture, intro, items, stepsTitle, steps, fitTitle, fit, tipsTitle, tips, next }) {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Crumbs to="/services" label="Services" here={title} />
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <Picture name={picture} />
      </Section>
      <Section className="included">
        <h2>What&rsquo;s included</h2>
        <div className="panel cells">
          {items.map(([name, text]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{keep(text)}</p>
            </div>
          ))}
        </div>
      </Section>
      <Columns ground="paper" numbered title={stepsTitle} items={steps} />
      <Ledger title={fitTitle} items={fit} />
      <Columns title={tipsTitle} items={tips} />
      <Section className="pair">
        <Next to="/education" label="Explore the five education areas" />
        <Next {...next} />
      </Section>
    </main>
  );
}

const MAP = [
  [
    'Services',
    [
      ['/services/training-xalc2', 'Training courses'],
      ['/services/coaching-npxcw', '24/7 customer care'],
      ['/how-it-works', 'How it works'],
    ],
  ],
  ['Education', [['/education', 'All five areas'], ...GUIDES.map((g) => [pathOf(g), g.name])]],
  [
    'Company',
    [
      ['/about', 'About'],
      ['/who-we-help', 'Who we help'],
      ['/join', 'Contact'],
    ],
  ],
  [
    'Legal',
    [
      ['/privacy-policy', 'Privacy Policy'],
      ['/cookie-policy', 'Cookie Policy'],
      ['/terms-and-conditions', 'Terms & Conditions'],
    ],
  ],
];

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-lead">
          <Link to="/" aria-label="Palm Consult Home">
            <PalmLogo />
          </Link>
          <p>
            An education adviser that helps organizations identify and assess their needs, grow
            toward their targets, ensure compliance and make sound decisions.
          </p>
        </div>
        <nav className="foot-map" aria-label="Site map">
          {MAP.map(([name, links]) => (
            <div key={name}>
              <h2>{name}</h2>
              <ul>
                {links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="foot-end">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. Registration number {COMPANY.number}.
          </p>
          <p>{COMPANY.address}</p>
          <p>{EMAIL}</p>
        </div>
      </div>
    </footer>
  );
}

const LINKS = [
  ['/services', 'Services'],
  ['/education', 'Education'],
  ['/how-it-works', 'How it works'],
  ['/who-we-help', 'Who we help'],
  ['/about', 'About'],
];
const Header = () => <SharedHeader links={LINKS} cta="Join now" />;

export default {
  Header,
  Footer,
  Home,
  About,
  Services,
  ServiceDetail,
  extraPages: [
    ['/education', Education],
    ...GUIDES.map((guide) => [pathOf(guide), () => <Guide guide={guide} />]),
    ['/how-it-works', HowItWorks],
    ['/who-we-help', WhoWeHelp],
  ],
  services: { TRAINING, COACHING },
  joinIntro: 'Tell us who you are and how to reach you. If you prefer to write, our email address is below.',
  joinAside: (
    <div className="mention">
      <h3>Good things to mention</h3>
      <ul>
        {MENTION.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <Picture name="envelope" />
    </div>
  ),
};
