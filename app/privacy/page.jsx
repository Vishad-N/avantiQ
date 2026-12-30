import { Block, PageHead } from '@/components/Page';

export const metadata = { title: 'Privacy Policy', robots: { index: false } };

export default function Privacy() {
  return (
    <>
      <PageHead eyebrow="Legal" title="Privacy Policy" />
      <Block white title="This Text Is Not Published Yet." lead="Soothsayer Analytics will supply the Privacy Policy for AvantiQ before this site goes live. Questions in the meantime can be sent to info@soothsayeranalytics.com." />
    </>
  );
}
