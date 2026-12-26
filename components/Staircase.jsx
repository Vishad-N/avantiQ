'use client';
import { useEffect, useRef } from 'react';
import Icon from './Icon';
import { useMotion } from '@/lib/motion';

const STEPS = [
  { icon: 'screen', name: 'Generate', text: 'A reviewable starter project in a General, Finance or Manufacturing domain.' },
  { icon: 'code', name: 'Extend', text: 'Your developers build the agents, tools, workflows and screens.' },
  { icon: 'shield', name: 'Test', text: 'Deterministic tests, policy checks, integration tests and failure scenarios.' },
  { icon: 'server', name: 'Deploy', text: 'Through your own pipeline, with each application released independently.' },
  { icon: 'flag', name: 'Operate', text: 'Register, inspect runs and traces, and hand off to your operations team.' },
];
/* the first step is tall enough to hold its number */
const HEIGHTS = [44, 78, 114, 150, 188];

/* a gold cell climbs the five steps */
export default function Staircase() {
  const box = useRef(null);
  const motion = useMotion();

  useEffect(() => {
    const root = box.current;
    const steps = [...root.querySelectorAll('.rung')];
    const base = root.querySelector('.r-base'), done = root.querySelector('.r-done'), cube = root.querySelector('.r-cell');
    let stops = [], at = motion ? 0 : steps.length - 1, raf = 0, timer = 0, held = false, seen = false, len = 0;
    const place = el => { let x = 0, y = 0; for (let n = el; n && n !== root; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
    const set = (l, spin) => {
      const p = base.getPointAtLength(l);
      done.style.strokeDashoffset = len - l;
      cube.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${spin})`);
    };
    const light = i => steps.forEach((s, k) => { s.classList.toggle('lit', k <= i); s.classList.toggle('now', k === i); });
    const build = () => {
      const horizontal = matchMedia('(min-width: 981px)').matches;
      const pts = steps.map(s => {
        const b = place(s.querySelector('.stand'));
        return horizontal ? { x: b.x + b.w/2, y: b.y - 24 } : { x: 12, y: b.y + b.h/2 };
      });
      let d = `M${pts[0].x} ${pts[0].y}`;
      stops = [0];
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i-1], b = pts[i];
        d += horizontal ? ` Q${(a.x + b.x)/2} ${Math.min(a.y, b.y) - 36} ${b.x} ${b.y}` : ` L${b.x} ${b.y}`;
        base.setAttribute('d', d); stops.push(base.getTotalLength());
      }
      done.setAttribute('d', d);
      len = base.getTotalLength();
      done.style.strokeDasharray = len;
      set(stops[at], 0);
    };
    const go = (i, then) => {
      cancelAnimationFrame(raf);
      if (!motion) { at = i; set(stops[i], 0); light(i); return; }
      const from = stops[at], to = stops[i], t0 = performance.now(), dur = 620 * Math.max(1, Math.abs(i - at) * .6);
      at = i; light(i - 1);
      const tick = t => {
        const k = Math.min(1, Math.max(0, (t - t0) / dur)), e = k < .5 ? 2*k*k : 1 - (-2*k + 2)**2 / 2;
        set(from + (to - from)*e, e*90);
        if (k < 1) raf = requestAnimationFrame(tick); else { light(i); then?.(); }
      };
      raf = requestAnimationFrame(tick);
    };
    const climb = () => {
      clearTimeout(timer);
      if (held || !motion || !seen) return;
      const top = at === steps.length - 1;
      timer = setTimeout(() => { if (top) { at = 0; set(stops[0], 0); light(0); climb(); } else go(at + 1, climb); }, top ? 3200 : 520);
    };
    const off = [];
    const on = (el, ev, fn) => { el.addEventListener(ev, fn); off.push(() => el.removeEventListener(ev, fn)); };
    steps.forEach((s, i) => {
      const pick = () => { held = true; clearTimeout(timer); go(i); };
      for (const ev of ['pointerenter', 'focus', 'click']) on(s, ev, pick);
    });
    for (const ev of ['pointerleave', 'focusout']) on(root, ev, () => { held = false; climb(); });
    build(); light(at);
    const ro = new ResizeObserver(build); ro.observe(root);
    document.fonts.ready.then(build);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) climb(); else clearTimeout(timer); }, { threshold: .25 });
    io.observe(root);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); off.forEach(f => f()); };
  }, [motion]);

  return (
    <div className="climb" ref={box}>
      <svg className="route" aria-hidden="true"><path className="r-base" /><path className="r-done" /><g className="r-cell"><rect x="-11" y="-11" width="22" height="22" rx="7" /></g></svg>
      <ol className="rungs">
        {STEPS.map((s, i) => (
          <li key={s.name} className={'rung rv' + (i === STEPS.length - 1 ? ' final' : '')} style={{ '--i': i, '--h': `${HEIGHTS[i]}px` }} tabIndex={0}>
            <div className="stand"><Icon name={s.icon} bare /><div className="block" aria-hidden="true"><i className="top" /><i className="lft" /><i className="rgt" /><b>{i + 1}</b></div></div>
            <span className="say"><strong>{s.name}</strong>{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
