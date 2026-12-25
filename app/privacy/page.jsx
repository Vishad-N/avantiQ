import { Block, PageHead } from '@/components/Page';

export const metadata = { title: 'Privacy Notice', robots: { index: false } };

export default function Privacy() {
  return (
    <>
      <PageHead eyebrow="Legal" title="Privacy Notice" />
      <Block white title="This text is not published yet." lead="Soothsayer Analytics will supply the Privacy Notice for AvantiQ before this site goes live. Questions in the meantime can be sent to info@soothsayeranalytics.com." />
    </>
  );
}
