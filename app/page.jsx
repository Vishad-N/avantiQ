import Link from 'next/link';
import Applications from '@/components/Applications';
import Engagement from '@/components/Engagement';
import Faq from '@/components/Faq';
import InvoiceReview from '@/components/InvoiceReview';
import { DemoButton, DemoForm, DemoIntro } from '@/components/Demo';
import Foundation from '@/components/Foundation';
import HeroField from '@/components/HeroField';
import HeroStage from '@/components/HeroStage';
import HowItWorks from '@/components/HowItWorks';
import Icon from '@/components/Icon';
import Petals from '@/components/Petals';
import QCells from '@/components/QCells';
import Reusable from '@/components/Reusable';
import Shapes from '@/components/Shapes';
import Soothsayer, { STATS } from '@/components/Soothsayer';
import Stages from '@/components/Stages';
import { KnowledgePanel, OperationsPanel } from '@/components/Panels';
import Walkthrough from '@/components/Walkthrough';
import { CONFIRMED } from '@/lib/confirm';
import { BUYER_FAQS } from '@/lib/faqs';

const TITLE = 'AvantiQ: Enterprise Agentic AI Platform';
const DESCRIPTION = 'Build, govern and scale enterprise AI applications with AvantiQ, Soothsayer’s multi-agent AI platform with flexible deployment and enterprise services.';
const SOCIAL_TITLE = 'AvantiQ: Build, Govern and Scale Enterprise AI';
const SOCIAL_DESCRIPTION = 'Accelerate enterprise AI adoption with a reusable multi-agent platform, governed workflows, enterprise knowledge and operational visibility.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { type: 'website', siteName: 'AvantiQ', locale: 'en_US', url: './', title: SOCIAL_TITLE, description: SOCIAL_DESCRIPTION, images: ['/opengraph-image.png'] },
  twitter: { card: 'summary_large_image', title: SOCIAL_TITLE, description: SOCIAL_DESCRIPTION, images: ['/opengraph-image.png'] },
};

const VALUE = [
  ['bolt', 'Accelerate time to value', 'Focus development effort on business functionality, rather than rebuilding foundational capabilities.'],
  ['stack', 'Reduce engineering effort', 'Reuse orchestration, tools, knowledge services and workflow patterns across applications.'],
  ['shield', 'Govern AI at scale', 'Apply consistent controls while preserving business rules and human accountability.'],
  ['chart', 'Gain investment visibility', 'Gain centralized visibility into application performance, workflow execution, model usage and associated AI consumption costs.'],
  ['key', 'Retain enterprise control', 'Maintain control over your data, business logic and operational decisions.'],
  ['puzzle', 'Scale across functions', 'Expand AI from one valuable workflow to multiple departments on a common foundation.'],
];
/* [icon, building each one separately, with AvantiQ] */
const VERSUS = [
  ['stack', 'Develop or integrate foundational capabilities for individual applications', 'Leverage an existing shared framework, execution engine and reusable application patterns'],
  ['puzzle', 'Isolated AI applications', 'Shared platform capabilities with independent applications'],
  ['book', 'Fragmented enterprise knowledge', 'Governed and reusable domain knowledge'],
  ['key', 'Repeated integration development', 'Reusable tools and integration patterns'],
  ['shield', 'Inconsistent governance', 'Common governance mechanisms'],
  ['chart', 'Fragmented operational monitoring', 'Centralized application observability'],
  ['gear', 'Dependency on individual model providers', 'Flexibility across supported LLMs'],
  ['bolt', 'Separate development efforts', 'Accelerated application development and scaling'],
];
const FAILURE = [['A run fails', 'It is marked failed and counted apart from completed runs.'], ['Open its trace', 'The linked identifier leads from the run to its trace.'], ['Find the step', 'See where it stopped and the error category.'], ['Correct and test', 'The application team fixes and tests it in their own pipeline.']];
const AREAS = [
  ['Identity and access', 'Control who can view or act on applications and which authorized systems and records each can access, using configured roles, permissions and scope.'],
  ['Governed knowledge', 'Experts review and publish domain knowledge and skills. Connected applications retrieve relevant evidence within authorized scope.'],
  ['Accountability', 'Follow recorded workflow steps, outcomes and human decisions. Inspect available traces to investigate failures.'],
  ['Model flexibility', 'Choose from supported leading LLMs and model providers. Configure approved model selection and fallback routes for the application.'],
  ['Data and platform ownership', 'Soothsayer owns AvantiQ and its underlying platform IP. Customers own their data. Application code, access and licensing arrangements are defined in the engagement terms.'],
  ['Deployment', 'AvantiQ currently supports Microsoft Azure. Hosting arrangements, regions, data location and operational responsibility are agreed for the engagement.'],
  ['Integrations', 'Connect authorized systems through reusable platform tools and application-specific connectors. Confirm the live integration and permitted operation.'],
  ['Production readiness', 'Test accuracy, failure handling, security, privacy, load and support against agreed readiness criteria.'],
];

const Chain = ({ items }) => <ol className="chain">{items.map(i => <li key={i}>{i}</li>)}</ol>;

/* structured data: only facts the pages themselves state */
const SITE = 'https://avantiq.ai/';
const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${SITE}#soothsayer`, name: 'Soothsayer Analytics', url: 'https://soothsayeranalytics.com/' },
    { '@type': 'WebSite', '@id': `${SITE}#website`, url: SITE, name: 'AvantiQ', inLanguage: 'en-US', publisher: { '@id': `${SITE}#soothsayer` } },
    { '@type': 'SoftwareApplication', name: 'AvantiQ', url: SITE, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: DESCRIPTION, publisher: { '@id': `${SITE}#soothsayer` } },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      {/* 1 */}
      <section className="sec hero" id="top" aria-labelledby="h1">
        <HeroField />
        <div className="wrap hero-grid">
          <div>
            <p className="label">Enterprise Agentic AI Platform</p>
            <h1 id="h1">Build, Govern and <span className="hl">Scale</span> Enterprise AI Applications.</h1>
            <p className="lead">Move beyond isolated AI pilots with a reusable multi-agent platform that brings together your enterprise knowledge, business systems, intelligent workflows and governance.</p>
            <ul className="tri"><li>Build faster.</li><li>Retain control.</li><li>Scale with confidence.</li></ul>
            <div className="actions">
              <DemoButton />
              <a className="btn btn-s" href="#see">See AvantiQ in Action</a>
            </div>
          </div>
          <HeroStage />
          {CONFIRMED.credibility && <ul className="cred">{STATS.map(([v, l]) => <li key={v}><b>{v}</b> {l}</li>)}<li>Soothsayer Analytics</li></ul>}
        </div>
      </section>

      {/* 2 */}
      <section className="sec white" id="challenge" aria-labelledby="h-challenge">
        <Shapes spec="drop,3%,14px,90,gold;ring,92%,62%,190,line;cell,95%,9%,64,tint;cells,-2%,70%,130,line" />
        <div className="wrap">
          <div className="head wide-head rv">
            <p className="label">The Enterprise AI Challenge</p>
            <h2 id="h-challenge">Build the Next AI Application. Not the Next AI Stack.</h2>
            <p className="lead">Many organizations get one AI pilot working, then start from scratch for the next. AvantiQ provides a common foundation for coordinated AI agents, reusable tools, reviewed knowledge, controls and visibility across applications.</p>
          </div>
          <Foundation />
        </div>
      </section>

      {/* 3 */}
      <section className="sec" id="value" aria-labelledby="h-value">
        <div className="wrap">
          <div className="head rv">
            <p className="label">Business Value</p>
            <h2 id="h-value">Turn AI Ambition into Enterprise Value</h2>
          </div>
          <ul className="value">
            {VALUE.map(([icon, name, text], i) => <li key={name} className="rv" style={{ '--i': i % 3 }}><Icon name={icon} /><h3>{name}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>

      {/* 4 */}
      <section className="sec white" id="why-avantiq" aria-labelledby="h-diff">
        <Shapes spec="ring,90%,-30px,200,line;drop,94%,22%,80,gold;cells,-5%,70%,150,line;cell,62%,8%,44,tint" />
        <div className="wrap">
          <div className="head wide-head rv">
            <p className="label">Why AvantiQ?</p>
            <h2 id="h-diff">One Intelligent Foundation. Independent Applications. <span className="hl">Enterprise-Wide</span> Impact.</h2>
            <p className="lead">AvantiQ eliminates the need to repeatedly build foundational AI capabilities for every new business application. Its integrated platform enables organizations to develop, govern, operate and scale AI applications while maintaining control over their data, business processes and operational decisions.</p>
          </div>
          <div className="vs-head" aria-hidden="true"><b>Building each one separately</b><b>With AvantiQ</b></div>
          <ul className="vs">
            {VERSUS.map(([icon, other, ours], i) => (
              <li key={ours} className="rv" style={{ '--i': i }}>
                <p className="vs-old"><span className="sr">Building each one separately: </span>{other}</p>
                <span className="vs-go" aria-hidden="true">→</span>
                <div className="vs-new on-dark"><Icon name={icon} bare centered /><p><span className="sr">With AvantiQ: </span>{ours}</p></div>
              </li>
            ))}
          </ul>
          <p className="foot-note">Compared with building each application separately. Not a comparison with a named competitor.</p>
        </div>
      </section>

      {/* 5 */}
      <section className="sec band on-dark" id="agents" aria-labelledby="h-agents">
        <span id="see" className="anchor" />
        <Shapes spec="cells,86%,3%,200,glass;ring,-6%,64%,300,glass;drop,94%,84%,90,gold;cell,62%,4%,46,gold" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">How It Works</p>
            <h2 id="h-agents">Who Does What When an Invoice Needs Attention</h2>
            <p className="lead">Follow one request from arrival to decision. Human review points are agreed and implemented for the workflow.</p>
          </div>
          <HowItWorks />
          <p className="fine-band">Illustrative. Names and figures are hypothetical. The workflow shows no posting, payment or routing.</p>
          <p className="know"><b>Good to know.</b> AI output does not by itself create authority to approve invoices, post records or make payments.</p>
        </div>
      </section>

      {/* 6 */}
      <section className="sec" id="solutions" aria-labelledby="h-apps">
        <Shapes spec="drop,62%,6%,84,gold;cells,88%,8%,160,line;ring,-7%,62%,230,line" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">Solutions</p>
            <h2 id="h-apps">Start with a Process That Already Costs You Time.</h2>
            <p className="lead">Choose an example, or bring a process of your own. AvantiQ enables business-specific applications across industries and enterprise functions.</p>
          </div>
          <Applications />
        </div>
      </section>

      {/* 7: capabilities, product tour and the end-user application */}
      <section className="sec white" id="platform" aria-labelledby="h-platform">
        <Shapes spec="ring,88%,-40px,220,line;drop,-40px,6%,120,tint;cell,7%,56%,70,gold;cells,92%,72%,140,line" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">The AvantiQ Platform</p>
            <h2 id="h-platform">One Platform to Build, Govern and Operate Multi-Agent AI Systems.</h2>
            <p className="lead">Each business application maintains its own interface, business rules, data and release cycle. AvantiQ supplies the shared capabilities for specialist agents to work together, connect to authorized systems and remain visible to the people responsible.</p>
          </div>
          <div className="deck">
            <article className="slide" style={{ '--n': 0 }}>
              <div>
                <p className="verb">Build</p><h3>AvantiQ Initializr</h3>
                <p>Generate a reviewable application starter with agent, tool and workflow scaffolding. Developers implement business-specific functionality. A starter is not a finished application.</p>
                <Chain items={['Project configuration', 'Validation', 'Preview', 'Generated starter']} />
              </div>
              <figure className="mock" aria-label="Illustrative view of a generated starter: a configuration, a passed validation and a list of project files.">
                <figcaption className="tag gold">Illustrative</figcaption>
                <dl><div><dt>Domain</dt><dd>Finance</dd></div><div><dt>Workflow</dt><dd>LangGraph</dd></div><div><dt>Validation</dt><dd className="ok">Passed</dd></div></dl>
                <ul>{['api/', 'agents/', 'tools/', 'workflows/', 'tests/', 'Dockerfile', 'ci-pipeline.yml'].map((f, i) => <li key={f} style={{ '--i': i }}>{f}</li>)}</ul>
              </figure>
            </article>
            <article className="slide" style={{ '--n': 1 }}>
              <div>
                <p className="verb">Govern Knowledge</p><h3>Domain Studio</h3>
                <p>Review and publish enterprise knowledge and versioned domain expertise. Applications can retrieve shared or application-specific knowledge with supporting sources.</p>
                <Chain items={['Document upload', 'Extracted-text review', 'Publication', 'Scoped retrieval']} />
              </div>
              <KnowledgePanel />
            </article>
            <article className="slide dark on-dark" style={{ '--n': 2 }}>
              <div>
                <p className="verb">Run</p><h3>AvantiQ Core</h3>
                <p>Coordinate specialist agents, models, tools and workflows through shared execution services. Configure context, memory, business rules and controls for the application.</p>
                <Chain items={['Coordinator', 'Specialist agents', 'Tools and checks', 'Application-owned data']} />
              </div>
              <figure className="core" aria-label="Illustrative Core diagram: a coordinator directs three specialist agents, which use tools and checks and write to a data store the application owns.">
                <figcaption className="tag gold">Illustrative</figcaption>
                <span className="c-top">Coordinator</span>
                <ul><li>Agent</li><li>Agent</li><li>Agent</li></ul>
                <span className="c-mid">Tools · Checks · Context</span>
                <span className="c-db">Application-owned data store</span>
              </figure>
            </article>
            <article className="slide" style={{ '--n': 3 }}>
              <div>
                <p className="verb">Operate</p><h3>Admin workspace</h3>
                <p>Gain centralized visibility into application performance, workflow execution, model usage and associated AI consumption costs. Monitor health and inspect available trace and cost records.</p>
                <Chain items={['Dashboard', 'Workflow run', 'Tools catalog', 'Usage and cost']} />
              </div>
              <OperationsPanel />
            </article>
          </div>

          <div className="versus rv">
            <div><Icon name="book" /><h3>Knowledge guides</h3><p>Reviewed business guidance and evidence that agents retrieve and cite.</p></div>
            <span aria-hidden="true">≠</span>
            <div><Icon name="key" /><h3>Tools act</h3><p>Implemented connections that read authorized records or perform defined actions.</p></div>
            <p className="note">Uploading a document does not create a connector, a new algorithm or a finished business application.</p>
          </div>
        </div>

        <div className="wrap wide" id="tour">
          <div className="head tour-head rv">
            <p className="label">See the Real Platform</p>
            <h2>From Published Knowledge to an Inspected Run.</h2>
            <p className="lead">Take the short tour through actual AvantiQ screens.</p>
          </div>
          <Walkthrough />
          <div className="fail rv">
            <h3>When a Run Does Not Succeed</h3>
            <p>A completed run shows that the workflow ran, not that its answer was correct. Accuracy is tested and qualified separately for each application.</p>
            <ol>{FAILURE.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ol>
          </div>
          <div className="head app-head rv">
            <h3>The Application Your Business Users Work In</h3>
            <p className="lead">Admin is for your platform team. Reviewers work in an application like this invoice exception review.</p>
          </div>
          <InvoiceReview />
        </div>

        <div className="wrap">
          <Reusable />
          <div className="know platform-know">
            <b>Good to know.</b>
            <ul><li>Admin holds operational information only. Business records stay in each application.</li><li>Cost reporting covers applications that are set up to report it, and does not replace provider billing.</li></ul>
          </div>
          <p className="more-link"><Link href="/technology">Architecture and developer detail</Link></p>
        </div>
      </section>

      {/* 8 */}
      <section className="sec" id="trust" aria-labelledby="h-trust">
        <Shapes spec="cell,93%,10%,54,gold;ring,86%,66%,240,line;cells,-4%,6%,150,line" />
        <div className="wrap">
          <div className="head wide-head rv">
            <p className="label">Trust and Governance</p>
            <h2 id="h-trust">Control You Can Show to Your Technology and Risk Teams.</h2>
          </div>
          <ol className="areas">
            {AREAS.map(([name, text], i) => <li key={name} className="rv" style={{ '--i': i % 4 }}><span aria-hidden="true">{i + 1}</span><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
          <p className="more-link"><Link href="/trust">Read about Trust and Governance</Link></p>
        </div>
      </section>

      {/* 9 */}
      <section className="sec white" id="engagement-models" aria-labelledby="h-engage">
        <div className="wrap">
          <div className="head wide-head rv">
            <p className="label">Customer Engagement Models</p>
            <h2 id="h-engage">Your AI Journey. Your Choice of Engagement.</h2>
            <p className="lead">Whether you prefer to build independently, collaborate with our experts or leverage our managed services, AvantiQ provides the flexibility to support your organization’s AI strategy, internal capabilities and business objectives.</p>
          </div>
          <Engagement />
        </div>
      </section>

      {/* 10 */}
      <section className="sec" id="built-by-soothsayer" aria-labelledby="h-sa">
        <div className="wrap">
          <div className="head rv">
            <p className="label">Built by Soothsayer Analytics</p>
            <h2 id="h-sa">Built on Real Enterprise AI Experience</h2>
            <p className="lead">AvantiQ is developed by Soothsayer Analytics, bringing practical enterprise AI experience into a reusable platform.</p>
          </div>
          <Soothsayer />
          <p className="more-link"><Link href="/about">About AvantiQ</Link></p>
        </div>
      </section>

      {/* 11 */}
      <section className="sec band close on-dark" id="get-started" aria-labelledby="h-close">
        <Shapes spec="ring,4%,8%,260,glass;cells,82%,36%,220,glass;drop,10%,48%,90,gold;cell,86%,9%,80,gold" />
        <Petals />
        <div className="wrap">
          <QCells className="mini" />
          <p className="label">How to Get Started</p>
          <h2 id="h-close" className="rv">One Valuable Workflow First. Expand When It Proves Itself.</h2>
          <Stages />
          <div className="actions center">
            <DemoButton className="btn btn-w" />
          </div>
        </div>
      </section>

      {/* 12 */}
      <section className="sec" id="faq" aria-labelledby="h-faq">
        <div className="wrap faq-demo">
          <div>
            <p className="label">FAQs</p>
            <h2 id="h-faq">Frequently Asked Questions</h2>
            <Faq items={BUYER_FAQS} />
            <p className="more-link"><Link href="/faq">See all FAQs</Link></p>
          </div>
          <div className="demo-card" id="request-a-demo">
            <p className="label">Request a Demo</p>
            <DemoIntro />
            <DemoForm />
          </div>
        </div>
      </section>
    </>
  );
}
