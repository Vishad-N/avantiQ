import { Block, PageHead } from '@/components/Page';
import DataFlow from '@/components/viz/DataFlow';
import { CONFIRMED } from '@/lib/confirm';
import { RingsArt } from '@/components/viz/Heroes';
import { Commitments, Controls, DataMap } from '@/components/viz/Trust';

export const metadata = { title: 'AI Governance and Trust', description: 'How AvantiQ keeps access, model use, data and business authority under your control, and who is responsible for what.' };

const CONTROLS = [
  ['Identity and access', 'People sign in with Microsoft Entra ID. Protected actions need the right role, and each application also enforces access to its own business records.'],
  ['Approved models only', 'Choose from supported leading LLMs and model providers. Configure approved model selection and fallback routes for the application.'],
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
  ['Deployment', 'AvantiQ currently supports Microsoft Azure. Hosting arrangements, regions, data location and operational responsibility are agreed for the engagement. Documented Docker and Azure Kubernetes Service patterns release each application from its own pipeline.'],
  ['Implemented tools', 'Platform tools such as read-only database queries, guarded REST calls, file and search tools, ready for applications to use.'],
  ['Configurable integrations', 'Finance connectors in the catalog are optional packages. They are not connected until installed, configured, permissioned and qualified.'],
  ['Extension points', 'Your developers add application-specific tools and connectors through the platform’s interfaces.'],
  ['Security boundaries', 'Each application enforces access to its own records. Admin holds operational information, not business records.'],
  ['Ownership', 'Soothsayer owns AvantiQ and its underlying platform IP. Customers own their data. Application code, access and licensing arrangements are defined in the engagement terms.'],
  ['Production readiness', 'Test accuracy, failure handling, security, privacy, load and support against agreed readiness criteria.'],
];

export default function Trust() {
  return (
    <>
      <PageHead eyebrow="Trust and Governance" title="Keep Access, Model Use and Business Authority Under Your Control." lead="AvantiQ gives every application the same control mechanisms: sign-in, approved models, safety checks and human approval. Your applications enforce your business rules, and your environment sets the final security bar." cta="Discuss Your Governance Requirements" art={<RingsArt />} />
      <Block white title="The Controls">
        <Controls controls={CONTROLS} />
      </Block>
      <Block title="Your Business Data Stays in Your Applications.">
        <DataMap places={PLACES} />
      </Block>
      {CONFIRMED.dataFlow && <Block white id="data-flow" title="Where Data Goes, Who Can Reach It and Where It Is Kept"><DataFlow /></Block>}
      <Block title="Deployment, Connectors and Ownership" id="deployment">
        <ul className="facts">
          {DEPLOY.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
        </ul>
        <p className="foot-note">No security certification is claimed on this site. Data residency, model-provider data handling, operational support and other hosting arrangements are confirmed for your environment before rollout.</p>
      </Block>
      <Block white>
        <div className="pact-row">
          <div className="head"><h2>Our Commitments</h2><p className="lead">Security, compliance and availability commitments are agreed through the deployment and commercial scope for your environment. Optional controls are enabled and evaluated for the intended workload, and your environment determines the final operational and security qualification.</p></div>
          <Commitments />
        </div>
      </Block>
    </>
  );
}
