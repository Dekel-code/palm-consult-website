// How it works, and Who we help
import { Ask, Columns, Ledger, Next, Picture, Section, keep } from './parts';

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

const WEEK = [
  ['Learn', 'Follow a lesson from your plan, at a time that suits you.'],
  ['Check', 'Take the short quiz, and see at once what needs another look.'],
  ['Talk', 'Bring your questions to your 1-on-1 session.'],
  ['Apply', 'Choose one thing to try in your business before the next session.'],
];

const READY = [
  ['Your goal in one sentence', 'It does not have to be perfect. It gives the first conversation a direction.'],
  ['What works, and what gets in the way', 'A short list of each is enough to see where learning would help most.'],
  ['The numbers you already follow', 'If there are none yet, that tells us something useful too.'],
  ['The question on your mind', 'Bring the one you would most like to have answered.'],
];

const CONSTANTS = [
  ['Your goals lead', 'Each stage goes back to what you want to achieve.'],
  ['You can see your progress', 'Quizzes and tests show what you have learned and what still needs attention.'],
  ['Support between sessions', '24/7 customer care is there when a question cannot wait for the next session.'],
];

export function HowItWorks() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <h1>A clear path from your goals to your next stage</h1>
          <p>
            Partnership with Palm Consult moves through four stages. Here is what happens in each
            one, what we ask of you and what you can expect from us.
          </p>
        </div>
        <Picture name="route" />
      </Section>

      <Section>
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
                  <dd>{keep(you)}</dd>
                </div>
                <div>
                  <dt>Our part</dt>
                  <dd>{we}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Section>

      <Columns
        ground="paper"
        title="What a week could look like"
        lead="Every education plan is different. Here is one way to fit learning around a working week."
        items={WEEK}
      />

      <Columns title="What stays the same throughout" items={CONSTANTS} />

      <Ledger
        title="Good to have ready"
        lead="You can begin without any preparation. If you want to get more from the first conversation, think about these four things."
        items={READY}
      />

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

const ROLES = [
  ['Owners and founders', 'A clearer view of the whole business, and someone to talk decisions through with.'],
  ['Managers', 'Ways to organize work, follow results and pass on what the team knows.'],
  ['Teams', 'Lessons and clear instructions that make good work easier to repeat.'],
  ['Customers', 'Guidance that helps them get more from what you offer.'],
];

const SHARED = [
  ['A goal worth planning for', 'It may be a first launch or a new direction. A clear goal gives the learning its purpose.'],
  ['Questions of their own', 'The lessons and sessions do their best work when you bring your own questions to them.'],
  ['Room for a second opinion', 'Growth is easier to manage with an expert at your side.'],
];

export function WhoWeHelp() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <h1>For the first step, and for the next one</h1>
          <p>
            Some businesses begin with an idea. Others have years of experience and a feeling that
            they could do more. Both need the same thing to move forward: a clear goal.
          </p>
        </div>
        <Picture name="steps" />
      </Section>

      <Section ground="paper" className="groups">
        {GROUPS.map(({ name, picture, text, asks, start }) => (
          <div key={name} className="panel group">
            <Picture name={picture} tone="day" />
            <div className="group-copy">
              <h2>{name}</h2>
              <p>{text}</p>
              <h3>You may be asking</h3>
              <ul>
                {asks.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <h3>Where we would start</h3>
              <p>{start}</p>
            </div>
          </div>
        ))}
      </Section>

      <Ledger
        title="Inside the business"
        lead="Learning reaches further than the person who signs up. These are the people it can help."
        items={ROLES}
      />

      <Columns
        title="What they have in common"
        lead="The size and age of a business matter less than these three things."
        items={SHARED}
      />

      <Section>
        <Next to="/how-it-works" label="See how it works" />
      </Section>
    </main>
  );
}
