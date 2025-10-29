"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateCorrelation, generateSymbols } from "@/lib/fakeData";

export default function CorrelationsPage() {
  const syms = generateSymbols(5);
  const mat = generateCorrelation(syms);

  const data = mat.flatMap((row, i) => row.map((v, j) => [j, i, Number(v.toFixed(2))]));

  const option: any = {
    tooltip: { position: "top" },
    grid: { left: 80, right: 20, top: 20, bottom: 40 },
    xAxis: { type: "category", data: syms, splitArea: { show: true } },
    yAxis: { type: "category", data: syms, splitArea: { show: true } },
    visualMap: {
      min: -1,
      max: 1,
      calculable: true,
      orient: "horizontal",
      left: "center",
      bottom: 0,
    },
    series: [
      {
        name: "Correlation",
        type: "heatmap",
        data,
        label: { show: true },
        emphasis: { itemStyle: { shadowBlur: 10, shadowColor: "rgba(0,0,0,0.3)" } },
      },
    ],
  };

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Correlations</h1>
      <p className="text-sm text-zinc-600">Heatmap des corrélations (fausses données).</p>
      <BaseEChart option={option} ariaLabel="Correlation heatmap" />
    </section>
  );
}


