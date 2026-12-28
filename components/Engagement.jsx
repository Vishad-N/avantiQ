import Icon from './Icon';

/* Three ways to work together. Commercial terms are agreed per engagement; no pricing is published. */
const PATHS = [
  ['code', 'Self-service', 'Your development teams build and maintain applications.'],
  ['puzzle', 'Co-development', 'Soothsayer and your teams jointly build, deploy and scale applications.'],
  ['person', 'Managed implementation', 'Soothsayer helps design, implement and support applications.'],
];

export default function Engagement() {
  return (
    <>
      <ul className="engage">
        {PATHS.map(([icon, name, text], i) => <li key={name} className="rv" style={{ '--i': i }}><Icon name={icon} /><h3>{name}</h3><p>{text}</p></li>)}
      </ul>
      <p className="foot-note">Scope, support and commercial terms are agreed for each engagement.</p>
    </>
  );
}
