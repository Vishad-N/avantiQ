import Link from 'next/link';
import Icon from './Icon';
import { SOLUTIONS } from '@/lib/solutions';

export default function Applications() {
  return (
    <>
      <ul className="isles">
        {SOLUTIONS.map((a, i) => (
          <li key={a.id} className={'rv' + (a.custom ? ' custom' : '')} style={{ '--i': i % 3 }}>
            <Link href={`/solutions#${a.id}`}>
              <Icon name={a.icon} />
              <span className={'tag' + (a.gold ? ' gold' : a.custom ? '' : ' green')}>{a.tag}</span>
              <h3>{a.name}</h3>
              <p>{a.value}</p>
              <span className="more">See the solution</span>
            </Link>
            <span className="stem" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <div className="ground on-dark rv">Shared foundation: coordination · tools · knowledge · controls · visibility</div>
      <p className="foot-note">Example workflows illustrate application patterns. Each implementation is scoped and qualified with you.</p>
    </>
  );
}
