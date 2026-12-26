'use client';
import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/lib/motion';

const APPS = ['Application A', 'Application B', 'Application C'];
const BRICKS = [
  { id: 'orch', name: 'Agent coordination', plumbing: 'Agent wiring', text: 'Specialist agents work together through explicit workflows, rather than relying on one general-purpose assistant. A shared execution engine coordinates execution, context, tools and controls.' },
  { id: 'tools', name: 'Tools and connectors', plumbing: 'Integrations', text: 'Teams reuse authorized integrations across applications and add application-specific tools where needed. A connector listed in the catalog still has to be configured and qualified.' },
  { id: 'models', name: 'Model choice', plumbing: 'Model setup', text: 'Choose approved models for different tasks, with configured routing and fallback options, so you are not locked to one provider.' },
  { id: 'memory', name: 'Context and memory', plumbing: 'Context handling', text: 'Applications can retain relevant conversation or task context using configured memory services. It is not unlimited or automatic learning.' },
  { id: 'guard', name: 'Guardrails and access', plumbing: 'Security checks', text: 'Configured checks and role-based access apply around agent, model and tool activity.' },
  { id: 'observe', name: 'Traces and cost', plumbing: 'Monitoring', text: 'Inspect registered workflow status, traces, health, tokens and available cost data centrally.' },
];

export default function Foundation() {
  const [shared, setShared] = useState(false);
  const [pick, setPick] = useState('orch');
  const touched = useRef(false);
  const box = useRef(null);
  const motion = useMotion();

  /* show the problem first, then let the platform solve it once it is on screen */
  useEffect(() => {
    // phones start on the compact 'with' view, so the page height never shifts under a scroll
    if (matchMedia('(max-width:640px)').matches) return setShared(true);
    let timer;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || touched.current) return;
      timer = setTimeout(() => { if (!touched.current) setShared(true); }, motion ? 1400 : 0);
      io.disconnect();
    }, { threshold: .6 });
    io.observe(box.current);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, [motion]);

  const choose = v => { touched.current = true; setShared(v); };
  const brick = BRICKS.find(b => b.id === pick);

  return (
    <div className={'merge' + (shared ? ' shared' : '')} ref={box}>
      <div className="merge-top">
        <div className="switch" role="group" aria-label="Compare">
          <button type="button" aria-pressed={!shared} onClick={() => choose(false)}>Without a shared foundation</button>
          <button type="button" aria-pressed={shared} onClick={() => choose(true)}>With AvantiQ</button>
        </div>
        <p className="tally" role="status">
          {shared ? 'Built once, shared by every application. Each one keeps its own code, data and release cycle.' : 'Three applications, the same platform work built three times.'}
        </p>
      </div>
      <div className="towers">
        {APPS.map((app, a) => (
          <div className="tower" key={app} style={{ '--col': a }}>
            <div className="own"><b>{app}</b><span>Interface · Rules · Data · Releases</span></div>
            <ul className="plumb" aria-label={`${app}: platform work`} aria-hidden={shared}>
              {BRICKS.map((b, i) => <li key={b.id} style={{ '--row': i }}>{b.plumbing}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="slab on-dark" inert={!shared}>
        <p>The AvantiQ foundation <small>Select a block</small></p>
        <div className="bricks">
          {BRICKS.map((b, i) => (
            <button type="button" key={b.id} style={{ '--i': i }} aria-pressed={pick === b.id} onClick={() => setPick(b.id)}>{b.name}</button>
          ))}
        </div>
        <p className="brick-text" key={brick.id}>{brick.text}</p>
      </div>
    </div>
  );
}
