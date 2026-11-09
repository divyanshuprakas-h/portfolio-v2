export interface NavRoute {
  href: string;
  label: string;
  suffix?: string;
}

export const navRoutes: NavRoute[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/stack", label: "Stack" },
  { href: "/blog", label: "Notes", suffix: "↗" },
  { href: "/contact", label: "Contact" },
];

export function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
