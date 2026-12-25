// The education overview, with a short self-check
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, Ask, Columns, Picture, Section, Title, rich } from '../components/parts';
import { GUIDES, STATEMENTS, pathOf } from '../data/guides';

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
        <Picture name={answers} tone="day" />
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

export default function EducationPage() {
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
