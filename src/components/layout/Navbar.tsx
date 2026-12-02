// src/components/layout/Navbar.tsx
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useIsAdmin } from "../../lib/auth";
import { ROUTES } from "../../routes";

export const Navbar: React.FC = () => {

    const [isOpen, setIsOpen] = React.useState(false);
    const handleToggle = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    // On the admin pages, the menu stays within admin (/about -> /admin/about).
    const isAdmin = useIsAdmin();
    const { pathname } = useLocation();
    const inAdmin = isAdmin && (pathname === "/admin" || pathname.startsWith("/admin/"));

  return (
    <header className="site-header">
      <nav className="app__nav">
        <div className="app__nav-logo">Hästskogens Hovar</div>

        <button className="app__nav-toggle" onClick={handleToggle} aria-label={isOpen ? "Stäng meny" : "Öppna meny"} aria-expanded={isOpen}>
            <span className="app__nav-toggle-bar" />
            <span className="app__nav-toggle-bar" />
            <span className="app__nav-toggle-bar" />
        </button>


        {/* <div className="app__nav-links"> */}
        <div
          className={
            isOpen
              ? "app__nav-links app__nav-links--open"
              : "app__nav-links"
          }
        >
          {ROUTES.filter((r) => r.inMenu).map((r) => (
            <NavLink
              key={r.path}
              to={inAdmin ? r.adminPath : r.path}
              className={({ isActive }) =>
                isActive ? "app__nav-link app__nav-link--active" : "app__nav-link"
              }
              onClick={closeMenu}
            >
              {"menuLabel" in r ? r.menuLabel : r.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
