"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generatePie, generateSymbols } from "@/lib/fakeData";

export default function DominancePage() {
  const syms = generateSymbols(5);
  const data = generatePie(syms);

  const option = {
    tooltip: { trigger: "item" },
    legend: { top: 0 },
    series: [
      {
        name: "Dominance",
        type: "pie",
        radius: ["30%", "70%"],
        avoidLabelOverlap: true,
        itemStyle: { borderRadius: 6, borderColor: "#fff", borderWidth: 1 },
        label: { show: true, formatter: "{b}: {d}%" },
        data,
      },
    ],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Dominance</h1>
      <p className="text-sm text-zinc-600">Répartition du volume par crypto (données simulées).</p>
      <BaseEChart option={option} ariaLabel="Dominance pie" />
    </section>
  );
}


