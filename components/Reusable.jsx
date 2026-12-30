/* AVQ-058: not rendered until the product team confirms this list (lib/confirm.js). The entries are a draft. */
import { CONFIRMED } from '@/lib/confirm';

const ITEMS = [
  ['Platform tools', 'Database queries, guarded REST calls, file and search tools', 'Needs configuration'],
  ['Knowledge services', 'Reviewed, published and scoped knowledge', 'Needs configuration'],
  ['Workflow components', 'Shared execution services for agents and workflows', 'Application-specific work'],
  ['Integration patterns', 'Connector extension points', 'Application-specific work'],
];

export default function Reusable() {
  if (!CONFIRMED.reusable) return null;
  return (
    <div className="reusable">
      <h3 className="sub-h">Reusable Capabilities</h3>
      <ul className="facts">{ITEMS.map(([name, text, how]) => <li key={name}><h3>{name}</h3><p>{text}</p><span className="tag">{how}</span></li>)}</ul>
    </div>
  );
}
