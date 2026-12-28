import { Block, PageHead } from '@/components/Page';
import { RingsArt } from '@/components/viz/Heroes';
import { Commitments, Controls, DataMap } from '@/components/viz/Trust';

export const metadata = { title: 'AI Governance and Trust', description: 'How AvantiQ keeps access, model use, data and business authority under your control, and who is responsible for what.' };

const CONTROLS = [
  ['Identity and access', 'People sign in with Microsoft Entra ID. Protected actions need the right role, and each application also enforces access to its own business records.'],
  ['Approved models only', 'Choose from supported providers (Azure OpenAI, OpenAI, OpenRouter or Ollama). Only approved models and routes can be used, with timeouts and fallbacks set by your team.'],
  ['Guardrails and safety checks', 'Configurable checks help identify and handle sensitive information in supported model interactions. Where configured, Azure AI Content Safety and Prompt Shields add content checks and prompt-attack protection.'],
  ['Human review', 'Approvals are built into the application. Important calculations and financial checks run as business rules and validation in code.'],
  ['Secrets and integrity', 'Keep credentials out of source code and manage them through approved secret storage, such as Azure Key Vault. Knowledge and skills are adopted only as reviewed, verified versions.'],
  ['Operational safeguards', 'Limits on retries, timeouts, volume and rate, plus health checks, help keep applications stable under load and failure.'],
];

const PLACES = [
  ['In each application', 'Business records, reports, review decisions and results stay with the application that owns them.'],
  ['In Admin', 'Only operational information: identifiers, statuses, timestamps, usage, cost and approved links. Prompts and model responses are not copied into Admin.'],
  ['In AI services', 'Documents an application processes, such as invoices, are sent to an AI service only as that application’s approved configuration allows.'],
  ['In detailed traces', 'Detailed capture of model inputs and outputs is switched on only once access, retention and data handling are approved.'],
];

const DEPLOY = [
  ['Deployment', 'Documented Docker and Azure Kubernetes Service patterns, with each application released from its own pipeline.'],
  ['Implemented tools', 'Platform tools such as read-only database queries, guarded REST calls, file and search tools, ready for applications to use.'],
  ['Configurable integrations', 'Finance connectors in the catalog are optional packages. They are not connected until installed, configured, permissioned and qualified.'],
  ['Extension points', 'Your developers add application-specific tools and connectors through the platform’s interfaces.'],
  ['Security boundaries', 'Each application enforces access to its own records. Admin holds operational information, not business records.'],
  ['Ownership', 'Application code, business logic, data and releases stay with your team, subject to licensing terms. The platform foundation is supplied by AvantiQ.'],
];

export default function Trust() {
  return (
    <>
      <PageHead eyebrow="Trust and governance" title="Keep access, model use and business authority under your control." lead="AvantiQ gives every application the same control mechanisms: sign-in, approved models, safety checks and human approval. Your applications enforce your business rules, and your environment sets the final security bar." area="Trust and governance" cta="Discuss your governance requirements" art={<RingsArt />} />
      <Block white title="The controls">
        <Controls controls={CONTROLS} />
      </Block>
      <Block title="Your business data stays in your applications.">
        <DataMap places={PLACES} />
      </Block>
      <Block title="Deployment, connectors and ownership" id="deployment">
        <ul className="facts">
          {DEPLOY.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
        </ul>
        <p className="foot-note">No security certification is claimed on this site. Data residency, model-provider data handling, operational support and other hosting arrangements are confirmed for your environment before rollout.</p>
      </Block>
      <Block white>
        <div className="pact-row">
          <div className="head"><h2>Our commitments</h2><p className="lead">Security, compliance and availability commitments are agreed through the deployment and commercial scope for your environment. Optional controls are enabled and evaluated for the intended workload, and your environment determines the final operational and security qualification.</p></div>
          <Commitments />
        </div>
      </Block>
    </>
  );
}
