const services = [
  { name: "Cybersecurity", color: "#9fd8c0" },
  { name: "Performance Management", color: "#a78bfa" },
  { name: "Technology Solutions", color: "#5b9bff" },
  { name: "Business Consulting", color: "#ffb86b" },
  { name: "Red Team Services", color: "#ff6b6b" },
  { name: "Yellow Team Services", color: "#ffeb00" },
];

const quickLinks = [
  { name: "Home", link: "#home" },
  { name: "Industries", link: "#" },
  { name: "Contact Us", link: "mailto:reachus@smkr.in" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <img
            src="https://devstaffopz.com/wp-content/uploads/2026/10/SMKRLogo.png"
            alt="SMKR Consultancy Logo"
          />
          <p>
            Empowering businesses with secure technology, strategic insights, and
            solutions built for sustainable growth.
          </p>
          <div className="socials">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">in</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">ig</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">f</a>
          </div>
        </div>

        <div>
          <h4>Our Services</h4>
          <ul className="footer__services">
            {services.map((s) => (
              <li key={s.name}>
                <span className="dot-bullet" style={{ background: s.color }} />
                {s.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul className="footer__links">
            {quickLinks.map((l) => (
              <li key={l.name}>
                <a href={l.link}>{l.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__connect">
          <h4>Let's Connect</h4>
          <p>Have a project in mind? We'd love to hear from you.</p>

          <a href="tel:+918296297657" className="contact-row">
            <span className="small-box">↗</span>
            <span>
              <small>Call us</small>
              <strong>+91-829 629 SMKR (7657)</strong>
            </span>
          </a>

          <a href="mailto:reachus@smkr.in" className="contact-row">
            <span className="small-box">@</span>
            <span>
              <small>Email us</small>
              <strong>reachus@smkr.in</strong>
            </span>
          </a>

          <a href="mailto:reachus@smkr.in" className="card__btn footer__cta">
            <span>Start a conversation</span>
            <span className="arrow-box">↗</span>
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2026 SMKR Consulting. All rights reserved.</p>
        <div>
          <a href="#home">Privacy Policy</a>
          <a href="#home">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}