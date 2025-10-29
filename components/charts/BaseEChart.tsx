"use client";

import { useEffect, useMemo, useRef } from "react";
import * as echarts from "echarts";

export type BaseEChartProps = {
  option: echarts.EChartsOption;
  className?: string;
  height?: number | string;
  ariaLabel?: string;
};

export const BaseEChart = ({ option, className, height = 360, ariaLabel }: BaseEChartProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.EChartsType | null>(null);

  const normalizedStyle = useMemo(() => {
    const h = typeof height === "number" ? `${height}px` : height;
    return { height: h } as React.CSSProperties;
  }, [height]);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = echarts.init(containerRef.current, undefined, { renderer: "canvas" });
    chartRef.current = chart;
    chart.setOption(option, true);

    const ro = new ResizeObserver(() => {
      chart.resize();
    });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;
    chartRef.current.setOption(option, true);
  }, [option]);

  return (
    <div
      ref={containerRef}
      style={normalizedStyle}
      className={className}
      role="img"
      aria-label={ariaLabel || "chart"}
      tabIndex={0}
    />
  );
};


