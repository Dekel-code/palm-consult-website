// Building blocks shared by the pages of design G
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createBoard } from './blocks';

const STILLS = import.meta.glob('../../assets/blocks/*.webp', { eager: true, import: 'default' });

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A block picture. It builds itself once when it comes into view and changes over when `name` changes.
// `name` can also be a board made with `levels`. Without WebGL the finished still is shown instead.
export function Picture({ name, tone }) {
  const canvas = useRef(null);
  const board = useRef(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (still) return undefined;
    try {
      board.current = createBoard(canvas.current, name, { tone, still: calm() });
      return () => board.current.dispose();
    } catch {
      setStill(true);
      return undefined;
    }
    // The name may change later without a new board: see below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, tone]);
  useEffect(() => {
    if (!still) board.current?.show(name);
  }, [name, still]);

  const src = STILLS[`../../assets/blocks/${name}${tone ? `-${tone}` : ''}.webp`];
  return (
    <div className="picture" aria-hidden="true">
      {!still && <canvas ref={canvas} />}
      {still && src && <img src={src} alt="" width="1200" height="800" />}
    </div>
  );
}

// Keeps "1-on-1" together at the end of a line.
export const keep = (text) =>
  text.split(/(1-on-1)/).map((s, i) => (i % 2 ? <span key={i} className="keep">{s}</span> : s));

export const Arrow = ({ back }) => (
  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <path d={back ? 'M21 12H4M11 5l-7 7 7 7' : 'M3 12h17M13 5l7 7-7 7'} />
  </svg>
);

// ground: 'paper' for the light sections, 'band' for the blue ones; dark when left out
export const Section = ({ ground, className = '', children, ...rest }) => (
  <section className={ground} {...rest}>
    <div className={`wrap ${className}`}>{children}</div>
  </section>
);

export const Crumbs = ({ to, label, here }) => (
  <nav className="crumbs" aria-label="Breadcrumb">
    <Link to={to}>{label}</Link>
    <span aria-hidden="true">/</span>
    <span aria-current="page">{here}</span>
  </nav>
);

// Short texts side by side under one heading; numbered when the order matters
export const Columns = ({ title, lead, items, numbered, ground }) => {
  const List = numbered ? 'ol' : 'ul';
  return (
    <Section ground={ground}>
      <div className="columns-head">
        <h2>{title}</h2>
        {lead && <p>{keep(lead)}</p>}
      </div>
      <List className={`columns columns--${items.length} ${numbered ? 'columns--numbered' : ''}`}>
        {items.map(([name, text]) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{keep(text)}</p>
          </li>
        ))}
      </List>
    </Section>
  );
};

// A heading beside a ruled list of short entries
export const Ledger = ({ title, lead, items, ground, children }) => (
  <Section ground={ground} className="ledger">
    <div className="ledger-head">
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
    <div className="entries">
      {children ||
        items.map(([name, text]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{keep(text)}</p>
          </div>
        ))}
    </div>
  </Section>
);

export const Questions = ({ title, lead, items }) => (
  <Ledger title={title} lead={lead}>
    {items.map(([question, answer]) => (
      <details key={question}>
        <summary>
          <h3>{question}</h3>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <path d="M12 4v16" />
            <path d="M4 12h16" />
          </svg>
        </summary>
        <p>{keep(answer)}</p>
      </details>
    ))}
  </Ledger>
);

export const Ask = ({ title, text, picture = 'question' }) => (
  <Section ground="band" className="split ask">
    <div className="copy">
      <h2>{title}</h2>
      <p>{keep(text)}</p>
      <Link to="/join" className="btn">
        Contact us
      </Link>
    </div>
    <Picture name={picture} />
  </Section>
);

export const Next = ({ to, label, back }) => (
  <Link to={to} className={`panel next ${back ? 'next--back' : ''}`}>
    <span>{label}</span>
    <Arrow back={back} />
  </Link>
);
