'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useMotion } from '@/lib/motion';

const NODES = [
  { id: 'request', step: 0, icon: 'chat', name: 'Business request', text: 'A task arrives with the relevant business context.' },
  { id: 'coord', step: 1, icon: 'bolt', name: 'Coordinator', text: 'Directs the configured workflow and specialist responsibilities.' },
  { id: 'evidence', step: 2, icon: 'lens', name: 'Evidence agent', text: 'Gathers the supporting evidence.', agent: true },
  { id: 'records', step: 2, icon: 'server', name: 'Records agent', text: 'Analyzes the relevant records.', agent: true },
  { id: 'recommend', step: 3, icon: 'puzzle', name: 'Recommendation agent', text: 'Combines both findings into a recommendation.', agent: true },
  { id: 'rules', step: 4, icon: 'shield', name: 'Business rules and validation', text: 'Checks required evidence, calculations and application rules.' },
  { id: 'human', step: 5, icon: 'person', name: 'Human decision', text: 'An authorized person reviews decisions that require approval.' },
  { id: 'result', step: 6, icon: 'flag', name: 'Traceable result', text: 'Returns an evidence-backed outcome and records the workflow status.' },
];
const EDGES = [
  ['request', 'coord', 1], ['coord', 'evidence', 2], ['coord', 'records', 2], ['evidence', 'recommend', 3], ['records', 'recommend', 3],
  ['recommend', 'rules', 4], ['rules', 'human', 5], ['human', 'result', 6], ['rules', 'result', 6, 'skip'],
  ['support', 'evidence', 2, 'support'], ['support', 'records', 2, 'support'], ['support', 'recommend', 3, 'support'],
];
const STEPS = ['Request received', 'Coordinator plans the work', 'Two specialists work in parallel', 'Findings merge into a recommendation', 'Rules and validation', 'Human decision', 'Result recorded'];
const STRIP = ['Status', 'Usage', 'Cost', 'Health', 'Trace'];

/* what the spotlight shows for each step: a heading, its text and a small illustrative artifact */
const SCENES = [
  { icon: 'chat', title: NODES[0].name, text: NODES[0].text },
  { icon: 'bolt', title: NODES[1].name, text: NODES[1].text },
  { icon: 'lens', title: 'Two specialists, side by side', text: 'Tasks that can run independently run at the same time.' },
  { icon: 'puzzle', title: NODES[4].name, text: NODES[4].text },
  { icon: 'shield', title: NODES[5].name, text: NODES[5].text },
  { icon: 'person', title: NODES[6].name, text: NODES[6].text },
  { icon: 'flag', title: NODES[7].name, text: NODES[7].text },
];

/* Business scenarios a visitor can choose. Illustrative: names and figures are hypothetical.
   `yes` applies when the case needs approval, `no` when it does not. */
const SCENARIOS = {
  invoice: {
    label: 'Invoice processing',
    task: 'Process invoice INV-0001', context: 'Sample supplier, purchase order PO-0001',
    agents: [['Document agent', 'Extracting the invoice fields'], ['Matching agent', 'Checking the order and receipt records'], ['Exception agent', 'Combines both into a recommendation']],
    yes: { findings: ['Billed: 100 units', 'Received: 90 units'], recommendation: 'Hold 10 units for review', outcome: 'Approved for 90 units. No posting or payment.' },
    no: { findings: ['Billed: 100 units', 'Received: 100 units'], recommendation: 'Quantities match', outcome: 'Match recorded with its evidence. No posting or payment.' },
    checks: ['Vendor and purchase order', 'Quantity and total', 'Duplicate invoice'],
  },
  disruption: {
    label: 'Manufacturing disruption',
    task: 'Investigate a stopped line', context: 'A component for Line 2 is late',
    agents: [['Operations agent', 'Gathering orders and line status'], ['Supply agent', 'Checking stock and site constraints'], ['Response agent', 'Compares the response options']],
    yes: { findings: ['Line 2 is waiting', 'Site B holds stock'], recommendation: 'Propose a transfer from Site B', outcome: 'Transfer option chosen by the plant team and recorded.' },
    no: { findings: ['Line 2 is on schedule', 'Delivery due before need'], recommendation: 'No action needed', outcome: 'Finding recorded. No action proposed.' },
    checks: ['Required evidence', 'Plant and site boundaries', 'Stock and date rules'],
  },
};

function Artifact({ step, needs, approved, approve, scene }) {
  const [a, b, c] = scene.agents, result = needs ? scene.yes : scene.no;
  if (step === 0) return <Items className="ticket" list={[['Task', scene.task], ['Business context', scene.context]]} />;
  if (step === 1) return <Items className="ticket" list={[[a[0], 'Starts now'], [b[0], 'Starts now'], [c[0], 'Waits for both']]} />;
  if (step === 2) return <Items className="lanes" list={[a, b]} />;
  if (step === 3) return <div className="merge-art"><Items className="findings" list={result.findings.map(f => [f])} /><i aria-hidden="true" /><p>{result.recommendation}</p></div>;
  if (step === 4) return <Items className="checks" list={scene.checks.map(x => [x])} />;
  if (step === 5) return approved
    ? <p className="stamp">Approved by an authorized person</p>
    : <div className="decide"><p>This case waits here until a person decides.</p><button type="button" className="approve" onClick={approve}>Approve</button></div>;
  return <Items className="trace" list={[['Request', scene.task], ['Findings', result.findings.join('; ')], ['Recommendation', result.recommendation], ['Checks', needs ? 'Sent to a person for approval' : 'Passed'], [needs ? 'Human approval' : 'No approval needed'], ['Outcome', result.outcome]]} />;
}
const Items = ({ className, list }) => (
  <ul className={className}>{list.map(([a, b], i) => <li key={a} style={{ '--n': i }}><b>{a}</b>{b && <span>{b}</span>}</li>)}</ul>
);

export default function Orchestration() {
  const [step, setStep] = useState(0);
  const [needs, setNeeds] = useState(true);
  const [pick, setPick] = useState('invoice');
  const scene = SCENARIOS[pick];
  const agentName = { evidence: scene.agents[0][0], records: scene.agents[1][0], recommend: scene.agents[2][0] };
  const [approved, setApproved] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const [paths, setPaths] = useState([]);
  const map = useRef(null);
  const motion = useMotion();
  const run = playing && motion;
  const waiting = needs && step === 5 && !approved;

  const go = useCallback(next => { setStep(next); if (next < 5) setApproved(false); }, []);

  useEffect(() => {
    if (!run || !seen) return;
    const t = setTimeout(() => {
      if (waiting) return setApproved(true);
      let next = (step + 1) % STEPS.length;
      if (next === 5 && !needs) next = 6;
      go(next);
    }, waiting ? 4200 : step === 6 ? 4200 : 3000);
    return () => clearTimeout(t);
  }, [run, seen, step, waiting, needs, go]);

  /* connectors are measured from the laid-out nodes, so they follow every screen size */
  useEffect(() => {
    const root = map.current;
    const draw = () => {
      const box = id => {
        const li = root.querySelector(`[data-node="${id}"]`);
        const el = (matchMedia('(min-width: 1101px)').matches && li.querySelector('.orb')) || li;
        let x = 0, y = 0;
        for (let n = el; n && n !== root; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
        return { x, y, w: el.offsetWidth, h: el.offsetHeight };
      };
      const wide = matchMedia('(min-width: 1101px)').matches;
      setPaths(EDGES.map(([from, to, at, kind]) => {
        const a = box(from), b = box(to);
        let d;
        if (kind === 'support') {
          if (!wide) return null;
          const x = b.x + b.w / 2;
          d = to === 'evidence' ? `M${b.x - 34} ${a.y}V${b.y + b.h / 2}H${b.x}` : to === 'records' ? `M${b.x - 16} ${a.y}V${b.y + b.h / 2}H${b.x}` : `M${x} ${a.y}V${b.y + b.h + 62}`;
        } else if (wide) {
          const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2;
          if (kind === 'skip') d = `M${a.x + a.w / 2} ${a.y}C${a.x + a.w} ${a.y - 90} ${b.x} ${b.y - 90} ${b.x + b.w / 2} ${b.y}`;
          else d = `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
        } else {
          const x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y;
          if (kind === 'skip') d = `M${a.x + a.w} ${a.y + a.h / 2}C${a.x + a.w + 34} ${a.y + a.h} ${b.x + b.w + 34} ${b.y} ${b.x + b.w} ${b.y + b.h / 2}`;
          else d = `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;
        }
        return { d, at, kind, key: from + to };
      }).filter(Boolean));
    };
    const ro = new ResizeObserver(draw);
    ro.observe(root);
    document.fonts.ready.then(draw);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: .15 });
    io.observe(root);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  const edgeClass = p => {
    if (p.kind === 'skip') return 'edge bypass' + (needs ? ' gone' : step >= 6 ? ' done' : '');
    if (!needs && (p.key === 'ruleshuman' || p.key === 'humanresult')) return 'edge gone';
    return 'edge' + (p.kind === 'support' ? ' support' : '') + (step > p.at ? ' done' : step === p.at ? ' live' : '');
  };

  return (
    <figure className="orch rv" aria-label="Illustrative workflow: a business request goes to a coordinator, which directs specialist agents that use reviewed knowledge and authorized tools. Their findings merge, pass business rules and validation, go to a person when approval is required, and return a traceable result.">
      <div className="orch-top">
        <span className="tag gold">Illustrative workflow</span>
        <div className="scenarios" role="group" aria-label="Choose a business scenario">
          {Object.entries(SCENARIOS).map(([id, s]) => <button type="button" key={id} aria-pressed={pick === id} onClick={() => { setPick(id); go(0); }}>{s.label}</button>)}
        </div>
        <label className="check"><input type="checkbox" checked={needs} onChange={e => { setNeeds(e.target.checked); go(0); }} /> This case needs approval</label>
      </div>
      <div className={'map' + (motion ? '' : ' still')} ref={map}>
        <svg className="edges" aria-hidden="true">{paths.map(p => <path key={p.key} d={p.d} className={edgeClass(p)} pathLength="100" />)}</svg>
        {motion && seen && (
          <svg className="edges packets" aria-hidden="true">
            {paths.filter(p => p.kind !== 'support' && edgeClass(p).includes('live')).map(p => (
              <rect key={p.key} x="-7" y="-7" width="14" height="14" rx="4"><animateMotion dur="1.2s" repeatCount="indefinite" path={p.d} /></rect>
            ))}
          </svg>
        )}
        <ol className="nodes">
          {NODES.map(n => (
            <li key={n.id} data-node={n.id} className={`n-${n.id}` + (n.agent ? ' agent' : '') + (step === n.step ? ' on' : step > n.step ? ' past' : '') + (n.id === 'human' && !needs ? ' off' : '')}>
              <button type="button" onClick={() => { setPlaying(false); go(n.id === 'human' && !needs ? 4 : n.step); }} aria-current={step === n.step ? 'step' : undefined}>
                <span className="orb"><Icon name={n.icon} bare centered className="pod" /></span>
                <b>{agentName[n.id] ?? n.name}</b>
                {n.id === 'human' && !needs && <small>Not required</small>}
              </button>
            </li>
          ))}
        </ol>
        <div className="support" data-node="support">
          <span className="chip"><Icon name="book" bare centered className="pod" />Reviewed knowledge</span>
          <span className="chip"><Icon name="key" bare centered className="pod" />Authorized tools</span>
          <p>Agents retrieve relevant guidance and use approved system connections, inside configured guardrails and access rules.</p>
        </div>
      </div>
      <div className="stage">
        <div className="scene" key={pick + step}>
          <div className="scene-copy">
            <Icon name={SCENES[step].icon} bare centered className="pod" />
            <p className="count">Step {step + 1} of {STEPS.length}</p>
            <h3>{SCENES[step].title}</h3>
            <p>{SCENES[step].text}</p>
          </div>
          <div className="art"><Artifact step={step} needs={needs} approved={approved} approve={() => setApproved(true)} scene={scene} /></div>
        </div>
        <div className="player">
          <button type="button" className="play" onClick={() => setPlaying(!run)} disabled={!motion} aria-label={run ? 'Pause workflow' : 'Play workflow'}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d={run ? 'M4 3h3v12H4zM11 3h3v12h-3z' : 'M5 3l10 6-10 6z'} /></svg>
          </button>
          <p className="log" aria-live={run ? 'off' : 'polite'}><b>{STEPS[step]}</b>{waiting ? ': waiting for an authorized person' : step === 5 && approved ? ': approved' : ''}</p>
          <ul className="opstrip" aria-label="Recorded for registered applications">
            {STRIP.map((t, i) => <li key={t} className={step >= Math.min(6, i + 2) ? 'on' : ''}>{t}</li>)}
          </ul>
        </div>
      </div>
    </figure>
  );
}
