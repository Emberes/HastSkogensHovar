import React from "react";
import { Link, Navigate } from "react-router-dom";
import { useUnpublished } from "../content/drafts";
import { isLoggedIn } from "../lib/auth";
import { ROUTES } from "../routes";

export const AdminPage: React.FC = () => {
  const unpublished = useUnpublished();
  // Log-out lives in the admin bar at the top.
  if (!isLoggedIn()) return <Navigate to="/login" replace />;

  return (
    <section className="page page--admin">
      <meta name="robots" content="noindex, nofollow" />
      <h1>Admin</h1>

      <h2>Sidor på webbplatsen</h2>
      <p>Klicka på Priser för att ändra priserna, eller på Nyheter och uppdateringar för att skriva
        inlägg.</p>
      <ul className="admin-card admin-routes">
        {ROUTES.map((r) => {
          const adminPath = "adminPath" in r ? r.adminPath : undefined;
          const changed = adminPath !== undefined && unpublished[adminPath] > 0;
          return (
            <li key={r.path} className="admin-routes__item">
              <Link to={adminPath ?? r.path} className="admin-routes__link">
                {r.label}
              </Link>
              <code className="admin-routes__path">{adminPath ?? r.path}</code>
              <span
                className={
                  changed ? "admin-routes__tag admin-routes__tag--changed" : "admin-routes__tag"
                }
              >
                {changed ? "Ej publicerat" : r.inMenu ? "Live" : "Dold"}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default AdminPage;
