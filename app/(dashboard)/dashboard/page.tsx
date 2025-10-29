import Link from "next/link";

const features = [
  { href: "/dashboard/price-time-series", title: "Price Time Series", desc: "Évolution du prix dans le temps (Line/Candlestick)." },
  { href: "/dashboard/trading-volume", title: "Trading Volume", desc: "Volume de trading par unité de temps (Bar/Area)." },
  { href: "/dashboard/volatility", title: "Volatility", desc: "Volatilité glissante sur le temps." },
  { href: "/dashboard/order-book-depth", title: "Order Book Depth", desc: "Profondeur du carnet d’ordres (Bids vs Asks)." },
  { href: "/dashboard/market-overview", title: "Market Overview", desc: "Comparaison multi-cryptos (Multi-line)." },
  { href: "/dashboard/correlations", title: "Correlations", desc: "Heatmap de corrélation entre cryptos." },
  { href: "/dashboard/returns-distribution", title: "Returns Distribution", desc: "Distribution des variations de prix (Histogram/KDE)." },
  { href: "/dashboard/market-index", title: "Market Index", desc: "Indice global du marché (Gauge/KPI)." },
  { href: "/dashboard/price-vs-volume", title: "Price vs Volume", desc: "Relation variation prix vs volume (Scatter)." },
  { href: "/dashboard/activity-heatmap", title: "Activity Heatmap", desc: "Heatmap horaire/journalière d’activité." },
  { href: "/dashboard/dominance", title: "Dominance", desc: "Indice de dominance par crypto (Pie/Stacked)." },
  { href: "/dashboard/forecasting", title: "Forecasting", desc: "Prévision du prix (ARIMA/Prophet/LSTM)." },
];

export default function DashboardHome() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Accédez aux visualisations définies dans le PRD.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className="group rounded-xl border border-zinc-200 bg-white p-4 transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-medium">{f.title}</h2>
              <span className="text-xs text-zinc-500 group-hover:text-zinc-700">
                Ouvrir →
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-600">{f.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}


