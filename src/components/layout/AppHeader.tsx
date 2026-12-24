import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { useState } from "react";
import { MobileMenu } from "./MobileMenu";

const LINKS = [
  { label: "Directorio", to: "/directorio" },
  { label: "Comparativa", to: "/ranking-apps-fichaje" },
  { label: "Plantillas", to: "/plantillas" },
  { label: "Blog", to: "/blog" },
];

export function Wordmark() {
  return (
    <span className="fe-wordmark">
      Fichaje<span>Empresas.es</span>
    </span>
  );
}

export function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fe-chrome fe-header">
      <div className="fe-header-inner">
        <Link to="/" aria-label="FichajeEmpresas.es, inicio">
          <Wordmark />
        </Link>
        <nav className="fe-nav" aria-label="Principal">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="fe-menu-button" aria-label="Abrir menú" onClick={() => setMenuOpen(true)}>
          <Menu className="h-5 w-5" />
        </button>
        <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}
