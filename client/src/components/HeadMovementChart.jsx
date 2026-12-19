/**
 * Disk head movement chart in textbook style.
 *
 *   x = cylinder (0 to maxCylinder, left to right)
 *   y = service order (top to bottom, one row per step)
 *
 * A red dashed line marks a return jump in C-SCAN or C-LOOK.
 * Adjust rowH to control the vertical spacing between steps.
 */
export default function HeadMovementChart({ steps, head, maxCylinder }) {
  if (!steps?.length) return null;

  const positions = [head, ...steps.map((s) => s.to)];
  const rows = positions.length;

  const W = 780;
  const padL = 34;   // Space for step numbers on the left
  const padR = 30;
  const padT = 36;   // Space for the cylinder axis at the top
  const padB = 28;
  const rowH = 30;   // Vertical spacing between steps
  const H = padT + (rows - 1) * rowH + padB;

  const x = (v) => padL + (v / maxCylinder) * (W - padL - padR);
  const y = (i) => padT + i * rowH;

  // Cylinder axis ticks: 0, one quarter, half, three quarters, max
  const step = maxCylinder / 4;
  const ticks = [0, 1, 2, 3, 4].map((i) =>
    i === 4 ? maxCylinder : Math.round(i * step)
  );

  return (
    <svg
      className="headchart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Disk head movement"
      style={{ width: '100%' }}
    >
      {/* Cylinder axis at the top */}
      {ticks.map((v) => (
        <g key={`t${v}`}>
          <line
            x1={x(v)}
            x2={x(v)}
            y1={padT - 14}
            y2={padT - 8}
            stroke="#9ca3af"
          />
          <text
            x={x(v)}
            y={padT - 20}
            fill="#6b7280"
            fontSize="11"
            textAnchor="middle"
          >
            {v}
          </text>
        </g>
      ))}

      {/* Horizontal grid lines for each step */}
      {positions.map((v, i) => (
        <line
          key={`g${i}`}
          x1={padL}
          x2={W - padR}
          y1={y(i)}
          y2={y(i)}
          stroke={i === 0 ? '#cbd5e1' : '#e8ecf1'}
          strokeWidth={i === 0 ? 1 : 0.7}
        />
      ))}

      {/* Step labels on the left: head, 1, 2, and so on */}
      {positions.map((v, i) => (
        <text
          key={`s${i}`}
          x={padL - 8}
          y={y(i) + 4}
          fill="#6b7280"
          fontSize="10"
          textAnchor="end"
        >
          {i === 0 ? 'head' : i}
        </text>
      ))}

      {/* Movement segments */}
      {steps.map((s, i) => (
        <line
          key={`l${i}`}
          x1={x(positions[i])}
          y1={y(i)}
          x2={x(s.to)}
          y2={y(i + 1)}
          stroke={s.jump ? '#dc2626' : '#2563eb'}
          strokeWidth={s.jump ? 2 : 2.5}
          strokeDasharray={s.jump ? '6 4' : undefined}
        />
      ))}

      {/* Points and cylinder labels */}
      {positions.map((v, i) => (
        <g key={`p${i}`}>
          <circle
            cx={x(v)}
            cy={y(i)}
            r={i === 0 ? 5 : 4}
            fill={i === 0 ? '#1f2937' : '#ffffff'}
            stroke={i === 0 ? '#1f2937' : '#2563eb'}
            strokeWidth="2"
          />
          {i > 0 && (
            <text
              x={x(v) + 8}
              y={y(i) + 4}
              fill="#1f2937"
              fontSize="10"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinejoin="round"
              paintOrder="stroke"
            >
              {v}
            </text>
          )}
        </g>
      ))}

      <text x={padL} y={H - 8} fill="#6b7280" fontSize="11">
        head {head} · cylinders left to right · service order top to bottom
      </text>
    </svg>
  );
}