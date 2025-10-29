"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateHistogram } from "@/lib/fakeData";

export default function ReturnsDistributionPage() {
  const { edges, counts } = generateHistogram(400);

  const labels = edges.map((e) => `${(e * 100).toFixed(1)}%`);

  const option = {
    tooltip: {},
    grid: { left: 40, right: 20, top: 20, bottom: 40 },
    xAxis: { type: "category", data: labels, name: "ΔP%" },
    yAxis: { type: "value", name: "Count" },
    series: [{ type: "bar", name: "Frequency", data: counts }],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Returns Distribution</h1>
      <p className="text-sm text-zinc-600">Histogramme des rendements simulés.</p>
      <BaseEChart option={option} ariaLabel="Histogram of returns" />
    </section>
  );
}


