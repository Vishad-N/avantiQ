import Link from 'next/link';
import Applications from '@/components/Applications';
import { DemoButton } from '@/components/Demo';
import Foundation from '@/components/Foundation';
import HeroField from '@/components/HeroField';
import HeroStage from '@/components/HeroStage';
import Icon from '@/components/Icon';
import Orchestration from '@/components/Orchestration';
import Petals from '@/components/Petals';
import QCells from '@/components/QCells';
import Shapes from '@/components/Shapes';
import Staircase from '@/components/Staircase';
import { KnowledgePanel, OperationsPanel } from '@/components/Panels';
import Walkthrough from '@/components/Walkthrough';

const MESSAGES = [
  'Your developers build coordinated AI-agent applications.',
  'They reuse a common foundation instead of rebuilding platform essentials.',
  'You retain control of applications, knowledge, authorized access and operations.',
];
const AUDIENCES = [
  ['flag', 'Business leaders', 'Applications built around your processes, with review points where your people decide.'],
  ['server', 'IT and technology leaders', 'One governed foundation, with access, model use and costs visible across registered applications.'],
  ['code', 'Development teams', 'A consistent starting point, reusable building blocks and applications that stay in your own repositories.'],
];
const OWN = ['Code', 'Interface', 'Business rules', 'Data', 'Releases'];
const GOVERN = [
  ['key', 'Authorized access', 'Sign-in and role checks protect actions. Each application enforces access to its own business records.'],
  ['book', 'Reviewed knowledge', 'Only reviewed and published material is available for retrieval, within the authorized scope.'],
  ['shield', 'Guardrails and decisions', 'Configured checks run around model and tool activity. People approve where the application requires it.'],
  ['chart', 'Visibility', 'Runs, status, health, usage and available cost for registered applications, in one place.'],
];
const START = [['Select', 'One business problem and its users.', 'lens'], ['Map', 'The data, permissions, policies and human decisions involved.', 'puzzle'], ['Demonstrate', 'A working application, with its traces and analytics.', 'screen'], ['Enable', 'Developer training, adoption and readiness checks.', 'person'], ['Qualify', 'Accuracy, security, load and support, before production rollout.', 'shield']];

const Chain = ({ items }) => <ol className="chain">{items.map(i => <li key={i}>{i}</li>)}</ol>;

export default function Home() {
  return (
    <>
      <section className="sec hero" aria-labelledby="h1">
        <HeroField />
        <div className="wrap hero-grid">
          <div>
            <p className="label">The multi-agent platform your developers build on</p>
            <h1 id="h1">Build, govern and operate <span className="hl">multi-agent</span> AI systems.</h1>
            <p className="lead">Give your development team one reusable foundation to build business applications powered by specialist AI agents, with your business knowledge, authorized systems and decision rules.</p>
            <ul className="tri"><li>Shared platform capabilities.</li><li>Independent applications.</li><li>One operational view.</li></ul>
            <div className="actions">
              <DemoButton />
              <a className="btn btn-s" href="#see">See the platform in action</a>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="sec white" id="why" aria-labelledby="h-why">
        <Shapes spec="drop,3%,14px,90,gold;ring,92%,62%,190,line;cell,95%,9%,64,tint;cells,-2%,70%,130,line" />
        <div className="wrap">
          <div className="sec-intro rv">
            <h2 id="h-why">Why a shared foundation</h2>
            <p className="lead">A model can generate an answer. A business application must do more: use the right information, connect to authorized systems, follow your rules and show its work. Build the next application on the same foundation, not another isolated stack.</p>
          </div>
          <Foundation />
          <ol className="messages">
            {MESSAGES.map((m, i) => <li key={m} className="rv" style={{ '--i': i }}><span>{i + 1}</span><p>{m}</p></li>)}
          </ol>
          <ul className="roles">
            {AUDIENCES.map(([icon, who, what], i) => <li key={who} className="rv" style={{ '--i': i }}><Icon name={icon} /><div><h3>{who}</h3><p>{what}</p></div></li>)}
          </ul>
        </div>
      </section>

      <section className="sec band on-dark" id="agents" aria-labelledby="h-agents">
        <Shapes spec="cells,86%,3%,200,glass;ring,-6%,64%,300,glass;drop,94%,84%,90,gold;cell,62%,4%,46,gold" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">How agents work together</p>
            <h2 id="h-agents">Specialist agents, one controlled workflow.</h2>
            <p className="lead">Each agent has a named responsibility. Tasks that can run independently run in parallel, and their findings merge before any decision.</p>
          </div>
          <Orchestration />
          <p className="fine-band">Agents do not invent business rules. Not every task needs approval or runs in parallel, and business actions stay within implemented workflows and permissions.</p>
        </div>
      </section>

      <section className="sec" id="platform" aria-labelledby="h-platform">
        <Shapes spec="ring,88%,-40px,220,line;drop,-40px,6%,120,tint;cell,7%,56%,70,gold;cells,92%,72%,140,line" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">Four connected capabilities</p>
            <h2 id="h-platform">Build. Govern. Operate.</h2>
            <p className="lead">One platform, four parts, each with a clear job.</p>
          </div>
          <div className="deck">
            <article className="slide" style={{ '--n': 0 }}>
              <div>
                <p className="verb">Build</p><h3>AvantiQ Initializr</h3>
                <p>Give your developers a consistent starting point. Start new applications from a reviewable project foundation, then define and extend agents, tools and workflows.</p>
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
                <p className="verb">Govern knowledge</p><h3>Domain Studio</h3>
                <p>Review and publish business knowledge and domain expertise for the applications authorized to use it. Applications can use shared knowledge, their own knowledge, or both.</p>
                <Chain items={['Document upload', 'Extracted-text review', 'Publication', 'Scoped retrieval']} />
              </div>
              <KnowledgePanel />
            </article>
            <article className="slide dark on-dark" style={{ '--n': 2 }}>
              <div>
                <p className="verb">Run</p><h3>AvantiQ Core</h3>
                <p>Coordinate agents, tools and business workflows using shared execution services, context and configured controls. Teams focus on business workflows, not plumbing.</p>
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
                <p className="verb">Operate</p><h3>AvantiQ Admin</h3>
                <p>Follow registered applications and workflow runs from one workspace, with visibility into status, health, usage and available cost data. Applications execute their workflows; Admin monitors and catalogs them.</p>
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
      </section>

      <section className="sec white" id="see" aria-labelledby="h-see">
        <Shapes spec="cell,91%,5%,90,gold;cell,86%,9%,44,tint;ring,-8%,40%,260,line;drop,95%,88%,110,tint" />
        <div className="wrap wide">
          <div className="head rv">
            <p className="label">See the real platform</p>
            <h2 id="h-see">From published knowledge to an inspected run.</h2>
            <p className="lead">Take the short tour through actual AvantiQ screens.</p>
          </div>
          <Walkthrough />
        </div>
      </section>

      <section className="sec" id="applications" aria-labelledby="h-apps">
        <Shapes spec="drop,62%,6%,84,gold;cells,88%,8%,160,line;ring,-7%,62%,230,line" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">Business applications</p>
            <h2 id="h-apps">Independent applications on one reusable foundation.</h2>
            <p className="lead">Start with an example, or bring your own process.</p>
          </div>
          <Applications />
        </div>
      </section>

      <section className="sec white" id="ownership" aria-labelledby="h-own">
        <Shapes spec="cell,93%,10%,54,gold;ring,86%,66%,240,line;cells,-4%,6%,150,line" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">Ownership and governance</p>
            <h2 id="h-own">Your applications stay yours.</h2>
            <p className="lead">Your team owns each application’s code, interface, business rules and data. AvantiQ supplies the reusable foundation and shared operational view.</p>
          </div>
          <div className="rings rv">
            <div className="yours">
              <p><b>Your team owns</b></p>
              <ul>{OWN.map(o => <li key={o}>{o}</li>)}</ul>
              <div className="theirs on-dark"><p><b>AvantiQ supplies</b></p><span>Reusable foundation</span><span>Shared operational view</span></div>
            </div>
            <ul className="controls">
              {GOVERN.map(([icon, name, text]) => <li key={name}><Icon name={icon} /><div><h3>{name}</h3><p>{text}</p></div></li>)}
            </ul>
          </div>
          <p className="know rv"><b>Good to know.</b> Central visibility covers registered, instrumented applications. Cost may be provider-reported, estimated or unavailable, and estimates are not invoices. Production suitability depends on each application’s accuracy, security, load and operational validation. <Link href="/trust">Trust and governance in detail</Link></p>
        </div>
      </section>

      <section className="sec" id="developers" aria-labelledby="h-dev">
        <Shapes spec="cells,-6%,82%,170,line;cell,60%,6%,60,tint;drop,93%,88%,96,gold;ring,88%,4%,130,line" />
        <div className="wrap">
          <div className="head rv">
            <p className="label">Developer enablement</p>
            <h2 id="h-dev">Your team builds the next application.</h2>
            <p className="lead">A practical path from starter project to tested application and operational handoff, supported by two working sessions and a hands-on lab where your developers build and trace an application of their own.</p>
          </div>
          <Staircase />
        </div>
      </section>

      <section className="sec white slim" aria-labelledby="h-tech">
        <div className="wrap">
          <div className="tech rv">
            <Icon name="stack" />
            <h2 id="h-tech">Architecture, integrations and the developer experience, in detail.</h2>
            <Link className="btn btn-s" href="/technology">Explore the technology</Link>
          </div>
        </div>
      </section>

      <section className="sec band close on-dark" id="start" aria-labelledby="h-close">
        <Shapes spec="ring,4%,8%,260,glass;cells,82%,36%,220,glass;drop,10%,48%,90,gold;cell,86%,9%,80,gold" />
        <Petals />
        <div className="wrap">
          <QCells className="mini" />
          <h2 id="h-close" className="rv">Start with one valuable workflow.</h2>
          <div className="actions center">
            <DemoButton className="btn btn-w" />
            <DemoButton className="btn btn-ghost" area="First workflow discussion">Discuss a first workflow</DemoButton>
          </div>
          <ol className="path">{START.map(([n, t, icon], i) => <li key={n} className="rv" style={{ '--i': i }}><Icon name={icon} /><div><i aria-hidden="true">{i + 1}</i><b>{n}</b>{t}</div></li>)}</ol>
        </div>
      </section>
    </>
  );
}
