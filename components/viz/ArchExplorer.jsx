'use client';
import { useState } from 'react';
import Icon from '../Icon';

/* The architecture as a map you can point at. Every description stays in the page; one shows at a time.
   parts: [name, text, benefit] in the page's own order */
const ICONS = ['bolt', 'puzzle', 'book', 'key', 'gear', 'shield', 'server', 'chart', 'screen', 'flag'];
const LAYERS = [
  ['Build and run', [0, 1, 2, 3]],
  ['Control and operate', [4, 5, 6, 7]],
  ['Own and ship', [8, 9]],
];

export default function ArchExplorer({ parts }) {
  const [at, setAt] = useState(0);
  return (
    <div className="arch rv">
      <div className="arch-map">
        <div className="arch-apps" aria-hidden="true"><span>Your application</span><span>Your application</span><span>Your application</span></div>
        <div className="arch-core">
          <p>AvantiQ Core</p>
          {LAYERS.map(([layer, ids]) => (
            <div key={layer} className="arch-layer" role="group" aria-label={layer}>
              <span>{layer}</span>
              <div>
                {ids.map(i => (
                  <button type="button" key={i} aria-pressed={at === i} onClick={() => setAt(i)} onPointerEnter={e => e.pointerType === 'mouse' && setAt(i)}>
                    <Icon name={ICONS[i]} bare centered className="arch-ico" />{parts[i][0]}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ul className="arch-side" aria-label="Alongside Core"><li>Initializr</li><li>Domain Studio</li><li>Admin</li></ul>
      </div>
      <div className="arch-detail" aria-live="polite">
        {parts.map(([name, text, benefit], i) => (
          <article key={name} hidden={at !== i}>
            <Icon name={ICONS[i]} className="arch-big" />
            <div><h3>{name}</h3><p>{text}</p></div>
            <p className="arch-why"><b>Why it matters</b>{benefit}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
