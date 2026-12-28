import { useEffect, useRef, useState } from "react";

const links = [
  ["#universite", "L’Université"],
  ["#formations", "Formations"],
  ["#admissions", "Admissions"],
  ["#campus", "Vie du campus"],
  ["#actualites", "Actualités"],
  ["#contact", "Contact"],
];

export function Logo({ light = false }: { light?: boolean }) {
  return <a href="#top" className={light ? "logo logo-light" : "logo"} aria-label="INEDIT Université — Accueil">
    <svg viewBox="0 0 40 40" className="logo-mark" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="10" fill={light ? "#1a2f57" : "var(--navy-900)"} />
      <path d="M13 27V13h4v10h6v4H13z" fill="var(--sun-500)" />
      <path d="M25 13v9a5 5 0 0 0 4 1v-8a3 3 0 0 1-4-2z" fill="#fff" opacity=".9" />
    </svg>
    <span className="logo-text"><strong>INEDIT</strong><small>Université</small></span>
  </a>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1025px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);
  return <header className="site-header" id="top" onKeyDown={(event) => {
    if (event.key === "Escape" && open) { setOpen(false); trigger.current?.focus(); }
  }}>
    <div className="container header-inner">
      <Logo />
      <nav className="main-nav" aria-label="Navigation principale">
        <ul>{links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
      </nav>
      <div className="header-actions">
        <a href="#connexion" className="link-login">Connexion</a>
        <a href="#admissions" className="btn btn-accent">Candidater</a>
        <button ref={trigger} type="button" className={open ? "burger is-open" : "burger"}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </div>
    <nav className="mobile-nav" id="mobile-nav" aria-label="Navigation mobile" hidden={!open}>
      <ul>
        {links.map(([href, label]) => <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>)}
        <li className="mobile-spaced"><a href="#connexion" onClick={() => setOpen(false)}>Connexion</a></li>
      </ul>
    </nav>
  </header>;
}
