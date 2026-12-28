import { Block, Know, PageHead } from '@/components/Page';
import ArchExplorer from '@/components/viz/ArchExplorer';
import { StackArt } from '@/components/viz/Heroes';
import { Integrations, ToolRows } from '@/components/viz/Tech';

export const metadata = { title: 'Multi-Agent Platform Architecture', description: 'AvantiQ Core, Initializr, Domain Studio, Admin, integrations, the technology stack and developer enablement, in detail.' };

const PARTS = [
  ['Core execution and orchestration', 'Shared interfaces for agents, workflows, prompts, context, tools, model services and memory through a common execution foundation. Each process can use native or LangGraph orchestration.', 'Teams reuse common capabilities instead of rebuilding them for each project.'],
  ['Agents and workflow contracts', 'Each agent has a defined task, defined inputs and an expected result. Request, workflow and conversation context is carried through the process.', 'Behavior is reviewable and every team builds to the same contracts.'],
  ['Prompts, memory and caching', 'Prompt templates, application context and supported memory services guide agent behavior. Optional response caching can reduce repeated model calls.', 'Continuity where configured, and less repeated work for eligible requests.'],
  ['Tools and connector extension points', 'Registered tools read authorized records, query implemented data sources or call configured APIs. Teams add application-specific tools.', 'Integrations are built once and reused.'],
  ['Model selection and fallbacks', 'Azure OpenAI, OpenAI, OpenRouter and Ollama through shared request contracts and configured route policy, with timeouts and fallbacks set by your team.', 'You keep flexibility over providers.'],
  ['Authorization and guardrails', 'Sign-in with Microsoft Entra ID, role checks on protected actions and configurable safety checks. Azure AI Content Safety and Prompt Shields can be added where configured.', 'Controls are applied consistently across applications.'],
  ['Reliability controls', 'Retries with increasing wait times, time limits for requests and workflows, and limits on simultaneous work and model-call rates.', 'Temporary failures and workload are managed rather than improvised.'],
  ['Traces, usage and cost', 'Linked execution identifiers connect runs to Langfuse traces, with OpenTelemetry, metrics and logging. Cost is provider-reported, estimated or unavailable.', 'Teams can investigate issues and see where usage goes.'],
  ['Application data ownership', 'Each use case owns its interface, data definitions, business rules, access controls, data storage and release schedule.', 'Shared capabilities do not mean one tightly coupled application.'],
  ['Testing and deployment', 'Test business behavior and failure scenarios, then release through the application’s own pipeline using documented Docker and Azure Kubernetes patterns.', 'Each application ships on its own schedule.'],
];

const TOOLS = [
  ['AvantiQ Initializr', 'Define a project through the UI or command line, with a form or a YAML or JSON specification. Choose a General, Finance or Manufacturing starter and native or LangGraph execution. Validate, inspect the file inventory, then download a verified ZIP.', 'Developers start from a consistent, reviewable foundation.'],
  ['Domain Studio', 'Accepts DOCX, PDF, UTF-8 text, PNG and JPEG, subject to configured extraction and OCR. Administrators review, publish and retire content with revisions and audit history. Search is keyword-based, with an optional combined keyword and meaning-based approach using PostgreSQL with pgvector.', 'Knowledge stays traceable to your own material.'],
  ['AvantiQ Admin', 'Dashboard, use cases, registration, workflow runs, Tools Library, templates, documentation, deployments, platform health and settings. Token usage by application and environment, models used per call and fallback frequency.', 'One operational view of registered applications.'],
];

const STACK = [
  ['Tools and business data', 'Database, REST API and business-service integrations, each enforcing authorized scope and data contracts.'],
  ['Document and message intake', 'Mailbox, SharePoint or extraction services, where implemented and permissioned.'],
  ['Technology foundation', 'Python and FastAPI power application services. React, TypeScript and Vite power the Admin UI. PostgreSQL stores platform metadata and application-owned data. Docker, Azure Kubernetes Service, Azure Container Registry and Azure DevOps or GitHub support delivery.'],
];

export default function Technology() {
  return (
    <>
      <PageHead eyebrow="For technical teams" title="The foundation behind your AI applications." lead="Give your teams a consistent way to build AI applications, connect business systems and manage operations, while retaining ownership of their applications and data." area="Developer walkthrough" cta="Request a developer walkthrough" art={<StackArt />} />
      <Block white title="Architecture" id="architecture" lead="Applications on top, AvantiQ Core in the middle, Initializr, Domain Studio and Admin alongside.">
        <ArchExplorer parts={PARTS} />
        <Know>Features depend on the application adopting and configuring the relevant platform capabilities. Registering a tool does not grant access to a business system. Capacity across multiple running instances still needs planning at deployment.</Know>
      </Block>
      <Block title="Initializr, Domain Studio and Admin" id="tools">
        <ToolRows tools={TOOLS} />
        <Know>Initializr generates a validated starting project; it does not create repositories, assign permissions or release the application. A document or specification cannot create an unimplemented algorithm, connector or permission. Published documents are not attached wholesale to every prompt. Semantic retrieval is not assumed to be enabled everywhere. Skill releases are versioned, and applications adopt a specific release and restart to load it.</Know>
      </Block>
      <Block white title="Integrations and stack" id="integrations">
        <Integrations items={STACK} />
        <Know>A connector listed in the catalog may be a scaffold or an optional package. It is not a live connection until it is implemented, configured, permissioned and qualified for your environment.</Know>
      </Block>
    </>
  );
}
