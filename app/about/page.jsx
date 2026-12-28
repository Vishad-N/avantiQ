import { Block, PageHead } from '@/components/Page';
import { TrioArt } from '@/components/viz/Heroes';
import { Principles, Since, WorkPath } from '@/components/viz/About';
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
      <PageHead eyebrow="About AvantiQ" title="Build AI applications around the way your business works." lead="AvantiQ is Soothsayer Analytics’ platform for building AI agent applications around business processes. It combines reusable foundations, reviewed business knowledge and operational visibility, so your teams can focus on the application the business needs." cta="Request a Demo" art={<TrioArt />} />
      <Block white title="Five principles behind every application.">
        <Principles principles={PRINCIPLES} />
      </Block>
      <Block title="How we work with you" lead="Tell us about the workflow, its inputs, the systems involved and the decisions people need to make. We build the first application with your team, then your team builds the next.">
        <WorkPath />
        <div className="head app-head"><h3>Ways to work together</h3></div>
        <Engagement />
      </Block>
      <Block white>
        <div className="since-row">
          <div>
            <div className="head"><h2>Built by Soothsayer Analytics</h2><p className="lead">AvantiQ is built and supported by Soothsayer Analytics, an AI consulting firm working with enterprises since 2014.</p></div>
            <a className="btn btn-s" href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">Visit Soothsayer Analytics</a>
          </div>
          <Since />
        </div>
        <Soothsayer />
      </Block>
    </>
  );
}
