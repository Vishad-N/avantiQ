import Link from 'next/link';
import Logo from './Logo';
import { DemoButton } from './Demo';

export default function Footer() {
  return (
    <footer className="on-dark">
      <div className="wrap">
        <div className="cols">
          <div>
            <Link className="logo-link" href="/" aria-label="AvantiQ home"><Logo /></Link>
            <p>AI agent applications, built around your business.</p>
            <p><a href="https://soothsayeranalytics.com/" target="_blank" rel="noopener">Built by Soothsayer Analytics</a></p>
          </div>
          <div><h2>Platform</h2><ul><li><Link href="/#agents">How it works</Link></li><li><Link href="/trust">Trust and governance</Link></li><li><Link href="/technology">Technology</Link></li></ul></div>
          <div><h2>Explore</h2><ul><li><Link href="/#applications">Solutions</Link></li><li><Link href="/faq">FAQ</Link></li><li><Link href="/about">About</Link></li></ul></div>
          <div><h2>Contact</h2><ul><li><DemoButton className="linkish">Book a walkthrough</DemoButton></li><li><Link href="/privacy">Privacy</Link></li><li><Link href="/terms">Terms</Link></li></ul></div>
        </div>
        <p className="legal">© 2026 Soothsayer Analytics. All rights reserved.</p>
      </div>
    </footer>
  );
}
