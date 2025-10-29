"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateOHLC, generateTimePoints, movingAverage } from "@/lib/fakeData";

export default function PriceTimeSeriesPage() {
  const n = 60;
  const times = generateTimePoints(n);
  const ohlc = generateOHLC(n, 100, 2);
  const closes = ohlc.map((d) => d[1]);
  const ma5 = movingAverage(closes, 5);
  const ma12 = movingAverage(closes, 12);

  const option: any = {
    tooltip: { trigger: "axis" },
    legend: { data: ["OHLC", "MA5", "MA12"], top: 0 },
    grid: { left: 40, right: 20, top: 40, bottom: 30 },
    xAxis: { type: "time", data: times },
    yAxis: { type: "value", scale: true },
    series: [
      { type: "candlestick", name: "OHLC", data: ohlc },
      { type: "line", name: "MA5", data: ma5, smooth: true, showSymbol: false },
      { type: "line", name: "MA12", data: ma12, smooth: true, showSymbol: false },
    ],
  };

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Price Time Series</h1>
      <p className="text-sm text-zinc-600">Évolution du prix (OHLC) + moyennes mobiles.</p>
      <BaseEChart option={option} ariaLabel="Candlestick with MAs" />
    </section>
  );
}


