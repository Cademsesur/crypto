"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateOrderBookDepth } from "@/lib/fakeData";

export default function OrderBookDepthPage() {
  const { bids, asks } = generateOrderBookDepth(40, 100);

  const option: any = {
    tooltip: { trigger: "axis", axisPointer: { type: "cross" } },
    grid: { left: 40, right: 20, top: 20, bottom: 30 },
    xAxis: { type: "value", name: "Price" },
    yAxis: { type: "value", name: "Cum. Volume" },
    series: [
      { name: "Bids", type: "line", step: "end", areaStyle: {}, data: bids },
      { name: "Asks", type: "line", step: "end", areaStyle: {}, data: asks },
    ],
  };

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Order Book Depth</h1>
      <p className="text-sm text-zinc-600">Bids vs Asks cumulés.</p>
      <BaseEChart option={option} ariaLabel="Depth chart" />
    </section>
  );
}


