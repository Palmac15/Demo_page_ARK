import { useState } from "react";
import { IconArrowUpRight, IconMenu2, IconX } from "@tabler/icons-react";

import { company, media, navLinks, sectionIds } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds, "inicio");

  return (
    <header className="header">
      <div className="wrap nav-inner">
        <a
          href="#inicio"
          className="brand"
          aria-label={`${company.name} - Inicio`}
          onClick={() => setMenuOpen(false)}
        >
          <img src={media.logo} alt="" />
          <span>
            <strong>{company.brand}</strong>
            <small>{company.brandLine}</small>
          </span>
        </a>
        <nav
          className={menuOpen ? "nav open" : "nav"}
          aria-label="Navegación principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              className={
                activeSection === link.href.slice(1) ? "active" : undefined
              }
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contacto">
          Solicita una cotización <IconArrowUpRight size={16} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <IconX /> : <IconMenu2 />}
        </button>
      </div>
    </header>
  );
}
