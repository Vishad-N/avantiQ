'use client';
import { useState } from 'react';

/* An end-user application, not platform administration. All names and figures are hypothetical. */
const CHECKS = [
  ['Vendor', 'Matches the vendor record', true],
  ['Purchase order', 'PO-0001: 100 units at $12.00', true],
  ['Goods receipt', 'GR-0001: 90 units received, 100 billed', false],
  ['Duplicate check', 'No earlier invoice with this number and amount', true],
];
const DECISIONS = [
  ['Approve received quantity', 'Approved for 90 units, $1,080.00. The 10 unreceived units stay open.'],
  ['Hold for receiving', 'Held. Receiving is asked to confirm the delivered quantity.'],
  ['Reject invoice', 'Rejected for a quantity mismatch. A corrected invoice is needed.'],
];

export default function InvoiceReview() {
  const [pick, setPick] = useState(null);
  return (
    <figure className="inv rv" aria-label="Illustrative invoice exception review: the original invoice, the checks with their evidence, a control that requires a person to decide, and the recorded result.">
      <figcaption><b>Accounts Payable · Exception review</b><span className="tag gold">Illustrative</span></figcaption>
      <div className="inv-grid">
        <div className="inv-doc">
          <h3>Original invoice</h3>
          <dl>
            <div><dt>Vendor</dt><dd>Sample Supplier</dd></div>
            <div><dt>Invoice</dt><dd>INV-0001</dd></div>
            <div><dt>Purchase order</dt><dd>PO-0001</dd></div>
            <div><dt>Line</dt><dd>100 units × $12.00</dd></div>
            <div><dt>Total</dt><dd>$1,200.00</dd></div>
          </dl>
        </div>
        <div>
          <h3>Checks and evidence</h3>
          <ul className="inv-checks">
            {CHECKS.map(([name, evidence, ok]) => <li key={name} className={ok ? '' : 'bad'}><b>{name}</b><span>{evidence}</span><em>{ok ? 'Passed' : 'Exception'}</em></li>)}
          </ul>
        </div>
      </div>
      <div className="inv-decide">
        <p><b>Approval required.</b> A quantity mismatch cannot pass without an authorized reviewer.</p>
        <div role="group" aria-label="Reviewer decision">
          {DECISIONS.map(([label]) => <button type="button" key={label} aria-pressed={pick === label} onClick={() => setPick(label)}>{label}</button>)}
        </div>
      </div>
      <p className="inv-result" role="status">
        {pick
          ? <><b>Result:</b> {DECISIONS.find(d => d[0] === pick)[1]} Recorded with the reviewer, the evidence and the run trace. Nothing is posted or paid.</>
          : <><b>Waiting for a decision.</b> Choose one to see the recorded result.</>}
      </p>
      <p className="inv-note">Illustrative. Names and figures are hypothetical. ERP posting and payment execution are not included automatically.</p>
    </figure>
  );
}
