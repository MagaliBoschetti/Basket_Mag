export const HEADER_LINKS = [
  {
    path: "/",
    label: "Accueil",
  },
  {
    path: "/franchises",
    label: "Franchises",
  },
  {
    path: "/histoireNBA",
    label: "Histoire NBA",
  },
  {
    path: "/comprendrebasket",
    label: "Comprendre le basket",
  },
  {
    path: "/glossaire",
    label: "Glossaire",
  },
  {
    path: "/dashboard",
    label: "Dashboard",
    auth: "admin",
  },
  {
    path: "/profil",
    label: "Profil",
    auth: "user",
  },
];

export const DASHBOARD_LINKS = [
  {
    path: "/dashboard",
    label: "Dashboard",
    icon: "bi bi-graph-up-arrow",
  },
  {
    path: "/dashboard/articles",
    label: "Gestion articles",
    icon: "bi bi-card-list",
  },
  {
    path: "/dashboard/franchises",
    label: "Gestion franchises",
    icon: "bi bi-shield-fill",
  },
  {
    path: "/dashboard/users",
    label: "Gestion des membres",
    icon: "bi bi-people-fill",
  },
  {
    path: "/dashboard/glossaries",
    label: "Gestion du glossaire",
    icon: "bi bi-book-half",
  },
  {
    path: "/",
    label: "Site",
    icon: "bi bi-house-door-fill",
  },
];
