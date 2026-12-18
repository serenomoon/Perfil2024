"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { playRandomViewMasterClick } from "../shared/lib/viewMasterSound";

let lastVisitedPath = null;

function getRouteOrder(pathname) {
  if (pathname === "/") return 0;
  if (pathname === "/about") return 1;
  if (pathname === "/jobs") return 2;
  if (pathname === "/contact") return 3;
  return 2.5;
}

function resolveDirection(fromPath, toPath) {
  if (!fromPath || fromPath === toPath) return "right";
  return getRouteOrder(toPath) < getRouteOrder(fromPath) ? "left" : "right";
}

export default function Template({ children }) {
  const pathname = usePathname();
  const [navState, setNavState] = useState(() => ({
    pathname,
    direction: resolveDirection(lastVisitedPath, pathname),
  }));

  if (navState.pathname !== pathname) {
    setNavState({
      pathname,
      direction: resolveDirection(navState.pathname, pathname),
    });
  }

  useEffect(() => {
    if (lastVisitedPath !== null && lastVisitedPath !== pathname) {
      playRandomViewMasterClick();
    }
    lastVisitedPath = pathname;
  }, [pathname]);

  const slideClass =
    navState.direction === "left"
      ? "animate-viewmaster-slide-left"
      : "animate-viewmaster-slide-right";

  return (
    <div key={pathname} className="flex flex-1 flex-col w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="animate-viewmaster-shutter pointer-events-none fixed inset-0 z-30"
      />
      <div className={`${slideClass} flex flex-1 flex-col w-full`}>
        {children}
      </div>
    </div>
  );
}
