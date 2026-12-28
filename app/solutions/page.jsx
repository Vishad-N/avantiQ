import { DemoButton } from '@/components/Demo';
import InvoiceReview from '@/components/InvoiceReview';
import Icon from '@/components/Icon';
import { Block, Know, PageHead } from '@/components/Page';
import { TrioArt } from '@/components/viz/Heroes';
import { SOLUTIONS, areaOf } from '@/lib/solutions';

export const metadata = { title: 'Enterprise AI Agent Solutions', description: 'Example AvantiQ applications for accounts payable, financial research, manufacturing disruption, risk detection, customer support and your own processes.' };

export default function Solutions() {
  return (
    <>
      <PageHead eyebrow="Solutions" title="Business applications on a reusable foundation." lead="Each application is built around one business process, with its own workflow, interface, systems and decision rules. Explore the examples, then tell us the process that matters most to you." area="Custom use case" cta="Discuss your use case" art={<TrioArt />} />
      <nav className="sol-jump wrap" aria-label="Solutions on this page">
        <ul>{SOLUTIONS.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.name}</a></li>)}</ul>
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
              <div><dt>Who it is for</dt><dd>{s.buyer}</dd></div>
              <div><dt>Where people decide</dt><dd>{s.people}</dd></div>
              <div><dt>Potential business impact</dt><dd>{s.impact}</dd></div>
            </dl>
            <div className="sol-flow">
              <p><span className="tag gold">Illustrative scenario</span></p>
              <ol>{s.flow.map((step, n) => <li key={step} className={n === s.human ? 'human' : ''}>{step}</li>)}</ol>
            </div>
            {s.id === 'accounts-payable' && <InvoiceReview />}
            <Know>{s.know}</Know>
            <div className="actions"><DemoButton area={areaOf(s)}>Request a Demo</DemoButton></div>
          </article>
        </Block>
      ))}
      <Block>
        <p className="foot-note">Potential benefits are not measured results. Any measured improvement belongs to the validated implementation that produced it and does not imply the same result elsewhere.</p>
      </Block>
    </>
  );
}
