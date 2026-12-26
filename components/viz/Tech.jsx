/* Three tools, three different drawings, then the integration hub and the stack */
import Icon from '../Icon';
import Hub from './Hub';

const n = i => ({ '--n': i });

function Initializr() {
  return (
    <div className="v-init rv" role="img" aria-label="Define a project, choose a starter and execution style, validate, inspect the files and download a verified ZIP.">
      <ol>
        {[['Define', 'UI or command line'], ['Choose', 'General, Finance or Manufacturing'], ['Validate', 'Form, YAML or JSON'], ['Inspect', 'File inventory'], ['Download', 'Verified ZIP']].map(([a, b], i) => (
          <li key={a} style={n(i)}><i>{i + 1}</i><b>{a}</b><span>{b}</span></li>
        ))}
      </ol>
      <div className="v-zip"><Icon name="stack" /><span>Starter project</span></div>
    </div>
  );
}

function Studio() {
  return (
    <div className="v-studio rv" role="img" aria-label="DOCX, PDF, text, PNG and JPEG files are reviewed, published and retired, with revisions and audit history.">
      <ul className="v-files">{['DOCX', 'PDF', 'TXT', 'PNG', 'JPEG'].map((f, i) => <li key={f} style={n(i)}>{f}</li>)}</ul>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">{[10, 30, 50, 70, 90].map(x => <path key={x} d={`M${x} 0C${x} 24 50 14 50 40`} />)}</svg>
      <ol className="v-life">{[['lens', 'Review'], ['shield', 'Publish'], ['flag', 'Retire']].map(([icon, t], i) => <li key={t} style={n(i + 3)}><Icon name={icon} bare centered className="v-ico" />{t}</li>)}</ol>
      <p>Revisions and audit history at every stage</p>
    </div>
  );
}

const MODULES = ['Dashboard', 'Use cases', 'Registration', 'Workflow runs', 'Tools Library', 'Templates', 'Documentation', 'Deployments', 'Platform health', 'Settings'];
/* where module i sits on the ring, in percent */
const spot = i => { const a = (i / MODULES.length) * Math.PI * 2 - Math.PI / 2; return [50 + 39 * Math.cos(a), 50 + 43 * Math.sin(a)]; };
const REPORTS = [['chart', 'Token usage', 'By application and environment'], ['bolt', 'Models used', 'For each call'], ['gear', 'Fallbacks', 'How often they happen']];

function Admin() {
  return (
    <div className="v-orbit rv" role="img" aria-label={`AvantiQ Admin modules: ${MODULES.join(', ')}.`}>
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <ellipse cx="60" cy="50" rx="46.8" ry="43" />
        {MODULES.map((m, i) => {
          const [x, y] = spot(i);
          const d = `M60 50L${(x * 1.2).toFixed(2)} ${y.toFixed(2)}`;
          return <g key={m} style={n(i)}><path className="spoke" d={d} /><path className="pulse" d={d} pathLength="1" /></g>;
        })}
      </svg>
      <div className="v-hub"><Icon name="screen" bare centered className="v-ico" /><b>Admin</b></div>
      <ul>
        {MODULES.map((m, i) => {
          const [x, y] = spot(i);
          return <li key={m} style={{ ...n(i), '--x': `${x.toFixed(2)}%`, '--y': `${y.toFixed(2)}%` }}>{m}</li>;
        })}
      </ul>
    </div>
  );
}

const DRAWINGS = [Initializr, Studio, Admin];

/* tools: [name, text, benefit] */
export function ToolRows({ tools }) {
  return (
    <div className="trows">
      {tools.map(([name, text, benefit], i) => {
        const Drawing = DRAWINGS[i];
        return (
          <article key={name} className="trow">
            <div className="trow-copy rv">
              <h3>{name}</h3><p>{text}</p><p className="pull">{benefit}</p>
              {Drawing === Admin && <ul className="reports">{REPORTS.map(([icon, t, d], k) => <li key={t} style={n(k)}><Icon name={icon} bare centered className="v-ico" /><b>{t}</b><span>{d}</span></li>)}</ul>}
            </div>
            <Drawing />
          </article>
        );
      })}
    </div>
  );
}

const STACK = [
  ['Application services', ['Python', 'FastAPI']],
  ['Admin UI', ['React', 'TypeScript', 'Vite']],
  ['Data', ['PostgreSQL']],
  ['Delivery', ['Docker', 'Azure Kubernetes Service', 'Azure Container Registry', 'Azure DevOps or GitHub']],
];

/* items: [name, text] for business data, intake and foundation */
export function Integrations({ items }) {
  const [data, intake, foundation] = items;
  return (
    <>
      <Hub intake={intake} data={data} />
      <div className="stackline rv">
        <h3>{foundation[0]}</h3>
        <p>{foundation[1]}</p>
        <div className="stack-cols">{STACK.map(([layer, names], i) => <div key={layer} style={n(i)}><h4>{layer}</h4><ul>{names.map(t => <li key={t}>{t}</li>)}</ul></div>)}</div>
      </div>
    </>
  );
}
