import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Start here", href: "#studio-route" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Enquire", href: "#enquire" }
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };

    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 701px)");
    document.addEventListener("click", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    desktopQuery.addEventListener("change", closeOnDesktop);

    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      desktopQuery.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${menuOpen ? " menu-open" : ""}`} ref={headerRef}>
      <a className="wordmark" href="#home" aria-label="ActivStudios home">
        <span className="wordmark-mark" aria-hidden="true">A</span>
        <span>ActivStudios<span className="wordmark-period">.</span></span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
        ref={toggleRef}
      >
        <span />
        <span />
      </button>

      <nav className="main-nav" id="site-navigation" aria-label="Main navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="header-link" href="#enquire">
        Let's talk <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
