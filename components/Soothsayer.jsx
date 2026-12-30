/* Soothsayer Analytics' experience, as published on soothsayeranalytics.com.
   Figures, logos and case studies stay off the page until lib/confirm.js says otherwise. */
import { CONFIRMED } from '@/lib/confirm';

export const STATS = [['Since 2014', 'Delivering enterprise AI'], ['75+', 'Clients served'], ['100+', 'AI deployments']];
/* [file, name, width, height] */
const LOGOS = [
  ['dow', 'Dow', 298, 103], ['whirlpool', 'Whirlpool', 122, 40], ['abercrombie-fitch', 'Abercrombie & Fitch', 105, 87],
  ['sabic', 'SABIC', 248, 132], ['wendys', 'Wendy’s', 212, 178], ['ford', 'Ford', 290, 105],
  ['gea', 'GEA', 294, 90], ['dhl', 'DHL', 300, 68], ['dun-bradstreet', 'Dun & Bradstreet', 284, 43],
];
const CASES = [
  ['ai-powered-invoice-processing-for-a-large-manufacturing-group', 'AI-Powered Invoice Processing for a Global Manufacturing Group'],
  ['ai-powered-document-processing-for-finance-operations', 'AI-Powered Document Processing for Finance Operations'],
  ['ai-driven-demand-and-price-prediction-for-raw-materials-for-a-global-chemical-manufacturer', 'AI Driven Demand and Price Prediction for Raw Materials for a Global Chemical Manufacturer'],
];

export default function Soothsayer() {
  const { credibility, clientLogos, caseStudies } = CONFIRMED;
  if (!credibility && !clientLogos && !caseStudies) return null;
  return (
    <div className="sa">
      {credibility && <dl className="sa-stats">
        {STATS.map(([value, label], i) => <div key={label} className="rv" style={{ '--i': i }}><dt>{label}<small>Soothsayer Analytics</small></dt><dd>{value}</dd></div>)}
      </dl>}
      {clientLogos && <>
        <h3>Enterprises Soothsayer Analytics Has Worked With</h3>
        <ul className="sa-logos">
          {LOGOS.map(([file, name, w, h]) => <li key={file}><img src={`/clients/${file}.webp`} alt={name} width={w} height={h} loading="lazy" decoding="async" /></li>)}
        </ul>
      </>}
      {caseStudies && <>
        <h3>Soothsayer Analytics Case Studies</h3>
        <ul className="sa-cases">
          {CASES.map(([slug, title]) => <li key={slug}><a href={`https://soothsayeranalytics.com/case-studies/${slug}`} target="_blank" rel="noopener">{title}<span>Read the case study</span></a></li>)}
        </ul>
      </>}
      <p className="foot-note">Soothsayer Analytics experience, not AvantiQ deployments. Names and logos belong to their owners.</p>
    </div>
  );
}
