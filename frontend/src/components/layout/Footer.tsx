import { Link } from 'react-router-dom';
import { tools } from '../../tools';

const productLinks = [
  { label: 'Nexora', href: 'https://nexoratas.vercel.app/' },
  { label: 'FraudMatrix', href: 'https://fraudmatrix.vercel.app/' },
  { label: 'ChurnMatrix', href: 'https://churnmatrix.vercel.app/' },
];

function MailIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function GitHubIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.05 3.24 1.45.1-.73.39-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function LinkedInIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.24h2.95v9.51ZM6.45 7.94a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.81H15.8v-4.63c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.71H9.55V9.24h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 3 0 3.55 1.97 3.55 4.53v5.2Z" /></svg>;
}

function LocationIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" /></svg>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main footer-main-wide">
        <div className="footer-brand-block">
          <Link to="/" className="footer-logo-link" aria-label="NOVA PDF home">
            <img src="/images/nova-pdf-logo.png" alt="NOVA PDF" className="footer-logo" />
          </Link>
          <p>Free PDF tools for everyday document tasks. Simple workflows, clear results.</p>
        </div>

        <div className="footer-column">
          <h3>PDF TOOLS</h3>
          {tools.slice(0, 3).map((tool) => <Link key={tool.slug} to={`/tools/${tool.slug}`}>{tool.title}</Link>)}
        </div>

        <div className="footer-column footer-more-tools-column">
          <h3>MORE TOOLS</h3>
          <div className="footer-tools-grid">
            {tools.slice(3).map((tool) => <Link key={tool.slug} to={`/tools/${tool.slug}`}>{tool.title}</Link>)}
          </div>
        </div>

        <div className="footer-column">
          <h3>QUICK LINKS</h3>
          <span className="footer-products-label">Our Products</span>
          {productLinks.map((product) => <a key={product.label} href={product.href} target="_blank" rel="noopener noreferrer">{product.label}</a>)}
          <span>Enterprise RAG AI Assistant</span>
          <span>Recommendation System</span>
          <span>Time-Series Forecasting Platform</span>
          <span>MLOps Automated Training &amp; Deployment Pipeline</span>
        </div>

        <div className="footer-column">
          <h3>OUR PROMISE</h3>
          <span>Free to use</span>
          <span>No paid APIs</span>
          <span>Privacy-conscious workflow</span>
        </div>


        <div className="footer-column footer-connect-column">
          <h3>CONNECT</h3>
          <a className="footer-contact-link" href="mailto:annu.speaks@outlook.com" aria-label="Email annu.speaks@outlook.com">
            <MailIcon /><span>annu.speaks@outlook.com</span>
          </a>
          <span className="footer-contact-link"><LocationIcon /><span>India</span></span>
          <div className="footer-social-links" aria-label="Social profiles">
            <a href="https://github.com/annnuspeaks" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><GitHubIcon /></a>
            <a href="https://www.linkedin.com/in/annuspeaks/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Nexora. All rights reserved. TAS Communication Services | Anurag Shukla</span>
        <span>Simple tools. Clear workflow. Your files, handled carefully.</span>
      </div>
    </footer>
  );
}
