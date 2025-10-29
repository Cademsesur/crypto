"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateScatter } from "@/lib/fakeData";

export default function PriceVsVolumePage() {
  const data = generateScatter(160);

  const option = {
    tooltip: { trigger: "item" },
    grid: { left: 48, right: 20, top: 20, bottom: 40 },
    xAxis: { type: "value", name: "ΔP%" },
    yAxis: { type: "value", name: "Volume" },
    series: [
      { type: "scatter", data, symbolSize: (val: any) => 6 + Math.min(20, (val[1] as number) / 1000) },
    ],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Price vs Volume</h1>
      <p className="text-sm text-zinc-600">Relation variation du prix vs volume (scatter).</p>
      <BaseEChart option={option} ariaLabel="Price vs volume scatter" />
    </section>
  );
}


