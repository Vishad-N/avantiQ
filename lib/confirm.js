/* Everything the client marked "keep hidden until confirmed" (review tracker, 28 December 2026).
   Set a value to true only after the person in "Confirm with" has confirmed it. */
export const CONFIRMED = {
  credibility: false,        // AVQ-024, AVQ-071: since 2014, 75+ clients, 100+ deployments (Marketing / sales)
  clientLogos: false,        // AVQ-072: logo permissions (Platform / marketing). Files are kept outside this repository: add the permitted ones to public/clients
  caseStudies: false,        // AVQ-072: case study claims
  licensingFaqs: false,      // AVQ-075: licensing and deployment answers (Marketing / sales)
  dealership: false,         // AVQ-039: Dealership Intelligence section (Product, Nagaraju)
  reusable: false,           // AVQ-058: reusable capabilities list (Product / engineering)
  dataFlow: false,           // AVQ-062, AVQ-064: data-flow diagram and Azure hosting arrangements (Platform)
  legalPages: false,         // AVQ-066: Soothsayer Privacy Policy and Terms cover AvantiQ (Legal / web)
  countryField: true,        // AVQ-080: country or region, shown (asked for on 30 Dec 2026)
};

export const LINKS = {
  contact: 'https://soothsayeranalytics.com/contact',
  linkedin: 'https://www.linkedin.com/company/soothsayer-analytics/',
  privacy: CONFIRMED.legalPages ? 'https://soothsayeranalytics.com/privacy-policy' : '/privacy/',
  terms: CONFIRMED.legalPages ? 'https://soothsayeranalytics.com/terms-conditions' : '/terms/',
};
