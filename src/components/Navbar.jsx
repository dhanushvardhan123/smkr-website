import { useState } from "react";
import { navLinks } from "../data/navLinks";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null); // which dropdown is open
  const [mobileOpen, setMobileOpen] = useState(false); // hamburger menu

  const toggleMenu = (label) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo">
          <img
            src="https://devstaffopz.com/wp-content/uploads/2026/10/SMKRLogo.png"
            alt="SMKR Consultancy Logo"
          />
        </a>

        <button
          className="navbar__toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

        <nav className={`navbar__menu ${mobileOpen ? "navbar__menu--open" : ""}`}>
          <ul>
            {navLinks.map((item) => (
              <li
                key={item.label}
                className="navbar__item"
                onMouseEnter={() => item.children && setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                {item.children ? (
                  <>
                    <button
                      className="navbar__link"
                      onClick={() => toggleMenu(item.label)}
                    >
                      {item.label} <span className="chev">▾</span>
                    </button>

                    {openMenu === item.label && (
                      <div className="dropdown">
                        {item.children.map((c) => (
                          <a key={c.title} href={c.link} className="dropdown__item">
                            <span className="dropdown__icon">{c.icon}</span>
                            <span>
                              <strong>{c.title} ↗</strong>
                              <small>{c.desc}</small>
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a href={item.link} className="navbar__link">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <a href="mailto:reachus@smkr.in" className="btn-talk">
            Let's Talk <span className="arrow-box">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}