import { Ask, Columns, Ledger, Picture, Section, Title, rich } from '../components/parts';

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

export default function HowItWorksPage() {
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
