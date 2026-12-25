// The worked example in each education guide
import { keep } from './parts';
import { ACADEMY, AUTOMATE, FLOW_STEPS, KPI_ROWS, MANUAL, REPORT_CHAIN } from './guides';

const Exhibit = ({ title, note, children }) => (
  <figure className="exhibit">
    <figcaption>
      <h3>{title}</h3>
      {note && <p>{note}</p>}
    </figcaption>
    {children}
  </figure>
);

// On a phone each row becomes a card, and every value carries its column name.
export function Table({ head, rows, first = head[0] }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th scope="col">{first}</th>
          {head.slice(1).map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {cells.map((c, i) => (
              <td key={head[i + 1]} data-label={head[i + 1]}>
                {keep(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const Kpis = () => (
  <Exhibit
    title="From goal to indicator"
    note="Four example rows. Work from left to right, and let your own goals decide what belongs in the table."
  >
    <Table head={['Goal', 'Question to answer', 'Indicator', 'Looked after by', 'How often']} rows={KPI_ROWS} />
  </Exhibit>
);

const Flow = () => (
  <Exhibit
    title="The path of a customer request"
    note="An example with five steps. Under each step is the one thing to watch, so you notice early when it stops working."
  >
    <div className="flow">
      <p className="flow-loop">Not right yet</p>
      <ol>
        {FLOW_STEPS.map(([name, text, watch]) => (
          <li key={name}>
            <h4>{name}</h4>
            <p>{text}</p>
            <p className="flow-watch">
              <strong>Watch</strong> {watch}
            </p>
          </li>
        ))}
      </ol>
    </div>
  </Exhibit>
);

const Report = () => (
  <>
    <Exhibit
      title="How figures become a decision"
      note="Every automated report runs through the same five stages. One question at each stage keeps it healthy."
    >
      <ol className="chain">
        {REPORT_CHAIN.map(([name, text, check]) => (
          <li key={name}>
            <h4>{name}</h4>
            <p>{text}</p>
            <p className="chain-check">{check}</p>
          </li>
        ))}
      </ol>
    </Exhibit>
    <Exhibit title="What to automate first">
      <dl className="sort">
        {AUTOMATE.map(([name, text]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </Exhibit>
  </>
);

const Academy = () => (
  <Exhibit
    title="How an academy fits together"
    note="An example with four levels. The highlighted entries show the way one learner takes through it."
  >
    <div className="levels">
      {ACADEMY.map(([level, entries, on]) => (
        <div key={level}>
          <h4>{level}</h4>
          <ul>
            {entries.map((e, i) => (
              <li key={e} className={i === on ? 'is-on' : undefined}>
                {e}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Exhibit>
);

const Mark = ({ n }) => (
  <span className="mark" aria-hidden="true">
    {n}
  </span>
);

const Manual = () => (
  <Exhibit title="A manual page that works" note="An example page on the left, and the reason for each part on the right.">
    <div className="manual">
      <div className="sheet">
        <h4>
          <Mark n={1} />
          {MANUAL.title}
        </h4>
        <p>
          <Mark n={2} />
          <strong>Use this page when</strong> {MANUAL.when[0].toLowerCase() + MANUAL.when.slice(1)}
        </p>
        <div>
          <Mark n={3} />
          <ol>
            {MANUAL.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <p>
          <Mark n={4} />
          <strong>If something goes wrong</strong> {MANUAL.wrong}
        </p>
        <p>
          <Mark n={5} />
          {MANUAL.owner}
        </p>
      </div>
      <ol className="notes">
        {MANUAL.notes.map(([name, text], i) => (
          <li key={name}>
            <Mark n={i + 1} />
            <div>
              <h4>{name}</h4>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </Exhibit>
);

export const EXHIBITS = {
  'key-performance-indicators': Kpis,
  'workflow-methods': Flow,
  'automated-reporting': Report,
  'online-academy': Academy,
  'support-manuals': Manual,
};
