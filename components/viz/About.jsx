import Icon from '../Icon';
import QCells from '../QCells';

const n = i => ({ '--n': i });
const ICONS = ['person', 'key', 'flag', 'chart', 'puzzle'];

/* five principles as stops along one route; principles: [title, text] */
export function Principles({ principles }) {
  return (
    <ol className="route5">
      {principles.map(([title, text], i) => (
        <li key={title} className="rv" style={{ '--i': i % 2 }}>
          <span className="num" aria-hidden="true">{i + 1}</span>
          <span className="stop" aria-hidden="true"><Icon name={ICONS[i]} bare centered className="v-ico" /></span>
          <div><h3>{title}</h3><p>{text}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function Since() {
  return (
    <div className="since rv" role="img" aria-label="Working with enterprises since 2014.">
      <QCells />
      <p><span>Working with enterprises since</span><b>2014</b></p>
    </div>
  );
}
