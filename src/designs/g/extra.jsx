// Two proposed extra pages. To drop them, remove `extraPages` and `links` from index.jsx.
import { Link } from 'react-router-dom';
import { Arrow, Ask, Ledger, Picture } from './parts';

const STAGES = [
  {
    name: 'Set your goals',
    text: 'Every plan needs a destination. We start with a conversation about your business, what works today and what you want to change.',
    you: 'Tell us where your business stands and where you want it to go.',
    we: 'Listen, ask questions, and help you identify and assess your needs.',
  },
  {
    name: 'Build your education plan',
    text: 'With the goals clear, our team sets out what to learn and in what order, so your time goes to the subjects that matter most.',
    you: 'Look over the plan and tell us what is most important to you.',
    we: 'Shape the plan around your goals and your level of experience.',
  },
  {
    name: 'Learn at your level',
    text: 'The training courses turn the plan into knowledge you can use. You see how you are doing as you go, so nothing important slips by.',
    you: 'Follow the lessons, take the short quizzes and complete the test.',
    we: 'Provide the lesson library, live feedback and a full interactive test for each course.',
  },
  {
    name: 'Put it to work',
    text: 'Knowledge proves itself in daily business. Customer care supports you while you apply what you have learned and decide what comes next.',
    you: 'Bring your questions and challenges to your 1-on-1 sessions.',
    we: 'Help you find answers, and map the future of your business with you.',
  },
];

const CONSTANTS = [
  ['Your goals lead', 'Each stage goes back to what you want to achieve.'],
  ['You can see your progress', 'Quizzes and tests show what you have learned and what still needs attention.'],
  ['There is someone to ask', '24/7 customer care is there when a question cannot wait for the next session.'],
];

export function HowItWorks() {
  return (
    <main>
      <section className="wrap split intro">
        <div className="copy">
          <h1>
            A clear path from your <strong>goals</strong> to your next stage
          </h1>
          <p>
            Partnership with Palm Consult moves through four stages. Here is what happens in each
            one, what we ask of you and what you can expect from us.
          </p>
        </div>
        <Picture name="route" />
      </section>

      <section className="wrap">
        <ol className="stages">
          {STAGES.map(({ name, text, you, we }) => (
            <li key={name}>
              <div>
                <h2>{name}</h2>
                <p>{text}</p>
              </div>
              <dl>
                <div>
                  <dt>Your part</dt>
                  <dd>{you}</dd>
                </div>
                <div>
                  <dt>Our part</dt>
                  <dd>{we}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <Ledger title="What stays the same throughout" items={CONSTANTS} />

      <Ask
        picture="join"
        title="Ready to set your first goal?"
        text="Tell us about your business and what you would like to change. That is all we need to begin."
      />
    </main>
  );
}

const GROUPS = [
  {
    name: 'New businesses',
    picture: 'one',
    text: 'You have an idea and the drive to make it work. What you may not have yet is a map. We help you learn the fundamentals in a sensible order, so you can act with confidence from the beginning.',
    asks: ['What should I learn first?', 'Which numbers should I be watching?', 'How will I know I am ready for the next step?'],
    start: 'An education plan that covers the fundamentals, with weekly sessions for the questions that come up on the way.',
  },
  {
    name: 'Established businesses',
    picture: 'four',
    text: 'You know your business well, and that can make it harder to see past the way things have always been done. We help you take a fresh look, improve what you have and move beyond your current limits.',
    asks: ['What is holding us back from growing?', 'How can we share what our people know?', 'Are our reports helping us decide?'],
    start: 'A look at your needs and targets, then an education plan that closes the distance between them.',
  },
];

const SHARED = [
  ['A goal worth planning for', 'It may be a first launch or a new direction. A clear goal gives the learning its purpose.'],
  ['The will to learn', 'The lessons and sessions do their best work when you bring your own questions to them.'],
  ['A wish for steady support', 'Growth is easier to manage with an expert at your side.'],
];

export function WhoWeHelp() {
  return (
    <main>
      <section className="wrap split intro">
        <div className="copy">
          <h1>
            For the <strong>first step</strong>, and for the next one
          </h1>
          <p>
            Some businesses begin with an idea. Others have years of experience and a feeling that
            they could do more. Both need the same thing to move forward: a clear goal.
          </p>
        </div>
        <Picture name="steps" />
      </section>

      <section className="wrap groups">
        {GROUPS.map(({ name, picture, text, asks, start }) => (
          <div key={name} className="panel group">
            <Picture name={picture} />
            <div className="group-copy">
              <h2>{name}</h2>
              <p>{text}</p>
              <h4>You may be asking</h4>
              <ul>
                {asks.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <h4>Where we would start</h4>
              <p>{start}</p>
            </div>
          </div>
        ))}
      </section>

      <Ledger
        title="What they have in common"
        lead="The size and age of a business matter less than these three things."
        items={SHARED}
      />

      <section className="wrap">
        <Link to="/how-it-works" className="panel next">
          <span>See how it works</span>
          <Arrow />
        </Link>
      </section>
    </main>
  );
}
