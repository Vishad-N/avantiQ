import { CONFIRMED } from './confirm';

/* Approved buyer-facing copy (blueprint B7, group 1). `licensing` answers wait for confirmation (AVQ-075). */
const APPROVED = [
  ['What is AvantiQ?', 'AvantiQ is an enterprise agentic AI platform developed by Soothsayer Analytics. It provides a reusable foundation for building, deploying, governing and scaling business-specific AI applications powered by multiple intelligent agents.'],
  ['Is AvantiQ a product or a service?', 'AvantiQ is an enterprise Platform as a Service (PaaS), complemented by Soothsayer’s professional and managed services. Customers can choose Self-Service, Managed Services or Co-Development based on their requirements and internal capabilities.'],
  ['Do we need an internal AI development team?', 'No. Organizations can leverage Soothsayer’s Managed Services or Co-Development options. Customers with internal development teams can independently build and maintain applications using AvantiQ.'],
  ['Who owns our data and the platform?', 'AvantiQ’s underlying platform and intellectual property are owned by Soothsayer Analytics. Customers retain ownership of their data. Rights related to customer-specific applications and source code are defined in the applicable commercial agreement.'],
  ['Where can AvantiQ be deployed?', 'AvantiQ currently supports Microsoft Azure environments. Hosting arrangements, deployment architecture, data location and operational responsibilities are determined based on customer requirements and the agreed deployment model.', 'licensing'],
  ['Which LLMs does AvantiQ support?', 'AvantiQ supports multiple leading large language models and model providers, enabling enterprises to select supported models based on their business requirements, performance, cost and governance policies.'],
  ['Can AvantiQ integrate with our existing enterprise systems?', 'Yes. AvantiQ supports integration with enterprise applications, databases, APIs and other authorized data sources through reusable tools and application-specific connectors. Integrations are configured based on the requirements of each use case.'],
  ['Can AvantiQ support applications across multiple departments?', 'Yes. AvantiQ is designed to support business-specific AI applications across industries and enterprise functions, allowing organizations to expand from an initial use case to additional applications on a common platform.'],
  ['How does AvantiQ govern AI decisions?', 'AvantiQ combines AI reasoning, deterministic business rules, configured governance controls and human oversight wherever required. Workflow execution and decisions can be traced through available operational records.'],
  ['Can we monitor AI usage and costs?', 'AvantiQ provides centralized visibility into registered applications, workflow execution, operational health, model usage and available AI consumption costs.'],
  ['How is AvantiQ licensed?', 'AvantiQ is offered through a Platform as a Service commercial model. Professional services, application development, integrations and managed services can be tailored to customer requirements.', 'licensing'],
  ['How do we get started?', 'We recommend starting with a business use case that delivers tangible value. Customers can then select their preferred engagement model and expand to additional applications as their AI initiatives mature.'],
];

export const BUYER_FAQS = APPROVED.filter(f => f[2] !== 'licensing' || CONFIRMED.licensingFaqs);
