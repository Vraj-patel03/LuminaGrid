const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "hello@luminagrid.example";
const isHomeRoute = window.location.pathname === "/";
const homeHref = (href) => isHomeRoute ? href : `/${href}`;

const footerLinks = [
  { label: "Company", href: "/company" },
  { label: "Display solutions", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Engineering", href: homeHref("#engineering") },
  { label: "Project enquiries", href: homeHref("#estimate") },
  { label: "Sign in", href: "/login" },
  { label: "FAQs", href: homeHref("#faq") },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="wordmark wordmark--footer" href={homeHref("#home")} aria-label="LuminaGrid home">
            <span className="wordmark-name">lumina<span>grid</span></span>
            <span className="wordmark-tagline">DISPLAY ENGINEERING</span>
          </a>
          <p>LED display solutions, thoughtfully engineered for the spaces where people gather.</p>
        </div>
        <div className="footer-nav">
          <span className="footer-label">Explore</span>
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </div>
        <div className="footer-nav">
          <span className="footer-label">Start a conversation</span>
          <a href={homeHref("#estimate")}>Plan a display</a>
          <a href={homeHref("#contact")}>Contact our team</a>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <span className="footer-demo-note">Demo email · replace before launch</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} LuminaGrid. All rights reserved.</span>
        <span>Display engineering, made considered.</span>
      </div>
    </footer>
  );
}
