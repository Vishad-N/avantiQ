'use client';
import { useState } from 'react';
import Icon from './Icon';

/* The approved six-step invoice workflow. Names and figures are hypothetical; nothing is posted, paid or routed. */
const STEPS = [
  { icon: 'chat', name: 'Request', text: 'An invoice needs review. The request carries its reference number.' },
  { icon: 'puzzle', name: 'AI', text: 'Specialist agents interpret the request, gather context and summarize findings with evidence.' },
  { icon: 'server', name: 'Systems', text: 'An authorized tool reads relevant records.' },
  { icon: 'code', name: 'Code', text: 'Deterministic rules run calculations and validations.' },
  { icon: 'person', name: 'Person', text: 'An authorized reviewer inspects findings and sources, then approves or rejects.' },
  { icon: 'flag', name: 'Result', text: 'Record the decision, supporting evidence and available usage and cost records.' },
];
const PERSON = 4;
const FINDING = 'Invoiced quantity 100, received 90';
const CHECK = 'Quantity variance outside tolerance';
const SOURCES = 'PO-0001, goods receipt GR-0001';

const Rows = ({ className = 'ticket', list }) => (
  <ul className={className}>{list.map(([a, b], i) => <li key={a} style={{ '--n': i }}><b>{a}</b><span>{b}</span></li>)}</ul>
);

function Artifact({ step, decision, decide }) {
  if (step === 0) return <Rows list={[['Invoice', 'INV-0001'], ['Supplier', 'Sample Supplier'], ['Status', 'Needs review']]} />;
  if (step === 1) return <Rows list={[['Finding', FINDING], ['Evidence', SOURCES]]} />;
  if (step === 2) return <Rows list={[['Purchase order PO-0001', '100 units'], ['Goods receipt GR-0001', '90 units']]} />;
  if (step === 3) return <Rows list={[['Quantity check', CHECK], ['Duplicate invoice check', 'None found']]} />;
  if (step === PERSON) return (
    <div className="decide">
      <Rows list={[['Agent finding', FINDING], ['Code check', CHECK], ['Sources', SOURCES]]} />
      <div role="group" aria-label="Reviewer decision">
        <button type="button" className="approve" aria-pressed={decision === 'Approved'} onClick={() => decide('Approved')}>Approve</button>
        <button type="button" className="reject" aria-pressed={decision === 'Rejected'} onClick={() => decide('Rejected')}>Reject</button>
      </div>
    </div>
  );
  return <Rows className="ticket trace" list={[['Status', `${decision} by the reviewer`], ['Usage', 'Model usage, where available'], ['Cost', 'Cost record, where available'], ['Health', 'Application health'], ['Trace', 'Steps and evidence recorded']]} />;
}

export default function HowItWorks() {
  const [step, setStep] = useState(0);
  const [decision, setDecision] = useState(null);
  const go = next => { setStep(next); if (next < PERSON) setDecision(null); };
  /* the workflow waits here until a person decides */
  const waiting = step === PERSON && !decision;
  const now = STEPS[step];

  return (
    <figure className="orch rv" aria-label="Illustrative accounts payable workflow: a request arrives, AI agents summarize findings, an authorized tool reads records, code validates them, a person approves or rejects, and the result is recorded.">
      <div className="orch-top">
        <span className="tag gold">Illustrative workflow</span>
      </div>
      <ol className="nodes">
        {STEPS.map((s, i) => (
          <li key={s.name} className={step === i ? 'on' : step > i ? 'past' : ''}>
            <button type="button" onClick={() => go(i)} disabled={i > PERSON && !decision} aria-current={step === i ? 'step' : undefined}>
              <span className="orb"><Icon name={s.icon} bare centered className="pod" /></span>
              <b>{i + 1}. {s.name}</b>
            </button>
          </li>
        ))}
      </ol>
      <div className="support">
        <span className="chip"><Icon name="book" bare centered className="pod" />Reviewed knowledge</span>
        <span className="chip"><Icon name="key" bare centered className="pod" />Authorized tools</span>
        <p>Agents retrieve relevant guidance and use approved system connections, inside configured guardrails and access rules.</p>
      </div>
      <div className="stage">
        <div className="scene" key={step}>
          <div className="scene-copy">
            <Icon name={now.icon} bare centered className="pod" />
            <p className="count">Step {step + 1} of {STEPS.length}</p>
            <h3>{now.name}</h3>
            <p>{now.text}</p>
          </div>
          <div className="art"><Artifact step={step} decision={decision} decide={setDecision} /></div>
        </div>
        <div className="player">
          <button type="button" className="step-btn" onClick={() => go(step - 1)} disabled={step === 0}>Back</button>
          <p className="log" aria-live="polite">{waiting ? 'Next unlocks after a decision' : decision && step === PERSON ? `${decision}. Continue with Next.` : ''}</p>
          <button type="button" className="step-btn next" onClick={() => go(step + 1)} disabled={step === STEPS.length - 1 || waiting}>Next</button>
        </div>
      </div>
    </figure>
  );
}
