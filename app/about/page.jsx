import { Block, PageHead, Tiles } from '@/components/Page';

export const metadata = { title: 'About', description: 'AvantiQ is Soothsayer Analytics’ platform for building AI agent applications around business processes.' };

export default function About() {
  return (
    <>
      <PageHead eyebrow="About AvantiQ" title="Build AI applications around the way your business works." lead="AvantiQ is Soothsayer Analytics’ platform for building AI agent applications around business processes. It combines reusable foundations, reviewed business knowledge and operational visibility, so your teams can focus on the application the business needs." cta="Book a walkthrough" />
      <Block white title="Five principles behind every application.">
        <Tiles items={[
          ['1. Clear responsibilities', 'Make agent responsibilities clear.'],
          ['2. Approved evidence', 'Connect approved tools and evidence.'],
          ['3. Accountable decisions', 'Keep critical business decisions accountable.'],
          ['4. Visible execution', 'Give teams visibility into execution and cost.'],
          ['5. Reuse without sameness', 'Reuse the foundation without forcing every application into the same workflow or release schedule.'],
        ]} />
      </Block>
      <Block title="How we work with you" lead="Tell us about the workflow, its inputs, the systems involved and the decisions people need to make. We build the first application with your team, then your team builds the next." />
      <Block white title="Built by Soothsayer Analytics" lead="AvantiQ is built and supported by Soothsayer Analytics, an AI consulting firm working with enterprises since 2014.">
        <a className="btn btn-s" href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">Visit Soothsayer Analytics</a>
      </Block>
    </>
  );
}
