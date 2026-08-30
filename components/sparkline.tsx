export function Sparkline({ values, color = '#2563eb' }: { values: number[]; color?: string }) {
  const min = Math.min(...values),
    max = Math.max(...values);
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${44 - ((v - min) / (max - min || 1)) * 36}`)
    .join(' ');
  return (
    <svg viewBox="0 0 100 48" preserveAspectRatio="none" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx="100"
        cy={44 - ((values.at(-1)! - min) / (max - min || 1)) * 36}
        r="2.5"
        fill={color}
      />
    </svg>
  );
}
