import Link from "next/link";

const pages = [["/about","About"],["/projects","Projects"],["/skills","Skills"],["/experience","Experience"],["/contact","Contact"]] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p className="footer-name">Abdul Rafay.</p>
        <div className="footer-grid">
          <div className="footer-column"><span className="mono-label" style={{color:"var(--act)"}}>rafay.os / system online</span><p style={{maxWidth:520,color:"var(--mu)",lineHeight:1.65}}>Odoo Techno-Functional Consultant, full-stack developer and AI builder connecting business processes with software that works in the real world.</p></div>
          <nav className="footer-column" aria-label="Footer pages"><span className="mono-label">Pages</span>{pages.map(([href,label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
          <div className="footer-column"><span className="mono-label">Connect</span><a href="mailto:rafay16031@gmail.com">Email</a><a href="https://github.com/AbdulRafay031" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/abdul-rafay-a6569b3a7" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/Abdul-Rafay-Odoo-Techno-Functional-Consultant.pdf" download>Odoo CV ↓</a><a href="/Abdul-Rafay-Resume.pdf" download>MERN CV ↓</a></div>
        </div>
        <div className="footer-bottom mono-label"><span>© 2026 Abdul Rafay</span><span>Karachi, Pakistan · press ⌘K anywhere</span></div>
      </div>
    </footer>
  );
}
