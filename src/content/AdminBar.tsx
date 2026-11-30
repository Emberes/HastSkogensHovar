import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logOut, useIsAdmin } from "../lib/auth";
import { ROUTES } from "../routes";
import { useUnpublished } from "./drafts";

// Strip at the top of the admin pages (/admin and /admin/<page>) while Nelly
// is logged in. Never shown on public routes.
export const AdminBar: React.FC = () => {
  const isAdmin = useIsAdmin();
  const unpublished = Object.values(useUnpublished()).reduce((a, b) => a + b, 0);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (!isAdmin || !(pathname === "/admin" || pathname.startsWith("/admin/"))) return null;

  // On /admin/<page>, link to the same page as customers see it.
  const route = ROUTES.find((r) => "adminPath" in r && r.adminPath === pathname);
  const publicPath = route?.path;
  const editable = route !== undefined && "editable" in route;

  return (
    <div className="admin-bar" role="region" aria-label="Admin">
      <span>
        <strong>Admin</strong>
        {editable && " · Här kan du ändra innehållet"}
        {unpublished > 0 && ` · ${unpublished} ej publicerade`}
      </span>
      {pathname !== "/admin" && <Link to="/admin">Alla sidor</Link>}
      {publicPath && <Link to={publicPath}>Visa publik sida</Link>}
      <button
        type="button"
        onClick={() => {
          logOut();
          navigate("/login", { replace: true });
        }}
      >
        Logga ut
      </button>
    </div>
  );
};
