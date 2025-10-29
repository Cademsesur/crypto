"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateWeekHourHeatmap } from "@/lib/fakeData";

export default function ActivityHeatmapPage() {
  const data = generateWeekHourHeatmap();
  const hours = Array.from({ length: 24 }, (_, i) => `${i}h`);
  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const option = {
    tooltip: { position: "top" },
    grid: { left: 60, right: 20, top: 20, bottom: 40 },
    xAxis: { type: "category", data: hours, splitArea: { show: true } },
    yAxis: { type: "category", data: days, splitArea: { show: true } },
    visualMap: { min: 0, max: 100, calculable: true, orient: "horizontal", left: "center", bottom: 0 },
    series: [{ type: "heatmap", data, emphasis: { itemStyle: { shadowBlur: 10, shadowColor: "rgba(0,0,0,0.3)" } } }],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Activity Heatmap</h1>
      <p className="text-sm text-zinc-600">Heatmap horaire/journalière (données simulées).</p>
      <BaseEChart option={option} ariaLabel="Activity heatmap" />
    </section>
  );
}


