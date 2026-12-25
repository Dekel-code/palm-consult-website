// One service in detail: training courses or 24/7 customer care
import { Columns, Crumbs, Ledger, Next, Picture, Section, Title, rich } from '../components/parts';

export default function ServicePage({ title, heading, picture, intro, items, stepsTitle, steps, fitTitle, fit, tipsTitle, tips, quotes, next }) {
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
