import Icon from './Icon';

/* The four stages of getting started, on Home and About */
const STAGES = [
  ['lens', 'Select and map', 'Agree the business problem, users, data, permissions, policies and required decisions.'],
  ['screen', 'Demonstrate', 'Show the working application with supporting evidence, activity and available cost data.'],
  ['shield', 'Enable and qualify', 'Agree administrator/developer enablement, operational handoff, support and production readiness.'],
  ['flag', 'Scale', 'Expand via the selected customer engagement model.'],
];

export default function Stages() {
  return (
    <ol className="path">
      {STAGES.map(([icon, name, text], i) => <li key={name} className="rv" style={{ '--i': i }}><Icon name={icon} /><div><i aria-hidden="true">{i + 1}</i><b>{name}</b>{text}</div></li>)}
    </ol>
  );
}
