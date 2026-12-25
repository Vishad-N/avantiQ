/* faint brand shapes behind a section; spec is "kind,x,y,size,tone;..." */
const TONE = { gold:'rgba(255,203,5,.85)', tint:'rgba(40,87,79,.09)', line:'rgba(40,87,79,.15)', glass:'rgba(255,255,255,.09)' };
const SHAPE = {
  cell: c => <rect x="4" y="4" width="92" height="92" rx="28" fill={c}/>,
  drop: c => <path d="M6 6H62C83 6 94 25 94 48C94 74 75 94 49 94C24 94 6 76 6 50Z" fill={c}/>,
  ring: c => <><rect x="5" y="5" width="90" height="90" rx="30" fill="none" stroke={c} strokeWidth="1.6"/><rect x="24" y="24" width="52" height="52" rx="18" fill="none" stroke={c} strokeWidth="1.6"/></>,
  cells: c => [0,1,2,3].flatMap(y => [0,1,2,3].filter(x => (x*3+y*5)%4).map(x => <rect key={`${x}${y}`} x={x*26} y={y*26} width="20" height="20" rx="6" fill={c}/>)),
};

export default function Shapes({ spec }) {
  return (
    <div className="bg" aria-hidden="true">
      {spec.split(';').map((s, i) => {
        const [kind, x, y, size, tone] = s.split(',');
        return (
          <span key={i} className={i > 1 ? 'sh opt' : 'sh'} data-k={.04 + (i % 3) * .035}
            style={{ left: x, top: y, width: +size, height: +size, '--d': `${-i*2.7}s` }}>
            <svg viewBox="0 0 100 100">{SHAPE[kind](TONE[tone])}</svg>
          </span>
        );
      })}
    </div>
  );
}
