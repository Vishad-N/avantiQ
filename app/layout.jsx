import { Inter, Outfit } from 'next/font/google';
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
  title: { default: 'AvantiQ | Build, govern and operate multi-agent AI systems', template: '%s | AvantiQ' },
  description: 'AvantiQ is the reusable foundation your developers use to build, govern and operate business applications powered by multiple AI agents.',
};
export const viewport = { themeColor: '#28574F' };

/* runs before paint so reveal and the saved motion choice do not flash */
const boot = "document.documentElement.classList.add('js');try{if(localStorage.getItem('aq-motion')==='off')document.documentElement.dataset.motion='off'}catch(e){}";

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
      </body>
    </html>
  );
}
