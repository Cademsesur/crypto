"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";

export default function MarketIndexPage() {
  const value = Math.round(-100 + Math.random() * 200);
  const option = {
    tooltip: { formatter: "{a} <br/>{b}: {c}" },
    series: [
      {
        name: "Market Index",
        type: "gauge",
        min: -100,
        max: 100,
        detail: { formatter: "{value}" },
        data: [{ value, name: "Sentiment" }],
      },
    ],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Market Index</h1>
      <p className="text-sm text-zinc-600">Jauge d’indice global simulé (-100 à +100).</p>
      <BaseEChart option={option} ariaLabel="Market index gauge" />
    </section>
  );
}


