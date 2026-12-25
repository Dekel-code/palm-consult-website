import { Columns, Ledger, Next, Picture, Section, Title, rich } from '../components/parts';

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

export default function WhoWeHelpPage() {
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
