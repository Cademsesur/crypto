"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateLineSeries, generateTimePoints } from "@/lib/fakeData";

export default function VolatilityPage() {
  const n = 72;
  const times = generateTimePoints(n, Date.now() - n * 30 * 60_000, 30 * 60_000);
  const close = generateLineSeries(n, 100, 1.5);
  // Fake rolling stddev from abs of diff
  const vol = close.map((v, i) => (i === 0 ? 0 : Math.abs(v - close[i - 1])));

  const option = {
    tooltip: { trigger: "axis" },
    grid: { left: 40, right: 20, top: 20, bottom: 30 },
    xAxis: { type: "time", data: times },
    yAxis: { type: "value", name: "σ" },
    series: [
      { type: "line", name: "Volatility", data: vol, smooth: true, showSymbol: false },
    ],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Volatility</h1>
      <p className="text-sm text-zinc-600">Volatilité glissante approximée.</p>
      <BaseEChart option={option} ariaLabel="Volatility line" />
    </section>
  );
}


