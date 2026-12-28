/* Readable excerpts of two admin screens, set at page type size instead of shrinking a capture */
import { DOCS, MONTHS, TOKENS, COST, RUNS } from '@/lib/screen-data';

const Head = ({ title, tag = 'From the real screen' }) => <figcaption>{title}<span className="tag green">{tag}</span></figcaption>;

export function KnowledgePanel() {
  return (
    <figure className="panel-ui rv" aria-label="Domain Studio: published finance knowledge documents, each with scope, version and status.">
      <Head title="Domain Studio · finance" />
      <ul className="doc-list">
        {DOCS.slice(2).map(([name, file], i) => (
          <li key={file} style={{ '--n': i }}><i aria-hidden="true" /><div><b>{name}</b><small>Global · v1 · {file}</small></div><span>Published</span></li>
        ))}
      </ul>
    </figure>
  );
}

export function OperationsPanel() {
  return (
    <figure className="panel-ui rv" aria-label="Admin Dashboard: 9 use cases, 165 workflow runs, estimated cost about $0.53, monthly tokens and cost, and recent runs.">
      <Head title="Admin Dashboard" tag="Demo figures" />
      <div className="stats">
        {[['9', 'use cases, 8 active'], ['165', 'workflow runs'], ['92.7%', 'run success rate'], ['318.4K', 'tokens, 30 days'], ['≈$0.53', 'estimated cost'], ['6/9', 'reporting ready']].map(([v, l]) => (
          <div key={l}><b>{v}</b><small>{l}</small></div>
        ))}
      </div>
      <div className="months" aria-hidden="true">
        {MONTHS.map((m, i) => (
          <span key={m}><i>{TOKENS[i] > 0 && <><b style={{ height: `${TOKENS[i] * 100}%`, '--n': i }} /><b style={{ height: `${COST[i] * 100}%`, '--n': i }} /></>}</i>{m}</span>
        ))}
      </div>
      <ul className="run-list">
        {RUNS.slice(0, 3).map(([id, app, , time, cost], n) => (
          <li key={id} style={{ '--n': n + 3 }}><span>{app}</span><small>{time} · {cost}</small></li>
        ))}
      </ul>
      <p className="demo-note">Development data, not customer results. Success means a run completed, not that its answer was accurate.</p>
    </figure>
  );
}
