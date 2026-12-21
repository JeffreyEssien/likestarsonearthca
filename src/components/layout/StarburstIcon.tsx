export function StarburstIcon({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="3.5" fill="currentColor" />
      <path
        d="M18 3v7M18 26v7M3 18h7M26 18h7M7.4 7.4l5 5M23.6 23.6l5 5M28.6 7.4l-5 5M12.4 23.6l-5 5M12.2 4.1l2.7 6.4M21.1 25.5l2.7 6.4M31.9 12.2l-6.4 2.7M10.5 21.1l-6.4 2.7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const OUTER_RING = [
  [120, 14], [155, 20], [185, 36], [208, 60], [222, 90], [226, 120],
  [222, 150], [208, 180], [185, 204], [155, 220], [120, 226], [85, 220],
  [55, 204], [32, 180], [18, 150], [14, 120], [18, 90], [32, 60],
  [55, 36], [85, 20],
];

const INNER_RING = [
  [120, 34], [147, 39], [171, 52], [190, 71], [202, 95], [206, 120],
  [202, 145], [190, 169], [171, 188], [147, 201], [120, 206], [93, 201],
  [69, 188], [50, 169], [38, 145], [34, 120], [38, 95], [50, 71],
  [69, 52], [93, 39],
];

export function HalftoneRing({
  className = "w-64 h-64",
  halfOnly = false,
}: {
  className?: string;
  halfOnly?: boolean;
}) {
  const outer = halfOnly ? OUTER_RING.slice(0, 11) : OUTER_RING;
  const inner = halfOnly ? INNER_RING.slice(0, 11) : INNER_RING;

  return (
    <svg className={className} viewBox="0 0 240 240" fill="currentColor" aria-hidden="true">
      {outer.map(([cx, cy], i) => (
        <circle key={`o-${i}`} cx={cx} cy={cy} r={halfOnly ? 5 : 3.5} />
      ))}
      {inner.map(([cx, cy], i) => (
        <circle key={`i-${i}`} cx={cx} cy={cy} r={halfOnly ? 3.5 : 2.5} />
      ))}
    </svg>
  );
}
