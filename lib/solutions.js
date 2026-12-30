import { CONFIRMED } from './confirm';

/* The seven example applications, shared by the home page cards and /solutions. `value` is the approved card copy.
   flow: [who acts, what happens]. Every scenario is illustrative. Potential business impact is not published (AVQ-043). */
const ALL = [
  { id: 'accounts-payable', icon: 'invoice', tag: 'Finance', name: 'Intelligent Accounts Payable',
    value: 'Streamline invoice processing, identify discrepancies and accelerate reviewed exception resolution.',
    problem: 'Invoices arrive in many formats and exceptions take time to resolve.',
    how: 'Follows each invoice from intake through extraction, vendor matching and PO and receipt checks, or suggests accounting for non-PO invoices.',
    buyer: 'Finance leaders and accounts payable managers.',
    people: 'Reviewers see the original beside the extracted evidence, resolve exceptions and record their decisions.',
    know: 'Whether external systems are read or updated depends on the implementation. ERP posting and payment execution are not included automatically.' },
  { id: 'financial-intelligence', icon: 'chart', tag: 'Finance', name: 'Financial Intelligence and Research',
    value: 'Accelerate evidence-backed research, summaries, risk analysis and reports.',
    problem: 'Finance questions need a new report each time, and research from financial, market and news sources takes days to assemble.',
    how: 'Answers business questions over authorized finance information with the supporting records, and coordinates specialist tasks into summaries, risk analysis and source-backed reports.',
    buyer: 'CFOs and finance leadership.',
    people: 'Analysts review the findings, limitations stay visible and access follows the application’s data permissions.',
    know: 'Output is analytical. It is not transaction execution or personalized financial advice.',
    flow: [['Person', 'Asks the question'], ['Tool', 'Reads authorized data and sources'], ['Agent', 'Specialist analyses are merged'], ['Person', 'Analyst reviews the findings'], ['Code', 'Report kept with its sources']] },
  /* "Who it is for", the scenario and Good to know wait for product input */
  { id: 'dealership-intelligence', icon: 'server', tag: 'Finance', name: 'Dealership Intelligence', hidden: !CONFIRMED.dealership,
    value: 'Answer authorized finance questions without waiting for manual reports.',
    problem: 'Leaders have questions about finance data that need a report each time.',
    how: 'Answers business questions over authorized finance information, with the supporting records.',
    people: 'Access is limited by the application’s data permissions.' },
  { id: 'manufacturing-disruption', icon: 'gear', tag: 'Manufacturing', name: 'Manufacturing Disruption Intelligence', gold: true,
    value: 'Investigate disruptions, assess constraints and review response options.',
    problem: 'When production is disrupted, the evidence is scattered across systems.',
    how: 'Brings operational context and connected evidence together to investigate the disruption and assess constraints.',
    buyer: 'Operations, supply and plant leadership.',
    people: 'Teams review response options within defined plant and site decision boundaries.',
    know: 'The application supports the decision. It does not change production schedules or orders unless that action is implemented and authorized.',
    flow: [['Person', 'Reports the disruption'], ['Tool', 'Reads orders, stock and line status'], ['Agent', 'Assesses constraints and options'], ['Code', 'Checks site, stock and date rules'], ['Person', 'Team chooses a response']] },
  { id: 'customer-support', icon: 'chat', tag: 'Customer service', name: 'Intelligent Customer Support',
    value: 'Find approved answers with sources. Improve consistency and reduce information retrieval effort.',
    problem: 'Support answers depend on finding the right information fast.',
    how: 'Builds support workflows on approved knowledge: customer context, support reasoning and a response with its sources.',
    buyer: 'Customer service leaders.',
    people: 'Escalations and business actions stay with people.',
    know: 'Answers are only as current as the published knowledge. Channels and system connections are implemented for each application.',
    flow: [['Person', 'Customer asks a question'], ['Tool', 'Retrieves context and approved knowledge'], ['Agent', 'Drafts a response with sources'], ['Code', 'Applies configured checks'], ['Person', 'Handles escalations']] },
  { id: 'risk-detection', icon: 'flag', tag: 'Risk', name: 'Risk and Red Flag Detection',
    value: 'Identify potential risks and surface supporting evidence for human review.',
    problem: 'Risk signals sit in documents and records that are slow to review by hand.',
    how: 'Reviews case inputs for defined risk indicators and returns findings with the evidence behind them.',
    buyer: 'Risk, audit and compliance leaders.',
    people: 'Investigations and business actions stay with people.',
    know: 'A red flag is a prompt to investigate, not a conclusion. The indicators are defined for each implementation.',
    flow: [['Person', 'Opens the case'], ['Tool', 'Collects the case inputs'], ['Code', 'Applies the defined indicators'], ['Agent', 'Summarizes findings with evidence'], ['Person', 'Investigator decides the outcome']] },
  { id: 'custom', icon: 'puzzle', tag: 'Custom', name: 'Custom Enterprise AI Applications', custom: true,
    value: 'Develop governed AI applications around the customer’s unique processes, business rules and review needs.',
    problem: 'Your process does not match an example.',
    how: 'Starts from a neutral foundation and adds tools, knowledge and expertise as requirements grow.',
    buyer: 'The business owner of the process, with IT and technology leaders.',
    people: 'Decision points are defined together, with clear inputs and acceptance criteria.',
    know: 'Connectors, data permissions, business rules and readiness are confirmed for each implementation.',
    flow: [['Person', 'Maps the process, rules and decisions'], ['Agent', 'Specialist agents handle the judgment steps'], ['Tool', 'Tools read authorized systems'], ['Code', 'Business rules validate the results'], ['Person', 'Reviews and qualifies for production']] },
];

/* every card is shown on Home; only published solutions get a section on /solutions */
export const CARDS = ALL;
export const SOLUTIONS = ALL.filter(s => !s.hidden);
export const CAPTION = 'These are example applications. Each implementation is scoped and qualified with you.';
