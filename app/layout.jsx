import { Inter, Outfit } from 'next/font/google';
import Script from 'next/script';
import { DemoProvider } from '@/components/Demo';
import { Effects, Nav } from '@/components/Chrome';
import Footer from '@/components/Footer';
import './base.css';
import './sections.css';
import './screens.css';
import './pages.css';
import './mobile.css';

const outfit = Outfit({ subsets: ['latin'], weight: ['600'], variable: '--font-outfit', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-inter', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://avantiq.ai'),
  title: { default: 'AvantiQ | Enterprise Agentic AI Platform', template: '%s | AvantiQ' },
  description: 'A reusable multi-agent platform to build, govern and scale enterprise AI applications with your business knowledge, systems and workflows.',
  /* './' resolves to each page's own address */
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: 'AvantiQ', locale: 'en_US', url: './' },
  twitter: { card: 'summary_large_image' },
  /* the Vercel preview is staging: keep it out of search results. The SiteGround build is indexable. */
  robots: process.env.VERCEL ? { index: false, follow: false } : undefined,
};
export const viewport = { themeColor: '#28574F' };

/* runs before paint so reveal and the saved motion choice do not flash */
const boot = "document.documentElement.classList.add('js');try{if(localStorage.getItem('aq-motion')==='off')document.documentElement.dataset.motion='off'}catch(e){}";

/* Google Analytics 4. Off until the build is given an ID: NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX */
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <DemoProvider>
          <Effects />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </DemoProvider>
        {gaId && <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}')`}</Script>
        </>}
      </body>
    </html>
  );
}
