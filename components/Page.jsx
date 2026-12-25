import { DemoButton } from './Demo';
import Shapes from './Shapes';

export function PageHead({ eyebrow, title, lead, area, cta }) {
  return (
    <section className="sec page-hero">
      <Shapes spec="ring,82%,10%,260,line;drop,93%,58%,90,gold;cells,-3%,62%,130,line;cell,70%,16%,46,tint" />
      <div className="wrap">
        <p className="label">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {cta && <div className="actions"><DemoButton area={area}>{cta}</DemoButton></div>}
      </div>
    </section>
  );
}
export function Block({ title, lead, white, id, children }) {
  return (
    <section className={'sec' + (white ? ' white' : '')} id={id}>
      <div className="wrap">
        {title && <div className="head"><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}</div>}
        {children}
      </div>
    </section>
  );
}
export const Tiles = ({ items }) => (
  <ul className="tiles">{items.map(([name, text, benefit]) => <li key={name}><h3>{name}</h3><p>{text}</p>{benefit && <p className="benefit"><b>Why it matters.</b> {benefit}</p>}</li>)}</ul>
);
export const Know = ({ children }) => <p className="know"><b>Good to know.</b> {children}</p>;
