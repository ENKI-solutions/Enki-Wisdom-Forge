export default function Constellation({ points, connections, opacity = 0.09, color = "white" }: {
  points: [number, number][];
  connections: [number, number][];
  opacity?: number;
  color?: string;
}) {
  return (
    <svg
      className="absolute top-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      overflow="visible"
      style={{ opacity, height: '600px' }}
    >
      {connections.map(([a, b], i) => (
        <line
          key={i}
          x1={`${points[a][0]}%`}
          y1={`${points[a][1]}%`}
          x2={`${points[b][0]}%`}
          y2={`${points[b][1]}%`}
          stroke={color}
          strokeWidth="0.6"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {points.map(([x, y], i) => (
        <circle
          key={i}
          cx={`${x}%`}
          cy={`${y}%`}
          r="1.8"
          fill={color}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
