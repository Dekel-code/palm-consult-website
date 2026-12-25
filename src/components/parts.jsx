// Building blocks shared by the pages
import { Children, cloneElement, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const STILLS = import.meta.glob('../blocks/stills/*.webp', { eager: true, import: 'default' });

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A block picture. It builds itself once when it comes into view and changes over when `name` changes.
// `name` can also be the list of answers from the self-check. Without WebGL the finished still is shown.
export function Picture({ name, tone }) {
  const canvas = useRef(null);
  const board = useRef(null);
  const latest = useRef(name);
  const [still, setStill] = useState(false);

  // The 3D code is large, so it loads after the text is on the page.
  useEffect(() => {
    if (still) return undefined;
    let gone = false;
    import('../blocks/blocks')
      .then(({ createBoard }) => {
        if (!gone) board.current = createBoard(canvas.current, latest.current, { tone, still: calm() });
      })
      .catch(() => setStill(true));
    return () => {
      gone = true;
      board.current?.dispose();
      board.current = null;
    };
  }, [still, tone]);
  useEffect(() => {
    latest.current = name;
    board.current?.show(name);
  }, [name]);

  const src = STILLS[`../blocks/stills/${name}${tone ? `-${tone}` : ''}.webp`];
  return (
    <div className="picture" aria-hidden="true">
      {!still && <canvas ref={canvas} />}
      {still && src && <img src={src} alt="" width="1200" height="800" />}
    </div>
  );
}

// Where the pen stroke under a word starts (in em), so that it clears the tail of the first letter
const CLEAR = { g: 0.56, p: 0.36, y: 0.36 };

// *Words* between stars are stressed, one _word_ can have a pen stroke under it,
// and "1-on-1" stays together at the end of a line.
export const rich = (text) =>
  text.split(/(\*[^*]+\*|_[^_]+_|1-on-1)/).map((s, i) => {
    if (i % 2 === 0) return s;
    if (s[0] === '*') return <em key={i}>{rich(s.slice(1, -1))}</em>;
    if (s[0] === '_') {
      return (
        <em key={i} className="stroke" style={{ '--from': `${CLEAR[s[1]] || 0}em` }}>
          {s.slice(1, -1)}
        </em>
      );
    }
    return (
      <span key={i} className="keep">
        {s}
      </span>
    );
  });

// A heading or a statement whose words light up one after another when it comes into view.
// It can be read before that: the words are only a shade quieter.
export function Title({ as: Tag = 'h2', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && setLit(true), {
      rootMargin: '0px 0px -12% 0px',
    });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);

  let count = 0;
  const words = (node) => {
    if (typeof node !== 'string') return cloneElement(node, {}, Children.map(node.props.children, words));
    return node.split(/(\s+)/).map((w) => {
      if (!w.trim()) return w;
      count += 1;
      return (
        <span key={count} style={{ '--i': count }}>
          {w}
        </span>
      );
    });
  };
  return (
    <Tag ref={ref} className={`lit ${lit ? 'is-lit' : ''} ${className}`} {...rest}>
      {Children.map(children, (c) => (typeof c === 'string' ? rich(c).map(words) : words(c)))}
    </Tag>
  );
}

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

// Short texts side by side under one heading. look: 'numbered' when the order matters, 'quotes' for questions
export const Columns = ({ title, lead, items, look = '', ground }) => {
  const List = look === 'numbered' ? 'ol' : 'ul';
  return (
    <Section ground={ground}>
      <div className="columns-head">
        <Title>{title}</Title>
        {lead && <p>{rich(lead)}</p>}
      </div>
      <List className={`columns columns--${items.length} ${look}`}>
        {items.map(([name, text]) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{rich(text)}</p>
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
      <Title>{title}</Title>
      {lead && <p>{rich(lead)}</p>}
    </div>
    <div className="entries">
      {children ||
        items.map(([name, text]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{rich(text)}</p>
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
        <p>{rich(answer)}</p>
      </details>
    ))}
  </Ledger>
);

export const Ask = ({ title, text, picture = 'question' }) => (
  <Section ground="band" className="split ask">
    <div className="copy">
      <Title>{title}</Title>
      <p>{rich(text)}</p>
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
