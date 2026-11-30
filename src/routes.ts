// Every public route in the site. App.tsx must render a page for each path
// (TypeScript checks this), and /admin lists them. Pages with an `adminPath`
// are also shown at that address when Nelly is logged in; `editable` pages have
// something to change there.
export const ROUTES = [
  { path: "/", label: "Startsida", inMenu: true, adminPath: "/admin/home" },
  { path: "/about", label: "Om mig", inMenu: true, adminPath: "/admin/about" },
  { path: "/priser", label: "Priser", inMenu: true, adminPath: "/admin/priser", editable: true },
  { path: "/visit", label: "Inför besöket", inMenu: true, adminPath: "/admin/visit" },
  { path: "/nyheter", label: "Nyheter och uppdateringar", inMenu: true, adminPath: "/admin/nyheter", editable: true },
  { path: "/login", label: "Logga in", inMenu: false },
  { path: "/admin", label: "Admin", inMenu: false },
] as const;

export type RoutePath = (typeof ROUTES)[number]["path"];
