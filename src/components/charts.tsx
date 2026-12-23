"use client";

export function BarChart({ data, height = 130 }: { data: { label: string; value: number }[]; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const bw = 100 / data.length;
  return (
    <svg viewBox={`0 0 100 ${height}`} className="w-full" preserveAspectRatio="none" style={{ height }}>
      {data.map((d, i) => {
        const h = Math.max(2, (d.value / max) * (height - 34));
        const x = i * bw + bw * 0.22;
        return (
          <g key={i}>
            <rect x={x} y={height - 22 - h} width={bw * 0.56} height={h} rx={1.6} fill={d.value > 0 ? "#111111" : "#e5e5e5"} />
            <text x={i * bw + bw / 2} y={height - 8} textAnchor="middle" fontSize={4.4} fill="#a3a3a3">{d.label}</text>
            {d.value > 0 && (
              <text x={i * bw + bw / 2} y={height - 26 - h} textAnchor="middle" fontSize={4.2} fill="#525252">{d.value}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function LineChart({ values, height = 110 }: { values: number[]; height?: number }) {
  const max = Math.max(1, ...values);
  const n = values.length;
  const pts = values.map((v, i) => [n === 1 ? 50 : (i / (n - 1)) * 96 + 2, height - 14 - (v / max) * (height - 26)] as const);
  const line = pts.map((p) => p.join(",")).join(" ");
  const area = `2,${height - 14} ${line} 98,${height - 14}`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 100 ${height}`} className="w-full" preserveAspectRatio="none" style={{ height }}>
      <polygon points={area} fill="#f5f5f5" />
      <polyline points={line} fill="none" stroke="#111111" strokeWidth={1.4} strokeLinejoin="round" strokeLinecap="round" />
      {last && <circle cx={last[0]} cy={last[1]} r={2} fill="#111111" />}
      <line x1={2} y1={height - 14} x2={98} y2={height - 14} stroke="#e5e5e5" strokeWidth={0.6} />
    </svg>
  );
}

export function MiniBars({ values, className }: { values: number[]; className?: string }) {
  const max = Math.max(1, ...values);
  return (
    <div className={`flex items-end gap-0.5 ${className ?? ""}`}>
      {values.map((v, i) => (
        <div key={i} className="w-1.5 rounded-sm bg-neutral-900" style={{ height: `${Math.max(8, (v / max) * 100)}%`, opacity: v ? 1 : 0.15 }} />
      ))}
    </div>
  );
}
