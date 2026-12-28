export const dynamic = 'force-static';

/* privacy and terms are holding pages marked noindex, so they are left out */
export default function sitemap() {
  return ['/', '/solutions/', '/technology/', '/trust/', '/about/', '/faq/'].map(path => ({ url: `https://avantiq.ai${path}` }));
}
