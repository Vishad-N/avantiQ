import { Block, PageHead } from '@/components/Page';

export const metadata = { title: 'Terms of Use', robots: { index: false } };

export default function Terms() {
  return (
    <>
      <PageHead eyebrow="Legal" title="Terms of Use" />
      <Block white title="This Text Is Not Published Yet." lead="Soothsayer Analytics will supply the Terms of Use for AvantiQ before this site goes live. Questions in the meantime can be sent to info@soothsayeranalytics.com." />
    </>
  );
}
