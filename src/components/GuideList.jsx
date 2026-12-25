import { Link } from 'react-router-dom';
import { GUIDES, pathOf } from '../data/guides';
import { Arrow } from './parts';

// The five guides as a ruled list. onPick tells the page which one the reader is looking at.
export default function GuideList({ picked, onPick }) {
  return (
    <ul className="rows">
      {GUIDES.map((g, i) => (
        <li key={g.slug}>
          <Link
            to={pathOf(g)}
            className={i === picked ? 'is-on' : undefined}
            onPointerEnter={onPick && (() => onPick(i))}
            onFocus={onPick && (() => onPick(i))}
          >
            <h3>{g.name}</h3>
            <p>{g.short}</p>
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}
