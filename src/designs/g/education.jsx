// The education section: an overview with a short self-check, and one page per guide
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { levels } from './blocks';
import { EXHIBITS } from './exhibits';
import { GUIDES, STATEMENTS, pathOf } from './guides';
import { Arrow, Ask, Columns, Crumbs, Next, Picture, Section, Title, rich } from './parts';

// The five guides as a ruled list. onPick tells the page which one the reader is looking at.
export const GuideList = ({ picked, onPick }) => (
  <ul className="rows">
    {GUIDES.map((g, i) => (
      <li key={g.slug}>
        <Link
          to={pathOf(g)}
          className={i === picked ? 'is-on' : undefined}
          onPointerEnter={onPick && (() => onPick(i))}
          onFocus={onPick && (() => onPick(i))}
        >
          <h3>{g.name}</h3>
          <p>{g.short}</p>
          <Arrow />
        </Link>
      </li>
    ))}
  </ul>
);

const CHOICES = ['Not yet', 'Partly', 'Yes'];
const EMPTY = STATEMENTS.map(() => 0); // 0: no answer; 1 to 3: the choices in order

function SelfCheck() {
  const [answers, setAnswers] = useState(EMPTY);
  const left = answers.filter((a) => !a).length;
  // The areas to begin with: "Not yet" first, then "Partly", in the order of the page
  const open = GUIDES.map((guide, i) => [answers[i], guide])
    .filter(([a]) => a < 3)
    .sort((a, b) => a[0] - b[0])
    .map(([, guide]) => guide);

  return (
    <Section ground="paper" className="check">
      <div className="check-form">
        <Title>Where should *you* start?</Title>
        <p className="lead">
          Read each statement and choose the answer that fits your business today. Your answers stay
          on this page. Nothing is saved or sent.
        </p>
        {STATEMENTS.map((statement, i) => (
          <fieldset key={statement}>
            <legend>{statement}</legend>
            <div className="choice">
              {CHOICES.map((choice, k) => (
                <label key={choice}>
                  <input
                    type="radio"
                    name={`statement-${i}`}
                    checked={answers[i] === k + 1}
                    onChange={() => setAnswers(answers.map((a, j) => (j === i ? k + 1 : a)))}
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="check-side">
        <Picture name={levels(answers)} tone="day" />
        <div className="check-result" aria-live="polite">
          {left > 0 && (
            <>
              <h3>Your suggestion</h3>
              <p>
                {left === STATEMENTS.length
                  ? 'Answer the five statements, and we’ll suggest where to begin.'
                  : `${left} more to go, and we’ll suggest where to begin.`}
              </p>
            </>
          )}
          {!left && !open.length && (
            <>
              <h3>You have a strong base</h3>
              <p>
                All five areas are in good order. The next step is to keep them that way as you
                grow, and each guide ends with questions that are worth asking again.
              </p>
            </>
          )}
          {!left && open.length > 0 && (
            <>
              <h3>A good place to begin</h3>
              <Link to={pathOf(open[0])} className="check-first">
                {open[0].name}
                <Arrow />
              </Link>
              {open[1] && (
                <p>
                  Then look at{' '}
                  <Link to={pathOf(open[1])} className="link">
                    {open[1].name}
                  </Link>
                  .
                </p>
              )}
            </>
          )}
          {left < STATEMENTS.length && (
            <button type="button" className="again" onClick={() => setAnswers(EMPTY)}>
              Clear my answers
            </button>
          )}
        </div>
      </div>
    </Section>
  );
}

const TOGETHER = [
  ['Read a guide', 'Each one explains the idea, works through an example and suggests a first step.'],
  ['Build your knowledge', 'Partners have full access to more than 200 recorded lessons.'],
  ['Talk it through', 'Coaching helps you connect what you have learned to your own business.'],
];

export function Education() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Title as="h1">Five areas that help a business run _well_</Title>
          <p>
            {rich(
              'Our education covers five practical areas. The guides below explain each one *in plain language*, show what good looks like and suggest a first step.'
            )}
          </p>
        </div>
        <Picture name="five" />
      </Section>

      <SelfCheck />

      <Section className="tiles">
        <Title>Read *the guides*</Title>
        {GUIDES.map((g) => (
          <Link key={g.slug} to={pathOf(g)} className="panel tile">
            <Picture name={g.picture} />
            <h3>{g.name}</h3>
            <p>{g.short}</p>
            <span className="more">
              Read the guide
              <Arrow />
            </span>
          </Link>
        ))}
      </Section>

      <Columns title="From reading *to doing*" items={TOGETHER} />

      <Ask
        title="Not sure what *comes first*?"
        text="Tell us about your business and what you would like to improve. We’ll help you find the area to begin with."
      />
    </main>
  );
}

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

export function Guide({ guide }) {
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
