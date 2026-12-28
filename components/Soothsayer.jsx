/* Soothsayer Analytics' experience, as published on soothsayeranalytics.com (read 28 December 2026).
   AvantiQ is Soothsayer's product. Change these only when that site changes. */
const STATS = [['2014', 'working with enterprises since'], ['75+', 'global clients'], ['100+', 'AI solutions deployed']];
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
  return (
    <div className="sa">
      <dl className="sa-stats">
        {STATS.map(([value, label], i) => <div key={label} className="rv" style={{ '--i': i }}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <h3>Enterprises Soothsayer Analytics has worked with</h3>
      <ul className="sa-logos">
        {LOGOS.map(([file, name, w, h]) => <li key={file}><img src={`/clients/${file}.webp`} alt={name} width={w} height={h} loading="lazy" decoding="async" /></li>)}
      </ul>
      <h3>Soothsayer Analytics case studies</h3>
      <ul className="sa-cases">
        {CASES.map(([slug, title]) => <li key={slug}><a href={`https://soothsayeranalytics.com/case-studies/${slug}`} target="_blank" rel="noopener">{title}<span>Read the case study</span></a></li>)}
      </ul>
      <p className="foot-note">AvantiQ is a Soothsayer Analytics product. Names and logos belong to their owners.</p>
    </div>
  );
}
