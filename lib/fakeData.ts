export const generateTimePoints = (n: number, start: number = Date.now() - n * 60_000, stepMs: number = 60_000) => {
  const times: number[] = [];
  for (let i = 0; i < n; i += 1) times.push(start + i * stepMs);
  return times;
};

export const generateLineSeries = (n: number, startValue = 100, volatility = 1.2) => {
  let v = startValue;
  const data: number[] = [];
  for (let i = 0; i < n; i += 1) {
    v += (Math.random() - 0.5) * volatility;
    data.push(Number(v.toFixed(2)));
  }
  return data;
};

export const generateOHLC = (n: number, start = 100, volatility = 2) => {
  const data: [number, number, number, number][] = [];
  let last = start;
  for (let i = 0; i < n; i += 1) {
    const open = last;
    const change = (Math.random() - 0.5) * volatility;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * volatility;
    const low = Math.min(open, close) - Math.random() * volatility;
    data.push([
      Number(open.toFixed(2)),
      Number(close.toFixed(2)),
      Number(low.toFixed(2)),
      Number(high.toFixed(2)),
    ]);
    last = close;
  }
  return data;
};

export const generateVolume = (n: number, base = 1000) => Array.from({ length: n }, () => Math.round(base + Math.random() * base));

export const movingAverage = (arr: number[], window = 5) => {
  const out: number[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    if (i < window - 1) {
      out.push(NaN);
      continue;
    }
    let sum = 0;
    for (let j = 0; j < window; j += 1) sum += arr[i - j];
    out.push(Number((sum / window).toFixed(2)));
  }
  return out;
};

export const generateSymbols = (k = 3) => ["BTC", "ETH", "XRP", "DOGE", "SOL", "ADA"].slice(0, k);

export const generateMultiLine = (symbols: string[], n: number) => {
  const series = symbols.map((s, idx) => ({ key: s, data: generateLineSeries(n, 100 + idx * 10, 1.2 + idx * 0.4) }));
  return series;
};

export const generateCorrelation = (symbols: string[]) => {
  const size = symbols.length;
  const mat: number[][] = [];
  for (let i = 0; i < size; i += 1) {
    const row: number[] = [];
    for (let j = 0; j < size; j += 1) {
      if (i === j) row.push(1);
      else row.push(Number((0.2 + Math.random() * 0.6).toFixed(2)) * (Math.random() > 0.5 ? 1 : -1));
    }
    mat.push(row);
  }
  return mat;
};

export const generateHistogram = (n = 300) => {
  // Simulated returns ~ normal(0, 1%)
  const returns = Array.from({ length: n }, () => (Math.random() - 0.5) * 0.02);
  const bins = 20;
  const min = -0.03;
  const max = 0.03;
  const width = (max - min) / bins;
  const counts = Array.from({ length: bins }, () => 0);
  returns.forEach((r) => {
    let idx = Math.floor((r - min) / width);
    if (idx < 0) idx = 0;
    if (idx >= bins) idx = bins - 1;
    counts[idx] += 1;
  });
  const edges = Array.from({ length: bins }, (_, i) => Number((min + i * width).toFixed(4)));
  return { edges, counts };
};

export const generateScatter = (n = 120) => {
  return Array.from({ length: n }, () => [Number(((Math.random() - 0.5) * 10).toFixed(2)), Math.round(1000 + Math.random() * 8000)]);
};

export const generateOrderBookDepth = (n = 40, mid = 100) => {
  // symmetric around mid, accumulate volumes
  const pricesBid = Array.from({ length: n }, (_, i) => Number((mid - (n - i)).toFixed(2)));
  const pricesAsk = Array.from({ length: n }, (_, i) => Number((mid + (i + 1)).toFixed(2)));
  let accB = 0;
  const bids = pricesBid.map((p) => {
    accB += 5 + Math.random() * 20;
    return [p, Number(accB.toFixed(2))];
  });
  let accA = 0;
  const asks = pricesAsk.map((p) => {
    accA += 5 + Math.random() * 20;
    return [p, Number(accA.toFixed(2))];
  });
  return { bids, asks };
};

export const generateWeekHourHeatmap = () => {
  // 7 days x 24 hours
  const data: [number, number, number][] = [];
  for (let d = 0; d < 7; d += 1) {
    for (let h = 0; h < 24; h += 1) {
      const v = Math.round(10 + Math.random() * (h >= 8 && h <= 18 ? 90 : 40));
      data.push([h, d, v]);
    }
  }
  return data;
};

export const generatePie = (symbols: string[]) => symbols.map((s) => ({ name: s, value: Math.round(10 + Math.random() * 40) }));

export const splitForecast = (series: number[], future = 24) => {
  const last = series[series.length - 1] ?? 100;
  const forecast = Array.from({ length: future }, (_, i) => Number((last + i * 0.5 + (Math.random() - 0.5) * 1.2).toFixed(2)));
  return { forecast };
};


