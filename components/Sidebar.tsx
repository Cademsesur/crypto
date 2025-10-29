"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

type NavItem = {
  href: string;
  label: string;
  ariaLabel: string;
};

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Overview", ariaLabel: "Overview" },
  { href: "/dashboard/price-time-series", label: "Price Time Series", ariaLabel: "Évolution du prix" },
  { href: "/dashboard/trading-volume", label: "Trading Volume", ariaLabel: "Volume de trading" },
  { href: "/dashboard/volatility", label: "Volatility", ariaLabel: "Volatilité" },
  { href: "/dashboard/order-book-depth", label: "Order Book", ariaLabel: "Profondeur du carnet" },
  { href: "/dashboard/market-overview", label: "Market Overview", ariaLabel: "Comparaison multi-cryptos" },
  { href: "/dashboard/correlations", label: "Correlations", ariaLabel: "Corrélation entre cryptos" },
  { href: "/dashboard/returns-distribution", label: "Returns Distribution", ariaLabel: "Distribution des variations" },
  { href: "/dashboard/market-index", label: "Market Index", ariaLabel: "Indice du marché" },
  { href: "/dashboard/price-vs-volume", label: "Price vs Volume", ariaLabel: "Volume vs Prix" },
  { href: "/dashboard/activity-heatmap", label: "Activity Heatmap", ariaLabel: "Heatmap d’activité" },
  { href: "/dashboard/dominance", label: "Dominance", ariaLabel: "Indice de dominance" },
  { href: "/dashboard/forecasting", label: "Forecasting", ariaLabel: "Prévision du prix" },
];

const getItemClasses = (isActive: boolean) => {
  if (isActive) {
    return "flex items-center rounded-md bg-zinc-200 px-3 py-2 text-sm font-medium text-zinc-900 outline-none ring-2 ring-zinc-400";
  }
  return "flex items-center rounded-md px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400";
};

export const Sidebar = () => {
  const pathname = usePathname();

  const activeMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    navItems.forEach((item) => {
      map[item.href] = pathname === item.href;
    });
    return map;
  }, [pathname]);

  return (
    <aside
      className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-zinc-200 bg-white/80 p-4 backdrop-blur md:block"
      aria-label="Sidebar navigation"
      tabIndex={0}
      onKeyDown={() => {}}
   >
      <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">Navigation</div>
      <nav className="flex flex-col gap-1" role="navigation">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.ariaLabel}
            className={getItemClasses(Boolean(activeMap[item.href]))}
          >
            <span className="truncate">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};


