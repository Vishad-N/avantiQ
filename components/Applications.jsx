import Link from 'next/link';
import Icon from './Icon';
import { CARDS, CAPTION } from '@/lib/solutions';

export default function Applications() {
  return (
    <>
      <ul className="isles">
        {CARDS.map((a, i) => {
          const Card = a.hidden ? 'div' : Link;
          return (
            <li key={a.id} className={'rv' + (a.custom ? ' custom' : '')} style={{ '--i': i % 4 }}>
              <Card className="isle" {...(a.hidden ? {} : { href: `/solutions#${a.id}` })}>
                <Icon name={a.icon} />
                <span className={'tag' + (a.gold ? ' gold' : a.custom ? '' : ' green')}>{a.tag}</span>
                <h3>{a.name}</h3>
                <p>{a.value}</p>
                {!a.hidden && <span className="more">See the solution</span>}
              </Card>
            </li>
          );
        })}
      </ul>
      <div className="ground on-dark rv">Shared foundation: coordination · tools · knowledge · controls · visibility</div>
      <p className="foot-note">{CAPTION}</p>
    </>
  );
}
