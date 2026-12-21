import { AboutIcon, HomeIcon, WorkIcon } from "../ui/Icons";
import { safeDecodeURIComponent } from "../lib/url";

export const TAB_ITEMS = Object.freeze([
  { id: "home", href: "/", label: "Home", Icon: HomeIcon },
  { id: "about", href: "/about", label: "About", Icon: AboutIcon },
  { id: "jobs", href: "/jobs", label: "Jobs", Icon: WorkIcon },
]);

export const TAB_ROUTES = new Set(TAB_ITEMS.map((item) => item.href));

export function getHeaderTitle(pathname) {
  if (!pathname || pathname === "/") {
    return "";
  }

  if (pathname === "/contact") {
    return "Contact";
  }

  return safeDecodeURIComponent(pathname.replace(/^\//, ""));
}
