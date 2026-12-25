/* The five admin screens, redrawn as HTML from the real captures so text stays sharp at any zoom.
   Coordinates are the capture's own pixels on a 1900 x 1060 canvas. */
import Logo from './Logo';
import { DOCS, MONTHS, TOKENS, COST, RUNS } from '@/lib/screen-data';

export const SCREEN_W = 1900, SCREEN_H = 1060;

const at = (x, y, w, h) => ({ left: x, top: y, width: w, height: h });
const Box = ({ x, y, w, h, className = '', children }) => <div className={`ux-box ${className}`} style={at(x, y, w, h)}>{children}</div>;
const T = ({ x, y, className = '', children }) => <span className={`ux-t ${className}`} style={{ left: x, top: y }}>{children}</span>;

/* cols: x offset of each column inside the table */
function Table({ x, y, w, cols, head, rows, rowH = 25, headH = 24 }) {
  const row = (cells, key, cls, h) => (
    <div key={key} className={cls} style={{ height: h }}>
      {cells.map((c, i) => <span key={i} style={{ left: cols[i] }}>{c}</span>)}
    </div>
  );
  return (
    <div className="ux-table" style={{ left: x, top: y, width: w }}>
      {row(head, 'h', 'ux-th', headH)}
      {rows.map((r, i) => row(r, i, 'ux-tr', rowH))}
    </div>
  );
}

const NAV = [
  ['Overview', ['Dashboard']],
  ['Use case management', ['Use Cases', 'Workflow Runs', 'Analytics', 'Use Case Template', 'AvantiQ Initializr', 'Register New Use Case', 'Use Case Docs']],
  ['Platform', ['Domain Studio', 'Tools Library', 'Platform Info', 'Docs & Links', 'Deployments']],
  ['Monitoring', ['Platform Health']],
];

function Shell({ active, title, sub, children }) {
  return (
    <div className="ux">
      <div className="ux-side">
        <Logo className="ux-logo" />
        <small>v0.1.0</small>
        {NAV.map(([group, items]) => (
          <div key={group}>
            <h6>{group}</h6>
            {items.map(i => <p key={i} className={i === active ? 'on' : ''}><i />{i}</p>)}
          </div>
        ))}
        <p className="ux-settings"><i />Settings</p>
      </div>
      <T x={184} y={2} className="ux-title">{title}</T>
      <T x={184} y={20} className="ux-muted s">{sub}</T>
      <div className="ux-top"><span>Workflow Traces ↗</span><span>☾ Dark</span></div>
      <div className="ux-rule" />
      {children}
    </div>
  );
}

function Chart({ x, y, w, h, gridX = 70, top = 70 }) {
  const base = h - 48, span = base - top, step = (w - gridX - 40) / 12;
  return (
    <Box x={x} y={y} w={w} h={h} className="ux-card">
      <T x={14} y={9} className="ux-h">Cost & Tokens Overview</T>
      <T x={14} y={37} className="ux-muted">Monthly token consumption and provider-reported cost</T>
      <T x={w - 122} y={14} className="ux-legend"><b />Tokens <b className="gold" />Cost</T>
      <svg width={w} height={h} aria-hidden="true">
        <line x1="0" x2={w} y1="60" y2="60" className="ux-grid" />
        {['298.3K', '223.7K', '149.2K', '74.6K', '0'].map((label, i) => (
          <g key={label}>
            <line x1={gridX + 12} x2={w - 30} y1={top + (span * i) / 4} y2={top + (span * i) / 4} className="ux-grid" />
            <text x={gridX} y={top + (span * i) / 4 + 6} textAnchor="end" className="ux-axis">{label}</text>
          </g>
        ))}
        {MONTHS.map((m, i) => {
          const cx = gridX + 20 + step * i + step / 2;
          return (
            <g key={m}>
              {TOKENS[i] > 0 && <rect x={cx - 23} width="21" y={base - span * TOKENS[i]} height={span * TOKENS[i]} rx="2" fill="var(--green)" />}
              {COST[i] > 0 && <rect x={cx + 1} width="21" y={base - span * COST[i]} height={span * COST[i]} rx="2" fill="#B28704" />}
              <text x={cx} y={base + 22} textAnchor="middle" className="ux-axis">{m} 26</text>
            </g>
          );
        })}
      </svg>
    </Box>
  );
}

function DomainStudio() {
  return (
    <Shell active="Domain Studio" title="Domain Studio" sub="Review and publish trusted domain knowledge.">
      <T x={191} y={54} className="ux-h l">Domain knowledge workspace</T>
      <T x={191} y={81} className="ux-muted">Upload source documents, inspect extracted evidence, and control publication.</T>
      <Box x={1846} y={63} w={48} h={29} className="ux-btn">Reload</Box>
      <Box x={191} y={113} w={1703} h={41} className="ux-card">
        {[['Formats: DOCX, PDF, TXT, PNG, JPG, JPEG', 14], ['Max upload: 10 MB', 232], ['OCR: Enabled', 340], ['Optional conversion: Not configured', 426]].map(([t, l]) => <T key={t} x={l} y={13} className="ux-muted s">{t}</T>)}
      </Box>
      <Box x={191} y={167} w={1703} h={98} className="ux-card">
        <T x={14} y={11} className="ux-muted s">Domain</T><Box x={14} y={30} w={551} h={28} className="ux-input">finance</Box>
        <T x={577} y={14} className="ux-muted s">Document scope</T><Box x={577} y={34} w={551} h={24} className="ux-input select">Global domain knowledge</Box>
        <T x={1140} y={14} className="ux-muted s">Status (current page)</T><Box x={1140} y={34} w={551} h={24} className="ux-input select">All statuses</Box>
        <T x={14} y={65} className="ux-muted s">Choose a suggestion or enter any domain slug. New domains do not require frontend catalog changes.</T>
      </Box>
      <Box x={191} y={278} w={71} h={28} className="ux-btn on">Documents</Box>
      <Box x={268} y={278} w={81} h={28} className="ux-btn">Spec releases</Box>
      <Box x={191} y={327} w={1703} h={122} className="ux-card">
        <T x={14} y={15} className="ux-h s">Upload a source document</T>
        <T x={14} y={37} className="ux-muted s">Document title</T><Box x={14} y={54} w={779} h={29} className="ux-input ux-muted">Defaults to filename</Box>
        <T x={803} y={36} className="ux-muted s">Source file</T><Box x={803} y={54} w={779} h={29} className="ux-input"><span className="ux-file">Choose File</span> No file chosen</Box>
        <Box x={1593} y={54} w={99} h={29} className="ux-btn solid">Upload for review</Box>
        <T x={14} y={89} className="ux-muted s">DOCX, PDF, TXT, PNG and JPG, subject to server capabilities. Image text extraction requires OCR. Uploading does not publish or activate knowledge.</T>
      </Box>
      <Box x={191} y={462} w={1703} h={414} className="ux-card">
        <T x={14} y={16} className="ux-h s">Documents</T>
        <T x={1584} y={18} className="s">7 total in selected scope</T>
        <Table x={14} y={38} w={1679} rowH={42.8} headH={22} cols={[7, 636, 766, 940, 1100, 1487]}
          head={['DOCUMENT', 'SCOPE', 'STATUS', 'VERSION', 'CREATED', 'REVIEW']}
          rows={DOCS.map(([name, file, time]) => [
            <><b>{name}</b><br /><em>{file}</em></>, 'Global', <span className="ux-pill">Published</span>, 'v1',
            <>11/25/2026, {time} PM<br /><em>local-admin</em></>, <span className="ux-btn-in">Preview</span>,
          ])} />
        <T x={14} y={378} className="ux-muted s">1-7 of 7</T>
      </Box>
      <Box x={191} y={889} w={1703} h={112} className="ux-card">
        <T x={14} y={15} className="ux-h s">Search published evidence</T>
        <T x={14} y={39} className="ux-muted s">Search source (preview)</T><Box x={14} y={55} w={806} h={26} className="ux-input select">Global + use-case</Box>
        <T x={828} y={37} className="ux-muted s">Search query</T><Box x={828} y={54} w={805} h={28} className="ux-input ux-muted">Find evidence in the selected scope</Box>
        <Box x={1641} y={45} w={51} h={28} className="ux-btn">Search</Box>
        <T x={14} y={86} className="ux-muted xs">This previews source selection. Configure each application independently; this control does not change running agents. Use-case-only search requires a specific use-case scope.</T>
      </Box>
    </Shell>
  );
}

const PLATFORM = [
  ['blob', 'Azure Blob Storage tool', ['store', 'retrieve']], ['cosmos', 'Read-only Cosmos DB query tool', ['query']], ['databricks', 'Databricks jobs tool', ['run_job', 'get_job_status']],
  ['file', 'Restricted file tool', ['read', 'write', 'delete']], ['postgres', 'Read-only PostgreSQL query tool', ['query']], ['rest', 'Guarded REST API tool', ['get', 'post', 'put', 'delete']],
  ['search', 'Internet search through the configured search provider', ['search']], ['web_scraping', 'Guarded web page scraper', ['scrape']],
];
const FINANCE = [
  ['csi_accounting_lookup', 'Look up site-scoped CSI accounting reference records.', 'Read only', 'csi.read.accounting'],
  ['csi_purchase_order_lookup', 'Look up site-scoped CSI purchase orders and lines.', 'Read only', 'csi.read.purchase_orders'],
  ['csi_receipt_lookup', 'Look up site-scoped CSI receipt reference records.', 'Read only', 'csi.read.receipts'],
  ['csi_submit_approved_voucher', 'Submit a version-bound approved voucher snapshot; no ledger posting or payment.', 'Approval-bound write', 'csi.write.voucher'],
  ['csi_vendor_lookup', 'Look up site-scoped CSI vendor reference records.', 'Read only', 'csi.read.vendors'],
  ['oracle_fusion_accounting_lookup', 'Look up authorized Oracle Fusion accounting reference records.', 'Read only', 'oracle_fusion.read.accounting'],
];
const CSI_NOTE = 'Optional avantiq-csi-connector package. Catalog listing only: not installed, connected or enabled by this entry. Requires an application-owned CSI adapter, authentication, authorized site scope and integration validation. Voucher submission additionally requires current persisted approval and duplicate protection.';
const ORACLE_NOTE = 'Optional avantiq-oracle-fusion-connector package. Catalog listing only; not connected or enabled. Requires an application-owned Oracle Fusion adapter, approved authentication, business-unit/ledger scope mapping and sandbox qualification. Submission additionally requires persisted approval, agreed invoice contract, duplicate protection and reconciliation.';

function Tool({ x, y, h, name, text, children, off }) {
  return (
    <Box x={x} y={y} w={561} h={h} className="ux-card">
      <span className="ux-ico" style={{ left: 12, top: 18 }}>⚒</span>
      <T x={45} y={7} className="ux-h">{name}</T>
      <span className="ux-t ux-chips" style={{ left: 45, top: 31 }}><span className="ux-tag">Platform</span>{off && <span className="ux-off">Not configured</span>}</span>
      <T x={12} y={59} className="ux-muted">{text}</T>
      {children}
    </Box>
  );
}

function ToolsLibrary() {
  return (
    <Shell active="Tools Library" title="Tools Library" sub="Explore registered platform and use-case integrations.">
      {PLATFORM.map(([name, text, chips], i) => (
        <Tool key={name} x={184 + (i % 3) * 571} y={[26, 185, 343][Math.floor(i / 3)]} h={150} name={name} text={text}>
          <T x={12} y={83} className="ux-label">OWNER</T><T x={12} y={95} className="s">AvantiQ platform</T>
          <T x={284} y={83} className="ux-label">ENVIRONMENT</T><T x={284} y={95} className="s">All</T>
          <span className="ux-t ux-chips" style={{ left: 12, top: 113 }}>{chips.map(c => <span key={c} className="ux-chip">{c}</span>)}</span>
        </Tool>
      ))}
      <T x={184} y={508} className="ux-h">Finance</T><T x={233} y={511} className="ux-muted s">10 tools</T>
      {FINANCE.map(([name, text, access, scope], i) => (
        <Tool key={name} x={184 + (i % 3) * 571} y={533 + Math.floor(i / 3) * 241} h={232} name={name} text={text} off>
          <T x={12} y={84} className="ux-label">OWNER</T><T x={12} y={95} className="s">AvantiQ platform</T>
          <T x={284} y={84} className="ux-label">ENVIRONMENT</T><T x={284} y={95} className="s">Not connected</T>
          <T x={12} y={111} className="ux-label">OPTIONAL PACKAGE</T><T x={12} y={122} className="s">{name.startsWith('csi') ? 'avantiq-csi-connector' : 'avantiq-oracle-fusion-connector'}</T>
          <T x={284} y={111} className="ux-label">ACCESS BOUNDARY</T><T x={284} y={122} className="s">{access}</T>
          <Box x={12} y={149} w={540} h={48} className="ux-note">{name.startsWith('csi') ? CSI_NOTE : ORACLE_NOTE}</Box>
          <span className="ux-t ux-chips" style={{ left: 12, top: 201 }}><span className="ux-chip">{scope}</span></span>
        </Tool>
      ))}
    </Shell>
  );
}

const TILES = [
  ['Total Use Cases', '9', '8 active', 'var(--green)'], ['Total Workflow Runs', '165', '2 failed', '#7A9A93'],
  ['Total Cost', '≈$0.53', 'Estimated from 133 runs', 'var(--gold)'], ['Total Tokens', '318.4K', 'Selected 30-day period', '#8AA19B'],
];
const SUBTILES = [
  ['Run success rate', '92.7%', '153 successful of 165'], ['Average tokens per run', '1.9K', 'Across the selected period'],
  ['Healthy use-case coverage', '6/9', 'Reporting ready status'], ['Cost visibility', '80.6%', '22 runs without cost data'],
];

function Dashboard() {
  return (
    <Shell active="Dashboard" title="Admin Dashboard" sub="Monitor and manage your AI use cases and platform.">
      {TILES.map(([label, value, note, colour], i) => (
        <div key={label} className="ux-box ux-card" style={{ ...at(197 + i * 355.6, 46, 344, 66), borderTop: `2px solid ${colour}` }}>
          <span className="ux-ico" style={{ left: 11, top: 20 }}>▥</span>
          <T x={44} y={11} className="s">{label}</T><T x={44} y={24} className="ux-num">{value}</T><T x={44} y={42} className="ux-muted xs">{note}</T>
        </div>
      ))}
      {SUBTILES.map(([label, value, note], i) => (
        <Box key={label} x={197 + i * 355.6} y={123} w={344} h={51} className="ux-card">
          <T x={11} y={7} className="ux-muted xs">{label}</T>
          <span className="ux-t" style={{ left: 11, top: 21 }}><b className="ux-num">{value}</b> <em className="xs">{note}</em></span>
        </Box>
      ))}
      <Chart x={197} y={184} w={1411} h={353} gridX={72} top={82} />
      <Box x={1620} y={46} w={272} h={240} className="ux-card">
        <T x={13} y={9} className="ux-h">Use Case Status</T>
        <span className="ux-t" style={{ left: 13, top: 42 }}><b className="ux-num">9</b> <em className="xs">Total use cases</em></span>
        {[['Active', 8, 100, '#2F7A55'], ['Maintenance', 1, 12, 'var(--gold)'], ['Inactive', 0, 1, '#C4373A'], ['Unknown', 0, 1, '#6B7C78']].map(([l, n, pct, c], i) => (
          <span key={l} className="ux-bar" style={{ top: 118 + i * 19 }}><em>{l}</em><i><b style={{ width: `${pct}%`, background: c }} /></i>{n}</span>
        ))}
      </Box>
      <Box x={1620} y={297} w={272} h={240} className="ux-card">
        <T x={13} y={9} className="ux-h">Workflow Runs</T>
        <span className="ux-donut" style={{ left: 31, top: 92 }}><b>165<small>Total</small></b></span>
        {[['Successful', 153, '#2F7A55'], ['Running', 10, 'var(--gold)'], ['Failed', 2, '#C4373A'], ['Unknown', 0, '#6B7C78']].map(([l, n, c], i) => (
          <span key={l} className="ux-key" style={{ top: 102 + i * 18.5 }}><i style={{ background: c }} />{l}<b>{n}</b></span>
        ))}
      </Box>
      <Box x={197} y={549} w={1695} h={320} className="ux-card">
        <T x={13} y={9} className="ux-h">Recent Workflow Runs <em className="xs">Top 10</em></T>
        <Box x={1583} y={12} w={105} h={19} className="ux-btn">View workflow runs →</Box>
        <Table x={0} y={44} w={1695} cols={[7, 160, 466, 806, 1146, 1452, 1606]}
          head={['STATUS', 'RUN ID', 'USE CASE', 'WORKFLOW', 'START TIME', 'COST', 'TOKENS']}
          rows={RUNS.map(([id, app, flow, time, cost, tokens]) => [<span className="ux-status">Succeeded</span>, id, app, flow, `Dec 16, 2026, ${time}`, cost, tokens])} />
      </Box>
      <Box x={197} y={881} w={801} h={200} className="ux-card">
        <T x={13} y={9} className="ux-h">Model Cost Breakdown <em className="xs">This month</em></T>
        <Table x={0} y={44} w={801} rowH={41} cols={[6, 229, 341, 437, 557, 717]}
          head={['PROVIDER / MODEL', 'LLM CALLS', 'TOKENS', 'FALLBACKS', 'COST', 'SHARE']}
          rows={[['azure', '55', '152.3K', '≈$0.33', '62.4%'], ['azure', '128', '161.1K', '≈$0.20', '37.3%'], ['azure-openai', '9', '5K', '≈$0.001269', '0.2%']]
            .map(([p, calls, tok, cost, share]) => [<><b>{p}</b><br /><em>gpt-5.4-mini-2026-03-17</em></>, calls, tok, '0', cost, share])} />
      </Box>
      {[
        ['Use Case Cost Breakdown', 1010, [['ap-ai-workflow', 50, '≈$0.50'], ['financial-research-assistant', 2, '≈$0.02'], ['production-disruption-command-center', 1, '≈$0.009131'], ['red-flag-detection-assistant', 1, '≈$0.004772'], ['ar-ai-workflow', 1, '≈$0.001269']]],
        ['Use Case Tokens Breakdown', 1460, [['ap-ai-workflow', 100, '252.9K'], ['enterprise-finance-ai-workbench', 15, '37.5K'], ['financial-research-assistant', 5, '12.7K'], ['production-disruption-command-center', 3, '8.1K'], ['ar-ai-workflow', 2, '5K'], ['red-flag-detection-assistant', 1, '2.2K']]],
      ].map(([title, x, rows]) => (
        <Box key={title} x={x} y={881} w={x === 1010 ? 438 : 432} h={200} className="ux-card">
          <T x={13} y={9} className="ux-h">{title} <em className="xs">This month</em></T>
          {rows.map(([l, pct, v], i) => (
            <span key={l} className="ux-bar wide" style={{ top: 45 + i * 21 }}><em>{l}</em><i><b style={{ width: `${pct}%` }} /></i>{v}</span>
          ))}
        </Box>
      ))}
    </Shell>
  );
}

function Analytics() {
  return (
    <Shell active="Analytics" title="Analytics" sub="Analyze use-case cost and token consumption.">
      {[['Workflow runs', '165'], ['Total tokens', '318.4K'], ['Cached input tokens', '21.8K'], ['Estimated cost', '≈$0.5338'], ['Runs without cost', '22']].map(([l, v], i) => (
        <Box key={l} x={186 + i * 342.8} y={34} w={332} h={70} className="ux-card">
          <T x={11} y={11} className="ux-muted">{l}</T><T x={11} y={33} className="ux-num xl">{v}</T>
        </Box>
      ))}
      <Chart x={186} y={115} w={1703} h={412} gridX={84} top={85} />
      <Box x={186} y={536} w={1042} h={184} className="ux-card">
        <span className="ux-t ux-h" style={{ left: 9, top: 8 }}>Model Cost & Routing <em className="xs">30-day call-level usage</em></span>
        <Table x={0} y={32} w={1042} rowH={43} cols={[7, 165, 461, 546, 682, 785, 930]}
          head={['PROVIDER', 'MODEL / ROUTE', 'CALLS', 'FALLBACKS', 'TOKENS', 'COST', 'SOURCE']}
          rows={[['azure', 'Direct route', '55', '152.3K', '≈$0.3333'], ['azure', 'azure:gpt-5.4-mini', '128', '161.1K', '≈$0.1993'], ['azure-openai', 'azure-openai:gpt-5.4…', '9', '5K', '≈$0.001269']]
            .map(([p, route, calls, tok, cost]) => [<b>{p}</b>, <>gpt-5.4-mini-2026-03-17<br /><em>{route}</em></>, calls, '0', tok, cost, 'Estimated'])} />
      </Box>
      <Box x={1237} y={536} w={652} h={184} className="ux-card">
        <span className="ux-t ux-h" style={{ left: 9, top: 8 }}>Content Safety <em className="xs">Latest 100 matching runs</em></span>
        <Table x={0} y={32} w={652} cols={[7, 118, 242, 442]} head={['CHECKS', 'BLOCKED', 'SERVICE ERRORS', 'PROMPT ATTACKS']} rows={[['0', '0', '0', '0']]} />
      </Box>
      <Box x={186} y={721} w={1703} h={207} className="ux-card">
        <T x={9} y={8} className="ux-h">Use Case Usage</T>
        <Table x={0} y={31} w={1703} cols={[7, 646, 897, 1014, 1139, 1296, 1453]}
          head={['USE CASE', 'ENVIRONMENT', 'RUNS', 'INPUT', 'OUTPUT', 'CACHED', 'TOTAL TOKENS']}
          rows={[
            ['ap-ai-workflow', 'development', '123', '166K', '86.9K', '21.8K', '252.9K'], ['ar-ai-workflow', 'azure-dev', '18', '3.9K', '1.2K', '0', '5K'],
            ['enterprise-finance-ai-workbench', 'azure-dev', '20', '31.3K', '6.2K', '0', '37.5K'], ['financial-research-assistant', 'azure-dev', '1', '9.9K', '2.8K', '0', '12.7K'],
            ['production-disruption-command-center', 'azure-dev', '1', '7.3K', '816', '0', '8.1K'], ['red-flag-detection-assistant', 'azure-dev', '2', '1.4K', '827', '0', '2.2K'],
          ].map(([name, ...rest]) => [<b>{name}</b>, ...rest])} />
      </Box>
      <Box x={186} y={938} w={1703} h={140} className="ux-card">
        <T x={9} y={8} className="ux-h">Use Case Cost</T>
        <Table x={0} y={31} w={1703} cols={[7, 570, 791, 965, 1157, 1323, 1444]}
          head={['USE CASE', 'ENVIRONMENT', 'CURRENCY', 'COST', 'REPORTED', 'ESTIMATED', 'UNAVAILABLE']}
          rows={[['ap-ai-workflow', 'development', '—', '—', '0', '0', '3'], ['ap-ai-workflow', 'development', 'USD', '≈$0.4986', '0', '120', '0'], ['ar-ai-workflow', 'azure-dev', '—', '—', '0', '0', '9']]
            .map(([name, ...rest]) => [<b>{name}</b>, ...rest])} />
      </Box>
    </Shell>
  );
}

const SEEN = 'Dec 23, 2026, 11:35 AM', LATER = 'Dec 23, 2026, 11:36 AM', STALE = 'Dec 22, 2026, 8:47 PM';
const APIS = [
  ['Accounts Payable AI Workflow', 'ap-ai-workflow', 'development', 1, '200', '70 ms', SEEN, SEEN],
  ['Accounts Receivable AI Workflow', 'ar-ai-workflow', 'azure-dev', 1, '200', '5 ms', LATER, LATER],
  ['Customer Support Assistant', 'customer-support-as…', 'azure-dev', 1, '200', '34 ms', SEEN, SEEN],
  ['Dealership Finance Intelligence Assistant', 'dealership-finance-in…', 'azure-dev', 1, '200', '57 ms', SEEN, SEEN],
  ['EIB Event Service', 'eib-event-service', 'azure-dev', 1, '200', '79 ms', SEEN, SEEN],
  ['Enterprise Finance AI Workbench', 'enterprise-finance-ai…', 'azure-dev', 0, '—', '15 ms', SEEN, STALE],
  ['Financial Research Assistant', 'financial-research-as…', 'azure-dev', 1, '—', '—', LATER, LATER],
  ['Multi-Site Production Disruption Command Center', 'production-disruption…', 'azure-dev', 0, '—', '49 ms', SEEN, STALE],
  ['Red Flag Detection Assistant', 'red-flag-detection-a…', 'azure-dev', 0, '—', '41 ms', SEEN, STALE],
];
const HISTORY = [
  ['financial-research-assistant', 'azure-dev', 1, LATER, '—', '—'], ['ar-ai-workflow', 'azure-dev', 1, LATER, '200', '5 ms'], ['ar-ai-workflow', 'azure-dev', 1, SEEN, '200', '85 ms'],
  ['eib-event-service', 'azure-dev', 1, SEEN, '200', '79 ms'], ['ap-ai-workflow', 'development', 1, SEEN, '200', '70 ms'], ['dealership-finance-intelligence-assistant', 'azure-dev', 1, SEEN, '200', '57 ms'],
  ['production-disruption-command-center', 'azure-dev', 0, SEEN, '—', '49 ms'], ['red-flag-detection-assistant', 'azure-dev', 0, SEEN, '—', '41 ms'], ['customer-support-assistant', 'azure-dev', 1, SEEN, '200', '34 ms'],
  ['financial-research-assistant', 'azure-dev', 1, SEEN, '200', '24 ms'], ['enterprise-finance-ai-workbench', 'azure-dev', 0, SEEN, '—', '15 ms'], ['eib-event-service', 'azure-dev', 1, SEEN, '—', '—'],
];
const health = ok => <span className={`ux-health${ok ? '' : ' bad'}`}>{ok ? 'Healthy' : 'Unreachable'}</span>;

function PlatformHealth() {
  return (
    <Shell active="Platform Health" title="Platform Health" sub="Monitor API readiness and consolidated health history.">
      <Box x={185} y={51} w={1703} h={75} className="ux-card">
        <span className="ux-dot" style={{ left: 11, top: 20 }} />
        <T x={54} y={15} className="ux-label">PLATFORM HEALTH</T><T x={54} y={30} className="ux-h l">Healthy</T><T x={54} y={50} className="ux-muted xs">Calculated Dec 23, 2026, 11:36 AM</T>
      </Box>
      {[['Healthy APIs', '6'], ['Degraded', '0'], ['Unreachable', '3'], ['Unknown', '0']].map(([l, v], i) => (
        <Box key={l} x={185 + i * 428.3} y={134} w={418} h={70} className="ux-card">
          <T x={11} y={11} className="ux-muted">{l}</T><T x={11} y={33} className="ux-num xl">{v}</T>
        </Box>
      ))}
      <Box x={185} y={215} w={1703} h={56} className="ux-card">
        <T x={11} y={7} className="ux-label">ENVIRONMENT</T><Box x={11} y={23} w={146} h={23} className="ux-input ux-muted">All environments</Box>
        <T x={165} y={7} className="ux-label">HISTORY STATUS</T><Box x={165} y={23} w={100} h={23} className="ux-input select">All statuses</Box>
        <Box x={273} y={24} w={43} h={22} className="ux-btn solid">Apply</Box>
      </Box>
      <Box x={185} y={281} w={1703} h={435} className="ux-card">
        <T x={7} y={6} className="ux-muted xs">Latest readiness result</T><T x={1667} y={6} className="xs">9 APIs</T>
        <Table x={0} y={24} w={1703} rowH={42.8} cols={[7, 478, 631, 751, 821, 925, 1164, 1403, 1573]}
          head={['USE CASE', 'ENVIRONMENT', 'STATUS', 'HTTP', 'LATENCY', 'CHECKED', 'HEARTBEAT', 'CATEGORY', 'ACTION']}
          rows={APIS.map(([name, slug, env, ok, http, ms, checked, beat]) => [
            <><b>{name}</b><br /><em>{slug}</em></>, env, health(ok), http, ms, checked, beat, ok ? '—' : 'connection_error', <span className="ux-btn-in">Check now</span>,
          ])} />
      </Box>
      <Box x={185} y={725} w={1703} h={350} className="ux-card">
        <T x={7} y={6} className="ux-muted xs">Health observation history</T><T x={1651} y={6} className="xs">Latest 100</T>
        <Table x={0} y={24} w={1703} cols={[7, 549, 756, 919, 1243, 1337, 1478]}
          head={['SCOPE', 'ENVIRONMENT', 'STATUS', 'CHECKED', 'HTTP', 'LATENCY', 'CATEGORY']}
          rows={HISTORY.map(([name, env, ok, checked, http, ms]) => [<b>{name}</b>, env, health(ok), checked, http, ms, ok ? '—' : 'connection_error'])} />
      </Box>
    </Shell>
  );
}

const VIEWS = { 'domain-studio': DomainStudio, 'tools-library': ToolsLibrary, dashboard: Dashboard, analytics: Analytics, 'platform-health': PlatformHealth };

/* k = displayed pixels per capture pixel */
export default function Screen({ id, k }) {
  const View = VIEWS[id];
  return (
    <div className="ux-fit" style={{ width: SCREEN_W * k, height: SCREEN_H * k }} aria-hidden="true" inert="">
      <div style={{ transform: `scale(${k})` }}><View /></div>
    </div>
  );
}
