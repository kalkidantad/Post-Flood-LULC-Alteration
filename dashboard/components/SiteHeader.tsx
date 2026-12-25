"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DashboardConfig } from "@/lib/types";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/area-statistics", label: "Area statistics" },
  { href: "/xai", label: "Explainable AI" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

interface SiteHeaderProps {
  config: DashboardConfig;
}

export default function SiteHeader({ config }: SiteHeaderProps) {
  const pathname = usePathname();
  const brand = config.brand ?? "TerraTrace";

  return (
    <header className="sticky top-0 z-50 bg-black/90 px-6 py-4 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-6">
        <Link
          href="/"
          className="text-lg font-bold tracking-wide text-white transition hover:text-accent"
        >
          {brand}
        </Link>
        <nav>
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}