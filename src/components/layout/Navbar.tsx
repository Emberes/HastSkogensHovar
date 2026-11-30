// src/components/layout/Navbar.tsx
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useIsAdmin } from "../../lib/auth";
import { ROUTES, type RoutePath } from "../../routes";

export const Navbar: React.FC = () => {

    const [isOpen, setIsOpen] = React.useState(false);
    const handleToggle = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    // On the admin pages, the menu stays within admin (/about -> /admin/about).
    const isAdmin = useIsAdmin();
    const { pathname } = useLocation();
    const inAdmin = isAdmin && (pathname === "/admin" || pathname.startsWith("/admin/"));
    const linkTo = (path: RoutePath) => {
      const route = ROUTES.find((r) => r.path === path);
      return inAdmin && route && "adminPath" in route ? route.adminPath : path;
    };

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
          <NavLink
            to={linkTo("/")}
            className={({ isActive }) =>
              isActive
                ? "app__nav-link app__nav-link--active"
                : "app__nav-link"
            }
            onClick={closeMenu}

          >
            Startsida
          </NavLink>

          <NavLink
            to={linkTo("/about")}
            className={({ isActive }) =>
              isActive
                ? "app__nav-link app__nav-link--active"
                : "app__nav-link"
            }
            onClick={closeMenu}

          >
            Om mig
          </NavLink>

          <NavLink
            to={linkTo("/priser")}
            className={({ isActive }) =>
              isActive
                ? "app__nav-link app__nav-link--active"
                : "app__nav-link"
            }
            onClick={closeMenu}

          >
            Priser
          </NavLink>

          <NavLink
            to={linkTo("/visit")}
            className={({ isActive }) =>
              isActive
                ? "app__nav-link app__nav-link--active"
                : "app__nav-link"
            }
            onClick={closeMenu}

          >
            Inför besöket
          </NavLink>

          <NavLink
            to={linkTo("/nyheter")}
            className={({ isActive }) =>
              isActive
                ? "app__nav-link app__nav-link--active"
                : "app__nav-link"
            }
            onClick={closeMenu}

          >
            Nyheter
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
