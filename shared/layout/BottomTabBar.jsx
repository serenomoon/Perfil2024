"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TAB_ITEMS } from "../config/navigation";
import { useLanguage } from "../i18n/LanguageContext";

export function BottomTabBar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <nav
      aria-label={t.nav.ariaLabel}
      className="md:hidden fixed bottom-1.5 inset-x-1.5 z-50 h-16 rounded-b-[20px] bg-parchment/95 backdrop-blur-md border-t border-forest/15 shadow-ghibli"
    >
      <div className="flex h-full w-full items-center justify-around px-2">
        {TAB_ITEMS.map(({ id, href, label, Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className="flex flex-1 items-center justify-center h-full"
            >
              <span
                className={`flex flex-col items-center justify-center gap-0.5 text-xs transition-colors ${
                  isActive
                    ? "bg-mostaza/25 rounded-full px-3 py-1 text-salmon font-semibold"
                    : "px-3 py-1 text-forest/70 hover:text-forest font-medium"
                }`}
              >
                <Icon size={20} color="currentColor" />
                <span>{t.nav.tabs[id] ?? label}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
