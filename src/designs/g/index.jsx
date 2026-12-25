import { Link } from 'react-router-dom';
import SharedHeader from '../shared/Header';
import { PalmLogo } from '../../components/PalmLogo';
import Home from './home';
import { Education, Guide, GuideList } from './education';
import { HowItWorks, WhoWeHelp } from './extra';
import { Table } from './exhibits';
import { GUIDES, pathOf } from './guides';
import { Arrow, Ask, Columns, Crumbs, Ledger, Next, Picture, Questions, Section, Title, rich } from './parts';
import { AIMS, COACHING, COMPANY, COMPARE, HELP, MENTION, PRINCIPLES, QUESTIONS, TRAINING } from './copy';
import '../shared/base.css';
import './design.css';

function About() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Title as="h1">Your education _plan_, built by our team around your _goals_.</Title>
          <p>
            {rich(
              'No two businesses need to learn the same things in the same order. That is why the plan begins with *what you want to achieve*.'
            )}
          </p>
        </div>
        <Picture name="plan" />
      </Section>

      <Section ground="paper" className="ledger">
        <div className="ledger-head">
          <Title>Education</Title>
          <p>
            The plan draws on five areas. Each one has a guide that explains the idea and suggests a
            first step.
          </p>
          <Picture name="five" tone="day" />
        </div>
        <GuideList />
      </Section>

      <Ledger
        title="What we help *organizations do*"
        lead="Education is most useful when it changes how an organization works. These are the four things we aim for."
        items={AIMS}
      />

      <Section className="help">
        <Title>How we can *help*</Title>
        <div className="rise">
          {HELP.map(([name, picture, text]) => (
            <div key={name} className="panel">
              <Picture name={picture} />
              <h3>{name}</h3>
              <p>{rich(text)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Columns ground="paper" look="words" title="How we think about *learning*" items={PRINCIPLES} />

      <Ask
        picture="join"
        title="Where do you want to take *your business*?"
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

function ServiceDetail({ title, heading, picture, intro, items, stepsTitle, steps, fitTitle, fit, tipsTitle, tips, quotes, next }) {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Crumbs to="/services" label="Services" here={title} />
          <Title as="h1">{heading}</Title>
          <p>{rich(intro)}</p>
        </div>
        <Picture name={picture} />
      </Section>
      <Section className="included">
        <Title>What&rsquo;s *included*</Title>
        <div className="panel cells">
          {items.map(([name, text]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{rich(text)}</p>
            </div>
          ))}
        </div>
      </Section>
      <Columns ground="paper" look="numbered" title={stepsTitle} items={steps} />
      <Ledger title={fitTitle} items={fit} />
      <Columns look={quotes ? 'quotes' : ''} title={tipsTitle} items={tips} />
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
            &copy; {new Date().getFullYear()} {COMPANY.name}
          </p>
          <p>
            <a href={`mailto:${COMPANY.email}`} className="link">
              {COMPANY.email}
            </a>
          </p>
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
