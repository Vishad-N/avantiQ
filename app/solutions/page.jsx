import { DemoButton } from '@/components/Demo';
import InvoiceReview from '@/components/InvoiceReview';
import Icon from '@/components/Icon';
import { Block, Know, PageHead } from '@/components/Page';
import { TrioArt } from '@/components/viz/Heroes';
import { CAPTION, SOLUTIONS } from '@/lib/solutions';

export const metadata = { title: 'Enterprise AI Agent Solutions', description: 'Example AvantiQ applications for accounts payable, financial research, manufacturing disruption, risk detection, customer support and your own processes.' };

/* Accounts Payable, the first detailed solution (blueprint B2 s4) */
const AP_STEPS = [
  ['Intake', 'Configured channels'], ['Extraction', 'Document data and evidence'], ['Vendor resolution', 'Match to the vendor record'],
  ['Checks', 'PO and receipt checks, or non-PO accounting suggestions'], ['Exception review', 'Originals beside extracted evidence'], ['Human decision', 'Retained with its output'],
];
const AP_ROLES = [['Agents', 'interpret documents and suggest accounting'], ['Code', 'runs the PO and receipt checks'], ['People', 'review exceptions and decide']];

function ApFlow() {
  return (
    <div className="ap-flow">
      <h3>Follow Every Invoice, with People in Control of the Decisions</h3>
      <ol>{AP_STEPS.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ol>
      <ul>{AP_ROLES.map(([who, what]) => <li key={who}><b>{who}</b> {what}</li>)}</ul>
    </div>
  );
}

export default function Solutions() {
  return (
    <>
      <PageHead eyebrow="Solutions" title="Business Applications on a Reusable Foundation." lead="Each application is built around one business process, with its own workflow, interface, systems and decision rules. Explore the examples, then tell us the process that matters most to you." cta="Discuss Your Use Case" art={<TrioArt />} />
      <nav className="sol-jump wrap" aria-label="Solutions on this page">
        <ul>{SOLUTIONS.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.name}</a></li>)}</ul>
        <p className="foot-note">{CAPTION}</p>
      </nav>
      {SOLUTIONS.map((s, i) => (
        <Block key={s.id} id={s.id} white={i % 2 === 0}>
          <article className="sol">
            <div className="sol-head">
              <Icon name={s.icon} />
              <div>
                <span className={'tag' + (s.gold ? ' gold' : ' green')}>{s.tag}</span>
                <h2>{s.name}</h2>
                <p className="lead">{s.value}</p>
              </div>
            </div>
            <dl className="sol-facts">
              <div><dt>The business problem</dt><dd>{s.problem}</dd></div>
              <div><dt>How AvantiQ addresses it</dt><dd>{s.how}</dd></div>
              {s.buyer && <div><dt>Who it is for</dt><dd>{s.buyer}</dd></div>}
              <div><dt>Where people decide</dt><dd>{s.people}</dd></div>
            </dl>
            {s.id === 'accounts-payable' && <><ApFlow /><InvoiceReview /></>}
            {s.flow && (
              <div className="sol-flow">
                <p><span className="tag gold">Illustrative scenario</span></p>
                <ol>{s.flow.map(([who, what]) => <li key={what} className={who === 'Person' ? 'human' : ''}><small>{who}</small>{what}</li>)}</ol>
              </div>
            )}
            {s.know && <Know>{s.know}</Know>}
            <div className="actions"><DemoButton /></div>
          </article>
        </Block>
      ))}
      <Block>
        <p className="foot-note">Potential benefits are not measured results. Any measured improvement belongs to the validated implementation that produced it and does not imply the same result elsewhere.</p>
      </Block>
    </>
  );
}
