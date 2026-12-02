// Every public route in the site. App.tsx must render a page for each path
// (TypeScript checks this), and /admin lists them. Pages with an `adminPath`
// are also shown at that address when Nelly is logged in; `editable` pages have
// something to change there. Pages with a `description` (the text shown in search
// results, at most about 155 characters) are indexed and listed in sitemap.xml;
// the others get noindex. The menu shows the pages in this order, with
// `menuLabel` when the label is too long.
export const ROUTES = [
  {
    path: "/",
    label: "Startsida",
    inMenu: true,
    adminPath: "/admin/home",
    title: "Hästskogens Hovar | Lugn och lyhörd hovvård",
    description:
      "Lugn och lyhörd hovvård där din häst står. Hästskogens Hovar kommer ut till ditt stall och anpassar arbetet efter just din häst.",
  },
  {
    path: "/priser",
    label: "Priser & bokning",
    inMenu: true,
    adminPath: "/admin/priser",
    editable: true,
    title: "Priser och bokning | Hästskogens Hovar",
    description:
      "Se priser för hovvård hos Hästskogens Hovar, hur du betalar och hur du bokar tid via sms eller mejl.",
  },
  {
    path: "/visit",
    label: "Inför besöket",
    inMenu: true,
    adminPath: "/admin/visit",
    title: "Inför besöket | Hästskogens Hovar",
    description:
      "Så förbereder du din häst inför hovvården och så går besöket till, från första mötet och bedömningen till råd om skötseln hemma.",
  },
  {
    path: "/nyheter",
    label: "Nyheter och uppdateringar",
    menuLabel: "Nyheter",
    inMenu: true,
    adminPath: "/admin/nyheter",
    editable: true,
    title: "Nyheter och uppdateringar | Hästskogens Hovar",
    description:
      "Nyheter och uppdateringar från Hästskogens Hovar, med bilder och berättelser från arbetet med hästar och hovar.",
  },
  {
    path: "/about",
    label: "Om mig",
    inMenu: true,
    adminPath: "/admin/about",
    title: "Om mig | Hästskogens Hovar",
    description:
      "Lär känna Nelly bakom Hästskogens Hovar, som studerar till Hovformsspecialist på SANHCP och brinner för friska hovar och hästar som mår bra.",
  },
  { path: "/login", label: "Logga in", inMenu: false, title: "Logga in | Hästskogens Hovar" },
  { path: "/admin", label: "Admin", inMenu: false, title: "Admin | Hästskogens Hovar" },
] as const;

export type RoutePath = (typeof ROUTES)[number]["path"];
