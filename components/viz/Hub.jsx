'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import { useMotion } from '@/lib/motion';

/* Intake on the left, business data on the right, every system wired into Core.
   The curves are measured from the DOM, so they meet their ends at any width. */
export default function Hub({ intake, data }) {
  const box = useRef(null);
  const motion = useMotion();
  const [wires, setWires] = useState([]);

  useEffect(() => {
    const root = box.current;
    const build = () => {
      if (!matchMedia('(min-width: 981px)').matches) return setWires([]);
      /* offsets, not client rects: they ignore the reveal transform */
      const place = el => { let x = 0, y = 0; for (let n = el; n && n !== root; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
      const core = place(root.querySelector('.hub-core>span'));
      setWires(['in', 'out'].flatMap(side => [...root.querySelectorAll(`.hub-side.${side} li`)].map((li, i) => {
        const b = place(li), left = side === 'in';
        const x1 = left ? b.x + b.w : b.x, y1 = b.y + b.h / 2;
        const x2 = left ? core.x : core.x + core.w, y2 = core.y + core.h / 2 + (i - 1) * 30;
        const mid = (x1 + x2) / 2;
        /* drawn from the system toward Core on the left, from Core outward on the right */
        return { id: side + i, end: [x1, y1], port: [x2, y2], d: left ? `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}` : `M${x2} ${y2}C${mid} ${y2} ${mid} ${y1} ${x1} ${y1}` };
      })));
    };
    build();
    const ro = new ResizeObserver(build); ro.observe(root);
    document.fonts.ready.then(build);
    return () => ro.disconnect();
  }, []);

  const Side = ({ part, icon, list, side }) => (
    <div className={'hub-side ' + side}>
      <Icon name={icon} /><h3>{part[0]}</h3><p>{part[1]}</p>
      <ul>{list.map(l => <li key={l}>{l}</li>)}</ul>
    </div>
  );
  return (
    <div className="hub" ref={box}>
      <svg className="hub-wires" aria-hidden="true">
        {wires.map((w, i) => (
          <g key={w.id}>
            <path className="hw-line" d={w.d} />
            <circle cx={w.end[0]} cy={w.end[1]} r="5" />
            <circle className="hw-port" cx={w.port[0]} cy={w.port[1]} r="6" />
            {motion && <circle className="hw-dot" r="4.5"><animateMotion dur="2.6s" begin={`${i * .43}s`} repeatCount="indefinite" path={w.d} /></circle>}
          </g>
        ))}
      </svg>
      <Side side="in" part={intake} icon="chat" list={['Mailbox', 'SharePoint', 'Extraction services']} />
      <div className="hub-core" aria-hidden="true"><span><Icon name="bolt" bare centered className="v-ico" />AvantiQ Core</span></div>
      <Side side="out" part={data} icon="server" list={['Database', 'REST API', 'Business services']} />
    </div>
  );
}
