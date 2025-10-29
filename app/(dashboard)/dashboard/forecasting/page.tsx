"use client";

import { BaseEChart } from "@/components/charts/BaseEChart";
import { generateLineSeries, generateTimePoints, splitForecast } from "@/lib/fakeData";

export default function ForecastingPage() {
  const n = 72;
  const times = generateTimePoints(n, Date.now() - n * 60 * 60_000, 60 * 60_000);
  const actual = generateLineSeries(n, 100, 1.4);
  const { forecast } = splitForecast(actual, 24);
  const futureTimes = generateTimePoints(24, times[times.length - 1] + 60 * 60_000, 60 * 60_000);

  const option = {
    tooltip: { trigger: "axis" },
    legend: { top: 0 },
    grid: { left: 40, right: 20, top: 40, bottom: 30 },
    xAxis: { type: "time" },
    yAxis: { type: "value" },
    series: [
      { type: "line", name: "Actual", data: times.map((t, i) => [t, actual[i]]), showSymbol: false },
      { type: "line", name: "Forecast", data: futureTimes.map((t, i) => [t, forecast[i]]), lineStyle: { type: "dashed" }, showSymbol: false },
    ],
  } as const;

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-semibold tracking-tight">Forecasting</h1>
      <p className="text-sm text-zinc-600">Prévision (ligne pointillée) vs valeurs observées.</p>
      <BaseEChart option={option} ariaLabel="Forecast line" />
    </section>
  );
}


