'use client';
import { useRef, useState } from 'react';
import Icon from './Icon';
import Logo from './Logo';
import QCells from './QCells';
import { useMotion } from '@/lib/motion';

const APPS = [
  { icon: 'invoice', tag: 'Finance', name: 'Accounts Payable' },
  { icon: 'chart', tag: 'Finance', name: 'Financial Intelligence' },
  { icon: 'gear', tag: 'Manufacturing', name: 'Disruption Intelligence', gold: true },
];
const MODS = [
  ['Core', 'coordinates agents, tools and controls'],
  ['Initializr', 'starts each new application'],
  ['Domain Studio', 'holds your reviewed knowledge'],
  ['Admin', 'one view of registered applications'],
];

export default function HeroStage() {
  const inner = useRef(null);
  const [on, setOn] = useState(null);
  const motion = useMotion();
  const tilt = e => {
    if (!motion || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    inner.current.style.transform = `rotateX(${(.5 - (e.clientY - r.top) / r.height) * 5}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 6}deg)`;
  };
  return (
    <div className="stage" onPointerMove={tilt} onPointerLeave={() => { inner.current.style.transform = ''; }}>
      <div className="stage-in" ref={inner}>
        <ul className="apps" aria-label="Example applications">
          {APPS.map(a => (
            <li className="app" key={a.name}>
              <Icon name={a.icon} />
              <span className={'tag' + (a.gold ? ' gold' : '')}>{a.tag}</span>
              <b>{a.name}</b>
              <span className="agents" aria-hidden="true"><i /><i /><i /><small>its own agents</small></span>
            </li>
          ))}
        </ul>
        <svg className="pipes" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V30M150 0V30M250 0V30" vectorEffect="non-scaling-stroke" /></svg>
        <div className="found on-dark" role="group" aria-label="The applications sit on the shared AvantiQ foundation: Core, Initializr, Domain Studio and Admin.">
          <div className="qbox" aria-hidden="true"><QCells /></div>
          <div className="mods">
            <Logo />
            {MODS.map(([name, what]) => (
              <button type="button" className="mod" key={name} aria-pressed={on === name} onClick={() => setOn(on === name ? null : name)}>{name}<small>{what}</small></button>
            ))}
          </div>
        </div>
        <p className="cap">Each application owns its interface, business rules, data and releases</p>
      </div>
    </div>
  );
}
