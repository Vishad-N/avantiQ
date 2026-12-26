/* One drawing per subpage header, built only from words already on that page */
import Icon from '../Icon';

/* an isometric block: top face centred on (x, y), half-width a, height h */
function Iso({ x, y, a, h, tone, className, style }) {
  const b = a / 2, [top, left, right] = tone;
  return (
    <g className={className} style={style}>
      <path d={`M${x - a} ${y}L${x} ${y + b}V${y + b + h}L${x - a} ${y + h}Z`} fill={left} />
      <path d={`M${x + a} ${y}L${x} ${y + b}V${y + b + h}L${x + a} ${y + h}Z`} fill={right} />
      <path d={`M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z`} fill={top} />
    </g>
  );
}

const GOLD = ['var(--gold)', 'var(--gold-deep)', '#C99700'];
const CORE = ['var(--green-lite)', 'var(--green)', 'var(--green-deep)'];
const PALE = ['var(--white)', 'var(--face-l)', 'var(--face-r)'];
const APPS = [[108, 108, 'invoice'], [230, 76, 'chat'], [352, 108, 'chart']];
const TOOLS = [[92, 392, 'puzzle', 'Initializr'], [230, 422, 'book', 'Domain Studio'], [368, 392, 'screen', 'Admin']];
const W = 460, H = 505;
const at = (x, y) => ({ left: `${x / W * 100}%`, top: `${y / H * 100}%` });

/* an exploded view: applications above, Core in the middle, the three tools feeding it from below */
export function StackArt() {
  return (
    <div className="hero-art iso-art" role="img" aria-label="Your applications run on AvantiQ Core, with Initializr, Domain Studio and Admin connected beneath it.">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {TOOLS.map(([x, y], i) => <path key={x} className="iso-beam" d={`M${x} ${y - 6}V${i === 1 ? 352 : 288}`} />)}
        {TOOLS.map(([x, y], i) => <Iso key={x} x={x} y={y} a={50} h={20} tone={PALE} className="iso-in" style={{ '--n': 3 + i }} />)}
        <g className="iso-in" style={{ '--n': 0 }}>
          <Iso x={230} y={240} a={172} h={30} tone={CORE} />
          {[0, 1, 2].flatMap(r => [0, 1, 2].map(c => (
            <Iso key={`${r}${c}`} x={230 + (c - r) * 46} y={232 + (c + r - 2) * 23} a={34} h={6} tone={['var(--green)', 'var(--green-deep)', 'var(--green-night)']} />
          )))}
          {[0, 1, 2].flatMap(r => [0, 1, 2].map(c => (
            <path key={`l${r}${c}`} className="iso-lit" style={{ '--n': (r * 3 + c * 4) % 9 }} d={`M${230 + (c - r) * 46} ${232 + (c + r - 2) * 23 - 17}l34 17-34 17-34-17Z`} />
          )))}
        </g>
        {APPS.map(([x, y], i) => <path key={x} className="iso-beam up" d={`M${x} ${y + 34}V${i === 1 ? 180 : 226}`} />)}
        {APPS.map(([x, y], i) => <g key={x} className="iso-float" style={{ '--n': i }}><Iso x={x} y={y} a={48} h={14} tone={GOLD} /></g>)}
      </svg>
      {APPS.map(([x, y, icon], i) => <span key={icon} className="iso-icon iso-float" style={{ ...at(x, y - 24), '--n': i }}><Icon name={icon} bare centered /></span>)}
      {TOOLS.map(([x, y, icon, name]) => (
        <span key={name}>
          <span className="iso-icon small" style={at(x, y - 18)}><Icon name={icon} bare centered /></span>
          <span className="art-tag" style={at(x, y + 62)}>{name}</span>
        </span>
      ))}
      <span className="art-tag" style={at(230, 14)}>Your applications</span>
      <span className="art-tag core" style={at(230, 342)}>AvantiQ Core</span>
    </div>
  );
}

export function RingsArt() {
  return (
    <div className="hero-art rings-art" role="img" aria-label="Controls around your applications: sign-in, approved models, safety checks and human approval.">
      {['Sign-in', 'Approved models', 'Safety checks', 'Human approval'].map((t, i) => (
        <div key={t} className="ring" style={{ '--n': i }}><span className="art-tag">{t}</span></div>
      ))}
      <Icon name="shield" bare centered className="ring-core" />
    </div>
  );
}

export function TrioArt() {
  return (
    <div className="hero-art trio-art" role="img" aria-label="Reusable foundations, reviewed business knowledge and operational visibility, joined together.">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 22L20 70H80Z" /></svg>
      {[['stack', 'Reusable foundations'], ['book', 'Reviewed knowledge'], ['chart', 'Operational visibility']].map(([icon, t], i) => (
        <figure key={t} style={{ '--n': i }}><Icon name={icon} /><figcaption className="art-tag">{t}</figcaption></figure>
      ))}
    </div>
  );
}
