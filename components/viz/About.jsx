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

export function WorkPath() {
  return (
    <div className="work rv" role="img" aria-label="You tell us the workflow, inputs, systems and decisions. We build the first application with your team, then your team builds the next.">
      <ul className="work-in">{['The workflow', 'Its inputs', 'The systems involved', 'The decisions people make'].map((t, i) => <li key={t} style={n(i)}>{t}</li>)}</ul>
      <i className="work-arrow" aria-hidden="true" />
      <div className="work-first"><Icon name="screen" /><b>First application</b><span>Built with your team</span></div>
      <i className="work-arrow" aria-hidden="true" />
      <div className="work-next">
        <ul aria-hidden="true">{[0, 1, 2].map(i => <li key={i} style={n(i + 4)}><Icon name="screen" bare centered className="v-ico" /></li>)}</ul>
        <b>The next ones</b><span>Built by your team</span>
      </div>
    </div>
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
