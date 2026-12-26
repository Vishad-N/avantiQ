import Icon from '../Icon';

const n = i => ({ '--n': i });
const ICONS = ['key', 'bolt', 'shield', 'person', 'book', 'gear'];

/* six controls around one shield; controls: [name, text] */
export function Controls({ controls }) {
  const Column = ({ from, className }) => (
    <ul className={className}>
      {controls.slice(from, from + 3).map(([name, text], i) => (
        <li key={name} className="rv" style={{ '--i': i }}>
          <Icon name={ICONS[from + i]} className="ctl-ico" />
          <div><h3>{name}</h3><p>{text}</p></div>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ctl">
      <Column from={0} className="left" />
      <div className="ctl-mid rv" aria-hidden="true">
        <i /><i /><i />
        <Icon name="shield" bare centered className="ctl-shield" />
        <span>Your applications</span>
      </div>
      <Column from={3} className="right" />
    </div>
  );
}

/* what stays put and what crosses the boundary; places: [name, text] */
export function DataMap({ places }) {
  const [app, admin, ai, traces] = places;
  const lanes = [
    [admin, 'chart', ['Identifiers', 'Statuses', 'Timestamps', 'Usage', 'Cost', 'Approved links'], 'Operational information only', ''],
    [ai, 'bolt', ['Documents to process', 'As approved configuration allows'], 'Only what is configured', ''],
    [traces, 'lens', ['Model inputs', 'Model outputs'], 'Off until approved', 'locked'],
  ];
  return (
    <div className="dmap">
      <div className="dmap-home rv">
        <div className="dmap-top"><Icon name="server" /><h3>{app[0]}</h3></div>
        <p>{app[1]}</p>
        <ul>{[['book', 'Business records'], ['chart', 'Reports'], ['person', 'Review decisions'], ['flag', 'Results']].map(([icon, t], i) => <li key={t} style={n(i)}><Icon name={icon} bare centered className="dmap-ico" />{t}</li>)}</ul>
        <p className="dmap-foot"><Icon name="key" bare centered className="dmap-key" />Owned by the application</p>
      </div>
      <ul className="dmap-lanes">
        {lanes.map(([place, icon, chips, gate, cls], i) => (
          <li key={place[0]} className={'rv ' + cls} style={{ '--i': i }}>
            <div className="wire" aria-hidden="true"><span>{gate}</span></div>
            <div className="dest">
              <h3><Icon name={icon} bare centered className="v-ico" />{place[0]}</h3>
              <p>{place[1]}</p>
              <ul>{chips.map(c => <li key={c}>{c}</li>)}</ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Commitments() {
  return (
    <div className="pact rv" role="img" aria-label="Commitments agreed in the deployment and commercial scope, fitted with the final qualification your environment determines.">
      <div><Icon name="puzzle" bare centered className="v-ico" /><b>Agreed scope</b><span>Security, compliance and availability, through the deployment and commercial scope</span></div>
      <i aria-hidden="true">+</i>
      <div><Icon name="flag" bare centered className="v-ico" /><b>Your environment</b><span>Final operational and security qualification</span></div>
    </div>
  );
}
