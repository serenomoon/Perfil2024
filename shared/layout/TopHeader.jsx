"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { TAB_ITEMS, TAB_ROUTES, getHeaderTitle } from "../config/navigation";
import { BackIcon, ContactIcon } from "../ui/Icons";
import { AmbientMusicButton } from "../ui/AmbientMusicButton";
import { Logo } from "../ui/Logo";

function DesktopNavPills({ pathname }) {
  return (
    <nav
      aria-label="Navegación principal"
      className="hidden md:flex items-center overflow-hidden rounded-full divide-x divide-white/20 bg-forest-dark/40 border border-white/20 backdrop-blur-sm transition-colors"
    >
      {TAB_ITEMS.map(({ href, label, Icon }, index) => {
        const isActive = pathname === href;
        const isFirst = index === 0;
        const isLast = index === TAB_ITEMS.length - 1;

        const cornerClasses = isFirst
          ? "rounded-l-full"
          : isLast
            ? "rounded-r-full"
            : "rounded-none";

        const stateClasses = isActive
          ? "bg-parchment/95 text-forest"
          : "text-white/90 hover:text-white hover:bg-white/15";

        return (
          <Link
            key={href}
            href={href}
            className={`inline-flex items-center gap-2 px-5 py-2 text-sm font-medium transition-colors ${cornerClasses} ${stateClasses}`}
          >
            <Icon size={16} color="currentColor" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function TopHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const isTabRoute = TAB_ROUTES.has(pathname);
  const isContactRoute = pathname === "/contact";
  const showMainHeader = isTabRoute || isContactRoute;

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const title = showMainHeader ? "" : getHeaderTitle(pathname);

  return (
    <header className="fixed top-1.5 sm:top-2 inset-x-1.5 sm:inset-x-2 z-50 h-16 rounded-t-[20px] sm:rounded-t-[26px] bg-gradient-to-b from-forest-dark/65 via-forest-dark/25 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
        {showMainHeader ? (
          <Link href="/" className="group flex items-center shrink-0">
            <Logo textClassName="text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] group-hover:text-mostaza" />
          </Link>
        ) : (
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center justify-center rounded-full p-2 text-white hover:text-mostaza bg-forest-dark/40 border border-white/25 backdrop-blur-sm transition-colors shrink-0"
              aria-label="Volver"
            >
              <BackIcon size={20} color="currentColor" />
            </button>
            <h1 className="truncate text-lg sm:text-xl font-merriweather font-semibold tracking-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
              {title}
            </h1>
          </div>
        )}

        <DesktopNavPills pathname={pathname} />

        <div className="flex items-center gap-2 shrink-0">
          {showMainHeader && (
            <>
              <Link
                href="/contact"
                className={`hidden md:inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm transition-colors ${
                  isContactRoute
                    ? "bg-rojito text-white ring-2 ring-mostaza/80"
                    : "bg-salmon hover:bg-rojito text-white"
                }`}
              >
                <ContactIcon size={16} color="currentColor" />
                <span>Contacto</span>
              </Link>

              <Link
                href="/contact"
                className={`md:hidden inline-flex items-center justify-center rounded-full p-2 transition-colors border backdrop-blur-sm ${
                  isContactRoute
                    ? "text-mostaza bg-salmon border-mostaza/60"
                    : "text-white hover:text-mostaza bg-forest-dark/40 border-white/25"
                }`}
                aria-label="Contacto"
              >
                <ContactIcon size={22} color="currentColor" />
              </Link>
            </>
          )}

          <AmbientMusicButton />
        </div>
      </div>
    </header>
  );
}
