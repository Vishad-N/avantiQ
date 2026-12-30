import { Block, PageHead } from '@/components/Page';
import { TrioArt } from '@/components/viz/Heroes';
import { Principles, Since } from '@/components/viz/About';
import Stages from '@/components/Stages';
import { CONFIRMED } from '@/lib/confirm';
import Engagement from '@/components/Engagement';
import Soothsayer from '@/components/Soothsayer';

export const metadata = { title: 'About Soothsayer Analytics', description: 'AvantiQ is Soothsayer Analytics’ platform for building AI agent applications around business processes.' };

const PRINCIPLES = [
  ['Clear responsibilities', 'Make agent responsibilities clear.'],
  ['Approved evidence', 'Connect approved tools and evidence.'],
  ['Accountable decisions', 'Keep critical business decisions accountable.'],
  ['Visible execution', 'Give teams visibility into execution and cost.'],
  ['Reuse without sameness', 'Reuse the foundation without forcing every application into the same workflow or release schedule.'],
];

export default function About() {
  return (
    <>
      <PageHead eyebrow="About AvantiQ" title="Build AI Applications Around the Way Your Business Works." lead="An enterprise agentic AI platform developed by Soothsayer Analytics, enabling organizations to build, govern and scale business-specific AI applications." cta="Request a Demo" art={<TrioArt />} />
      <Block white title="Five Principles Behind Every Application.">
        <Principles principles={PRINCIPLES} />
      </Block>
      <Block title="How We Work with You" lead="Tell us about the workflow, its inputs, the systems involved and the decisions people need to make.">
        <Stages />
        <div className="head app-head"><h3>Ways to Work Together</h3></div>
        <Engagement />
      </Block>
      <Block white>
        <div className={CONFIRMED.credibility ? 'since-row' : undefined}>
          <div>
            <div className="head"><h2>Built on Real Enterprise AI Experience</h2><p className="lead">AvantiQ is developed by Soothsayer Analytics, bringing practical enterprise AI experience into a reusable platform.</p></div>
            <a className="btn btn-s" href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">Visit Soothsayer Analytics</a>
          </div>
          {CONFIRMED.credibility && <Since />}
        </div>
        <Soothsayer />
      </Block>
    </>
  );
}
