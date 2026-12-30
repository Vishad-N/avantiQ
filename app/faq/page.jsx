import Faq from '@/components/Faq';
import { DemoButton } from '@/components/Demo';
import { Block, PageHead } from '@/components/Page';
import { BUYER_FAQS } from '@/lib/faqs';

export const metadata = { title: 'Enterprise AI Platform FAQ', description: 'Common questions about AvantiQ: getting started, control and data, cost, and the developer experience.' };

const GROUPS = [
  ['About AvantiQ', BUYER_FAQS],
  ['Control and Data', [
    ['Can approvals stay with people?', 'Yes. Applications build in human review, and critical checks run as business rules in code. An AI response does not grant approval or posting authority by itself.'],
    ['Are all our documents sent to the AI?', 'No. For Domain Studio knowledge documents, only reviewed and published material is available for retrieval, and an application retrieves the relevant passages it needs with their sources. Application inputs, such as invoices, follow a separate extraction process. Any use of an AI service depends on that application’s approved configuration.'],
    ['Does Admin hold our business data?', 'No. Admin holds operational information and approved links. Business results stay with each application.'],
    ['Are integrations available automatically?', 'No. Supported connections need configuration, and application-specific connectors need implementation, permissions and qualification.'],
  ]],
  ['For Technical Teams', [
    ['Can our developers build their own agents?', 'Yes. Teams implement agents, tools, prompts and workflows on AvantiQ Core, and keep ownership of business logic, data access, testing and releases.'],
    ['Does every application need the same workflow framework?', 'No. Each application chooses native or LangGraph workflow execution, while using the same shared Core interfaces.'],
    ['Can an application use only its own knowledge?', 'Yes. Skills and knowledge can be shared-only, application-only or combined.'],
    ['Do published skills change live applications automatically?', 'No. Applications adopt specific pinned versions and load them at startup.'],
    ['Can AI draft skills from documents?', 'Optional authoring assistance can propose instructions. Administrators review, edit and publish the release.'],
    ['How do we deploy?', 'Using the documented Docker and Azure Kubernetes patterns, with each application released independently.'],
  ]],
];
const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: GROUPS.flatMap(g => g[1]).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

export default function FaqPage() {
  return (
    <>
      <PageHead eyebrow="FAQs" title="Frequently Asked Questions." lead="How AvantiQ fits your business, your data and your teams." />
      {GROUPS.map(([group, items], i) => (
        <Block key={group} title={group} white={i % 2 === 0}>
          <Faq items={items} />
          {i === GROUPS.length - 1 && <div className="actions"><DemoButton /></div>}
        </Block>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
