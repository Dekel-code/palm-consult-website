// How it works, and Who we help
import { Ask, Columns, Ledger, Next, Picture, Section, Title, rich } from './parts';

const STAGES = [
  [
    'Set your goals',
    'Every plan needs a destination. It starts with an honest look at your business: what works today, and *what you want to change*.',
  ],
  [
    'Build your education plan',
    'With the goals clear, it is easier to see *what to learn first*, and what can wait.',
  ],
  [
    'Learn at your level',
    'The training courses turn the plan into *knowledge you can use*, at a level that suits you.',
  ],
  [
    'Put it to work',
    'Knowledge proves itself in daily business. Customer care is there while you apply it and decide *what comes next*.',
  ],
];

const GAINS = [
  ['Clarity', 'You know where you are going, and why.'],
  ['Knowledge', 'You understand the subjects that matter to your business.'],
  ['Confidence', 'You make decisions with a better view of what follows.'],
  ['Momentum', 'Each step makes the next one easier to see.'],
];

const CONSTANTS = [
  ['Your goals lead', 'Each stage goes back to what you want to achieve.'],
  ['You can see your progress', 'You know what you have learned, and what still needs attention.'],
  ['Support along the way', 'Questions come up as you grow, and customer care is there for them.'],
];

const READY = [
  ['Your goal in one sentence', 'It does not have to be perfect. It gives you a direction.'],
  ['What works, and what gets in the way', 'A short list of each shows where learning would help most.'],
  ['The numbers you already follow', 'If there are none yet, that is useful to know too.'],
  ['The question on your mind', 'Begin with the one you would most like to have answered.'],
];

export function HowItWorks() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Title as="h1">A clear path from your _goals_ to your next stage</Title>
          <p>
            {rich(
              'Every business is different, so no two paths look quite the same. What they share is *a direction*.'
            )}
          </p>
        </div>
        <Picture name="route" />
      </Section>

      <Section>
        <ol className="stages">
          {STAGES.map(([name, text]) => (
            <li key={name}>
              <Title>{name}</Title>
              <p>{rich(text)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Columns ground="paper" look="words" title="What you *take with you*" items={GAINS} />

      <Columns title="What stays the same *throughout*" items={CONSTANTS} />

      <Ledger
        title="Worth thinking about *first*"
        lead="A little thought at the beginning makes every later step easier."
        items={READY}
      />

      <Ask
        picture="join"
        title="Ready to set your *first goal*?"
        text="Tell us about your business and what you would like to change."
      />
    </main>
  );
}

const GROUPS = [
  {
    name: 'New businesses',
    title: '*New* businesses',
    picture: 'one',
    text: 'You have an idea and the drive to make it work. What you may not have yet is *a map*. We help you learn the fundamentals in a sensible order, so you can act with confidence from the beginning.',
    asks: ['What should I learn first?', 'Which numbers should I be watching?', 'How will I know I am ready for the next step?'],
    start: 'With the fundamentals, in an order that makes sense for you.',
  },
  {
    name: 'Established businesses',
    title: '*Established* businesses',
    picture: 'four',
    text: 'You know your business well, and that can make it harder to see past the way things have always been done. We help you take *a fresh look*, improve what you have and move beyond your current limits.',
    asks: ['What is holding us back from growing?', 'How can we share what our people know?', 'Are our reports helping us decide?'],
    start: 'With a clear view of where you are, and where you want to be.',
  },
];

const ROLES = [
  ['Owners and founders', 'A clearer view of the whole business, and someone to talk decisions through with.'],
  ['Managers', 'Ways to organize work, follow results and pass on what the team knows.'],
  ['Teams', 'Lessons and clear instructions that make good work easier to repeat.'],
  ['Customers', 'Guidance that helps them get more from what you offer.'],
];

const SHARED = [
  ['A goal worth planning for', 'It may be a first launch or a new direction.'],
  ['Questions of their own', 'A good question is where useful learning begins.'],
  ['Room for a second opinion', 'Growth is easier to manage with an expert at your side.'],
];

export function WhoWeHelp() {
  return (
    <main>
      <Section className="split intro">
        <div className="copy">
          <Title as="h1">For the first step, and for the _next_ one</Title>
          <p>
            {rich(
              'Some businesses begin with an idea. Others have years of experience and a feeling that they could do more. Both need the same thing to move forward: *a clear goal*.'
            )}
          </p>
        </div>
        <Picture name="steps" />
      </Section>

      <Section ground="paper" className="groups">
        {GROUPS.map(({ name, title, picture, text, asks, start }) => (
          <div key={name} className="panel group">
            <Picture name={picture} tone="day" />
            <div className="group-copy">
              <Title>{title}</Title>
              <p>{rich(text)}</p>
              <h3>You may be asking</h3>
              <ul className="voices">
                {asks.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <h3>Where to begin</h3>
              <p>{start}</p>
            </div>
          </div>
        ))}
      </Section>

      <Ledger
        title="Inside *the business*"
        lead="Learning reaches further than the person who signs up. These are the people it can help."
        items={ROLES}
      />

      <Columns
        title="What they have *in common*"
        lead="The size and age of a business matter less than these three things."
        items={SHARED}
      />

      <Section>
        <Next to="/how-it-works" label="See how it works" />
      </Section>
    </main>
  );
}
