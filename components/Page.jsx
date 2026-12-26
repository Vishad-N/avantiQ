import { DemoButton } from './Demo';
import Shapes from './Shapes';

export function PageHead({ eyebrow, title, lead, area, cta, art }) {
  return (
    <section className="sec page-hero phero">
      <Shapes spec="ring,82%,10%,260,line;drop,93%,58%,90,gold;cells,-3%,62%,130,line;cell,70%,16%,46,tint" />
      <div className="wrap">
        <div>
          <p className="label">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {cta && <div className="actions"><DemoButton area={area}>{cta}</DemoButton></div>}
        </div>
        {art}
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
export const Know = ({ children }) => <p className="know"><b>Good to know.</b> {children}</p>;
