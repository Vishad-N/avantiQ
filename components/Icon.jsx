import { useId } from 'react';

/* 3D icons: flat glyphs extruded on an isometric tile. Carried over from the HTML page. */
const C = { goldLite:'#FFE574', gold:'#FFCB05', goldDeep:'#E5AC00', night:'#143029', deep:'#1B3F39', green:'#28574F', white:'#FFFFFF', line:'rgba(40,87,79,.22)' };
const rr = (x, y, w, h, r) => `M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const circ = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`;
/* [path] fill, [path, width] stroke; a third entry 'd' draws it as dark detail on top */
const G = {
  invoice:[[rr(22,12,56,76,8)],['M34 32h32M34 48h32M34 64h18',7,'d']],
  gear:[['M42 8h16l3 13 12-7 11 11-7 12 13 3v16l-13 3 7 12-11 11-12-7-3 13H42l-3-13-12 7-11-11 7-12-13-3V40l13-3-7-12 11-11 12 7z'],[circ(50,48,13),1,'d']],
  chat:[['M16 20q0-8 8-8h52q8 0 8 8v36q0 8-8 8H48L26 84V64h-2q-8 0-8-8z'],[circ(33,38,5.5)+circ(50,38,5.5)+circ(67,38,5.5),1,'d']],
  bolt:[['M56 6L20 56h24l-6 38 42-54H54z']],
  book:[['M10 18q22-10 40 4 18-14 40-4v62q-22-8-40 6-18-14-40-6z'],['M50 24v56M22 36l17 3M22 52l17 3M61 39l17-3M61 55l17-3',5,'d']],
  shield:[['M50 6l36 13v27c0 24-16 39-36 48-20-9-36-24-36-48V19z'],['M32 48l13 13 24-26',10,'d']],
  chart:[[rr(12,52,20,36,5)],[rr(40,32,20,56,5)],[rr(68,12,20,76,5)]],
  key:[[circ(32,34,22)],['M47 49l37 37M70 72l12-12M58 60l10-10',13],[circ(28,30,8),1,'d']],
  person:[[circ(40,28,18)],['M10 86q0-34 30-34t30 34z'],['M60 46l10 10 20-22',11]],
  flag:[['M24 90V10',10],['M30 14h54l-14 19 14 19H30z']],
  server:[[rr(14,10,72,22,7)],[rr(14,39,72,22,7)],[rr(14,68,72,22,7)],[circ(28,21,4)+circ(28,50,4)+circ(28,79,4),1,'d']],
  code:[['M34 24L10 50l24 26M66 24l24 26-24 26M58 14L42 86',11]],
  lens:[[circ(42,42,24),14],['M61 61l26 26',17]],
  puzzle:[['M14 28h24c-8-24 32-24 24 0h24v22c-20-8-20 30 0 22v18H14z']],
  screen:[[rr(8,14,84,58,10)],['M38 88h24M50 74v14',10],['M41 30l24 13-24 13z',1,'d']],
  stack:[[rr(10,10,80,22,8)],[rr(18,39,64,22,8)],[rr(26,68,48,22,8)]],
};

/* measured optical corrections for centered glyphs, in viewBox units */
const NUDGE = { lens:[3,6], chat:[0,-3.5], puzzle:[0,3.4], flag:[.5,-2.3], person:[2,0] };

/* centered: frames the extruded glyph itself, for bare icons that sit inside their own box */
export default function Icon({ name, dark = false, bare = false, centered = false, className = 'ico' }) {
  const id = 'ic' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const iso = dy => `matrix(.66 .33 -.66 .33 80 ${dy})`;
  const up = z => `matrix(.96 .13 0 .96 ${32 + z*.8} ${8 - z*.6})`;
  const main = G[name].filter(g => g[2] !== 'd'), detail = G[name].filter(g => g[2] === 'd');
  /* gradient paint does not work on straight stroked paths (zero bbox), so strokes use solid gold */
  const draw = (set, m, col, key) => set.map(([d, w], i) => w > 1
    ? <path key={key+i} d={d} transform={m} fill="none" stroke={col.startsWith('url') ? C.gold : col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    : <path key={key+i} d={d} transform={m} fill={col} />);
  const tile = rr(0,0,100,100,28);
  const depth = [14,12.5,11,9.5,8,6.5,5,3.5,2,.5];
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox={centered ? `${7.6 + (NUDGE[name]?.[0] ?? 0)} ${-21.6 + (NUDGE[name]?.[1] ?? 0)} 156 156` : '4 0 156 156'} width="100%" height="100%" focusable="false">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C.goldLite}/><stop offset=".55" stopColor={C.gold}/><stop offset="1" stopColor={C.goldDeep}/></linearGradient>
          <radialGradient id={id+'s'}><stop offset="0" stopColor={C.night} stopOpacity=".3"/><stop offset="1" stopColor={C.night} stopOpacity="0"/></radialGradient>
        </defs>
        {!bare && <>
          <ellipse cx="80" cy="134" rx="70" ry="20" fill={`url(#${id}s)`}/>
          {[12,10,8,6,4,2].map(z => <path key={z} d={tile} transform={iso(76+z)} fill={dark ? C.night : '#C9DAD4'}/>)}
          <path d={tile} transform={iso(76)} fill={dark ? C.green : C.white} stroke={dark ? 'rgba(255,255,255,.22)' : C.line} strokeWidth="1.5"/>
        </>}
        <ellipse cx="80" cy="108" rx="46" ry="15" fill={`url(#${id}s)`}/>
        {depth.map(z => <g key={z}>{draw(main, up(z), z > 7 ? '#A87B00' : '#C99700', 'e')}</g>)}
        {draw(main, up(0), `url(#${id})`, 'f')}
        {draw(detail, up(0), C.deep, 'd')}
      </svg>
    </span>
  );
}
