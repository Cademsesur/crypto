"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateTimePoints, generateVolume } from "@/lib/fakeData";

export default function TradingVolumePage() {
  const n = 48;
  const times = generateTimePoints(n, Date.now() - n * 60 * 60_000, 60 * 60_000);
  const volume = generateVolume(n, 3000);

  const option = {
    tooltip: { trigger: "axis" },
    grid: { left: 40, right: 20, top: 20, bottom: 30 },
    xAxis: { type: "time", data: times },
    yAxis: { type: "value" },
    series: [
      { type: "bar", name: "Volume", data: volume, itemStyle: { color: "#60a5fa" } },
    ],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Trading Volume</h1>
      <p className="text-sm text-zinc-600">Volume de trading (agrégé par heure).</p>
      <BaseEChart option={option} ariaLabel="Trading volume bars" />
    </section>
  );
}


