import Icon from './Icon';

/* Three engagement models. Commercial terms are agreed per engagement; no pricing is published. */
const PATHS = [
  ['code', 'Self-Service', 'Customers use AvantiQ to develop, deploy and maintain their own AI applications, leveraging the platform’s reusable capabilities.', 'Your team builds and runs'],
  ['person', 'Managed Services', 'Soothsayer develops, deploys, operates and supports AI applications based on customer requirements and the agreed service scope.', 'Soothsayer builds and runs'],
  ['puzzle', 'Co-Development', 'Soothsayer collaborates with customers to onboard use cases, develop applications and enable their internal technical and functional teams.', 'Built together, your teams enabled'],
];

export default function Engagement() {
  return (
    <>
      <ul className="engage">
        {PATHS.map(([icon, name, text, who], i) => <li key={name} className="rv" style={{ '--i': i }}><Icon name={icon} /><h3>{name}</h3><p>{text}</p><span className="tag who">{who}</span></li>)}
      </ul>
      <p className="foot-note">Scope, support and commercial terms are agreed for each engagement.</p>
    </>
  );
}
