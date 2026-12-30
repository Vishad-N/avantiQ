import Link from 'next/link';
import Logo from './Logo';
import { DemoButton } from './Demo';
import { LINKS } from '@/lib/confirm';

const Out = ({ href, children }) => <a href={href} target="_blank" rel="noopener">{children}</a>;

export default function Footer() {
  return (
    <footer className="on-dark">
      <div className="wrap">
        <div className="cols">
          <div>
            <Link className="logo-link" href="/" aria-label="AvantiQ home"><Logo /></Link>
            <p className="brandline">AvantiQ. Build. Govern. Scale.</p>
            <p>An enterprise agentic AI platform developed by Soothsayer Analytics, enabling organizations to build, govern and scale business-specific AI applications.</p>
          </div>
          <div><h2>Platform</h2><ul><li><Link href="/#agents">How It Works</Link></li><li><Link href="/#platform">Platform Capabilities</Link></li><li><Link href="/technology">Technology</Link></li><li><Link href="/trust">Trust and Governance</Link></li></ul></div>
          <div><h2>Explore</h2><ul><li><Link href="/solutions">Solutions</Link></li><li><Link href="/#why-avantiq">Why AvantiQ?</Link></li><li><Link href="/#engagement-models">Engagement Models</Link></li><li><Link href="/faq">FAQs</Link></li></ul></div>
          <div><h2>Company</h2><ul><li><Link href="/about">About Soothsayer</Link></li><li><Out href={LINKS.contact}>Contact Us</Out></li><li><DemoButton className="linkish">Request a Demo</DemoButton></li><li><Out href={LINKS.linkedin}>LinkedIn</Out></li></ul></div>
        </div>
        <div className="legal">
          <p>© 2027 Soothsayer Analytics. All rights reserved.</p>
          <ul><li><a href={LINKS.privacy}>Privacy Policy</a></li><li><a href={LINKS.terms}>Terms of Use</a></li></ul>
        </div>
      </div>
    </footer>
  );
}
