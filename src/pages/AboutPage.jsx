import GuideList from '../components/GuideList';
import { Ask, Columns, Ledger, Picture, Section, Title, rich } from '../components/parts';
import { AIMS, HELP, PRINCIPLES } from '../data/copy';

export default function AboutPage() {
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
