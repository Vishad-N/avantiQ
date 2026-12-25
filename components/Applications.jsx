'use client';
import { useRef, useState } from 'react';
import Icon from './Icon';
import { useDemo } from './Demo';

const GENERAL = 'Example applications illustrate patterns. Each organization’s application is built for its own process. Connectors, data permissions, business rules and readiness are confirmed for each implementation.';
const APPS = [
  { id: 'ap', icon: 'invoice', tag: 'Finance', name: 'Finance AP', area: 'Finance workflow',
    short: 'From invoice intake to reviewed exceptions, with human decisions retained.',
    problem: 'Invoices arrive in many formats and exceptions take time to resolve.',
    how: 'Follows each invoice from intake through extraction, vendor matching and PO and receipt checks, or suggests accounting for non-PO invoices.',
    people: 'Reviewers see the original beside the extracted evidence, resolve exceptions and record their decisions.',
    know: 'Whether external systems are read or updated depends on the implementation. ERP posting and payment execution are not implied.' },
  { id: 'assist', icon: 'chart', tag: 'Finance', name: 'Finance Assistance', area: 'Finance workflow',
    short: 'Answers and source-backed research over authorized finance information.',
    problem: 'Finance questions need a new report each time, and research from financial, market and news sources takes days to assemble.',
    how: 'Answers business questions over authorized finance information with the supporting records, and coordinates specialist tasks into summaries, risk analysis and source-backed reports.',
    people: 'Analysts review the findings, limitations stay visible and access follows the application’s data permissions.',
    know: 'Output is analytical. It is not transaction execution or personalized financial advice.' },
  { id: 'disrupt', icon: 'gear', tag: 'Manufacturing', name: 'Manufacturing Disruption Center', area: 'Manufacturing', gold: true,
    short: 'Investigate disruptions, assess constraints and review response options.',
    problem: 'When production is disrupted, the evidence is scattered across systems.',
    how: 'Brings operational context and connected evidence together to investigate the disruption and assess constraints.',
    people: 'Teams review response options within defined plant and site decision boundaries.' },
  { id: 'custom', icon: 'puzzle', tag: 'General and custom', name: 'Your own application', area: 'Custom use case', custom: true,
    short: 'A neutral starter for any process, such as customer support or red-flag detection.',
    problem: 'Your process does not match an example.',
    how: 'Starts from a neutral foundation and adds tools, knowledge and expertise as requirements grow. Support workflows on approved knowledge and reviews for defined risk indicators follow the same pattern.',
    people: 'Defined together, with clear inputs and acceptance criteria. Escalations, investigations and business actions stay with people.' },
];

export default function Applications() {
  const [app, setApp] = useState(APPS[0]);
  const ref = useRef(null);
  const openDemo = useDemo();
  return (
    <>
      <ul className="isles">
        {APPS.map((a, i) => (
          <li key={a.id} className={'rv' + (a.custom ? ' custom' : '')} style={{ '--i': i }}>
            <button type="button" aria-haspopup="dialog" onClick={() => { setApp(a); ref.current.showModal(); ref.current.scrollTop = 0; }}>
              <Icon name={a.icon} />
              <span className={'tag' + (a.gold ? ' gold' : a.custom ? '' : ' green')}>{a.tag}</span>
              <h3>{a.name}</h3>
              <p>{a.short}</p>
              <span className="more">How it works</span>
            </button>
            <span className="stem" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <div className="ground on-dark rv">Shared foundation: coordination · tools · knowledge · controls · visibility</div>
      <p className="foot-note">Example workflows illustrate application patterns. Each implementation is scoped and qualified with you.</p>
      <dialog ref={ref} aria-labelledby="d-title" onClick={e => { if (e.target === ref.current) ref.current.close(); }}>
        <button type="button" className="x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
        <h2 id="d-title">{app.name}</h2>
        <dl><dt>The business problem</dt><dd>{app.problem}</dd><dt>How it works</dt><dd>{app.how}</dd><dt>Where people decide</dt><dd>{app.people}</dd></dl>
        <p className="know"><b>Good to know.</b> {GENERAL} {app.know}</p>
        <p className="actions"><button type="button" className="btn btn-p" onClick={() => { ref.current.close(); openDemo(app.area); }}>Discuss your use case</button></p>
      </dialog>
    </>
  );
}
