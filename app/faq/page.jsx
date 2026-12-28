import { Block, PageHead } from '@/components/Page';

export const metadata = { title: 'Enterprise AI Platform FAQ', description: 'Common questions about AvantiQ: getting started, control and data, cost, and the developer experience.' };

const GROUPS = [
  ['Getting started', [
    ['What does AvantiQ do?', 'AvantiQ is an enterprise agentic AI platform: a reusable multi-agent foundation for building, governing and scaling business applications, with your knowledge, your approval rules and one view of registered applications and their cost.'],
    ['Is AvantiQ limited to finance and manufacturing?', 'No. A general starting point works for any process. Finance and manufacturing expertise can be added when it fits.'],
    ['Is this a no-code platform?', 'No. AvantiQ gives your developers a validated starting point and reusable building blocks. They build and test each application.'],
    ['How do we get started?', 'With one valuable workflow. We select it with you, map the data and decisions involved, demonstrate a working application, enable your team and qualify it for production together.'],
  ]],
  ['Control and data', [
    ['Can approvals stay with people?', 'Yes. Applications build in human review, and critical checks run as business rules in code. An AI response does not grant approval or posting authority by itself.'],
    ['Are all our documents sent to the AI?', 'No. For Domain Studio knowledge documents, only reviewed and published material is available for retrieval, and an application retrieves the relevant passages it needs with their sources. Application inputs, such as invoices, follow a separate extraction process. Any use of an AI service depends on that application’s approved configuration.'],
    ['Does Admin hold our business data?', 'No. Admin holds operational information and approved links. Business results stay with each application.'],
    ['Can we choose our model provider?', 'Yes, from the supported providers: Azure OpenAI, OpenAI, OpenRouter and Ollama. Your approved configuration decides which models and fallbacks are used.'],
    ['Are integrations available automatically?', 'No. Supported connections need configuration, and application-specific connectors need implementation, permissions and qualification.'],
  ]],
  ['Licensing, deployment and support', [
    ['How is AvantiQ licensed?', 'Licensing terms are agreed for each engagement. Ask us for the terms that would apply to you before you commit.'],
    ['Where can AvantiQ be deployed?', 'The documented patterns use Docker and Azure Kubernetes Service. If you need another hosting arrangement or have data residency requirements, raise them early so they can be confirmed for your environment.'],
    ['What do implementation and training involve?', 'We start with one valuable workflow and build the first application with your team. Developer enablement includes two working sessions and a hands-on lab.'],
    ['What ongoing support is available?', 'AvantiQ is built and supported by Soothsayer Analytics. The scope of support is agreed for each engagement.'],
    ['What do we own?', 'Your applications’ code, interface, business logic, data and release cycles stay under your control, subject to licensing terms. AvantiQ supplies the reusable foundation.'],
    ['Can we keep our existing AI investments?', 'You can use the supported model providers (Azure OpenAI, OpenAI, OpenRouter and Ollama), choose native or LangGraph workflows, and add tools that call your APIs. Fit with a specific existing system is assessed before implementation.'],
    ['What happens to our applications if the platform license ends?', 'This depends on the license terms for your engagement. Ask us to set out what applies to running and changing your applications before you commit.'],
  ]],
  ['Cost and visibility', [
    ['Can we see token usage and cost?', 'Yes, for applications set up to report it. Cost is labeled as provider-reported, estimated or unavailable. It does not replace provider billing.'],
  ]],
  ['For technical teams', [
    ['Can our developers build their own agents?', 'Yes. Teams implement agents, tools, prompts and workflows on AvantiQ Core, and keep ownership of business logic, data access, testing and releases.'],
    ['Does every application need the same workflow framework?', 'No. Each application chooses native or LangGraph workflow execution, while using the same shared Core interfaces.'],
    ['Can an application use only its own knowledge?', 'Yes. Skills and knowledge can be shared-only, application-only or combined.'],
    ['Do published skills change live applications automatically?', 'No. Applications adopt specific pinned versions and load them at startup.'],
    ['Can AI draft skills from documents?', 'Optional authoring assistance can propose instructions. Administrators review, edit and publish the release.'],
    ['How do we deploy?', 'Using the documented Docker and Azure Kubernetes patterns, with each application released independently.'],
  ]],
];
const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: GROUPS.flatMap(g => g[1]).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

export default function Faq() {
  return (
    <>
      <PageHead eyebrow="FAQ" title="Frequently asked questions." lead="How AvantiQ fits your business, your data and your teams." />
      {GROUPS.map(([group, items], i) => (
        <Block key={group} title={group} white={i % 2 === 0}>
          <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </Block>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
