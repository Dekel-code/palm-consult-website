// One of the five education guides
import { useEffect, useState } from 'react';
import { EXHIBITS } from '../components/exhibits';
import { Ask, Crumbs, Next, Picture, Section, Title } from '../components/parts';
import { GUIDES, pathOf } from '../data/guides';

const PARTS = [
  ['why', 'Why it matters'],
  ['good', 'What good looks like'],
  ['example', 'A worked example'],
  ['start', 'Where to start'],
  ['mistakes', 'Common mistakes'],
  ['ask', 'Questions to ask yourself'],
];

// The part being read: the last heading above the upper third of the window
function useReading() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const passed = PARTS.filter(([id]) => document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.35);
      setAt(Math.max(0, passed.length - 1));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return at;
}

function goTo(e, id) {
  e.preventDefault();
  const heading = document.getElementById(id);
  heading.scrollIntoView();
  heading.focus({ preventScroll: true });
}

const Heading = ({ id }) => (
  <h2 id={id} tabIndex={-1}>
    {PARTS.find(([k]) => k === id)[1]}
  </h2>
);

const Points = ({ items }) => (
  <dl className="points">
    {items.map(([name, text]) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>{text}</dd>
      </div>
    ))}
  </dl>
);

export default function GuidePage({ guide }) {
  const at = GUIDES.indexOf(guide);
  const before = GUIDES[at - 1];
  const after = GUIDES[at + 1];
  const Example = EXHIBITS[guide.slug];
  const reading = useReading();
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Crumbs to="/education" label="Education" here={guide.name} />
          <Title as="h1">{guide.title}</Title>
          <p>{guide.summary}</p>
        </div>
        <Picture name={guide.picture} />
      </Section>

      <Section ground="paper" className="guide">
        <nav className="contents" aria-labelledby="contents">
          <h2 id="contents">On this page</h2>
          <ul>
            {PARTS.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={i === reading ? 'true' : undefined} onClick={(e) => goTo(e, id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <article>
          <Heading id="why" />
          <Title as="p" className="statement">
            {guide.why[0]}
          </Title>
          <p>{guide.why[1]}</p>
          <Heading id="good" />
          <Points items={guide.good} />
          <Heading id="example" />
          <Example />
          <Heading id="start" />
          <ol className="todo">
            {guide.start.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <Heading id="mistakes" />
          <Points items={guide.mistakes} />
          <Heading id="ask" />
          <ul className="voices">
            {guide.ask.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </article>
      </Section>

      <Ask title="Work on this *with us*" text={guide.help} picture="join" />

      <Section className="pair">
        <Next back to={before ? pathOf(before) : '/education'} label={before ? before.name : 'All five areas'} />
        <Next to={after ? pathOf(after) : '/how-it-works'} label={after ? after.name : 'How it works'} />
      </Section>
    </main>
  );
}
