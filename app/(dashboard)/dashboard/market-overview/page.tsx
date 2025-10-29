"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateMultiLine, generateSymbols, generateTimePoints } from "@/lib/fakeData";

export default function MarketOverviewPage() {
  const n = 60;
  const syms = generateSymbols(4);
  const times = generateTimePoints(n);
  const series = generateMultiLine(syms, n);

  const option: any = {
    tooltip: { trigger: "axis" },
    legend: { top: 0 },
    grid: { left: 40, right: 20, top: 40, bottom: 30 },
    xAxis: { type: "time", data: times },
    yAxis: { type: "value" },
    series: series.map((s) => ({ type: "line", name: s.key, data: s.data, smooth: true, showSymbol: false })),
  };

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Market Overview</h1>
      <p className="text-sm text-zinc-600">Comparaison multi-cryptos (multi-line).</p>
      <BaseEChart option={option} ariaLabel="Multi-line market overview" />
    </section>
  );
}


