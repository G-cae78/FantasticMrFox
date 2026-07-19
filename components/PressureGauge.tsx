type PressureGaugeProps = {
  className?: string;
  psi?: string;
};

/**
 * Signature visual: a hydraulic pressure gauge dial, swept to the
 * rated test pressure. Ticks are laid out across a 220 degree arc,
 * the way a real gauge face is printed.
 */
export default function PressureGauge({ className = "", psi = "10,000" }: PressureGaugeProps) {
  const ticks = Array.from({ length: 23 }, (_, i) => i);
  const startAngle = -110;
  const endAngle = 110;

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label={`Pressure gauge showing a rating of ${psi} PSI`}
    >
      <circle cx="160" cy="160" r="150" fill="#242D52" stroke="#4A5580" strokeWidth="3" />
      <circle cx="160" cy="160" r="132" fill="#1B2340" stroke="#4A5580" strokeWidth="1.5" />

      {ticks.map((i) => {
        const angle = startAngle + (i / (ticks.length - 1)) * (endAngle - startAngle);
        const rad = (angle * Math.PI) / 180;
        const isMajor = i % 2 === 0;
        const rOuter = 122;
        const rInner = isMajor ? 104 : 112;
        const x1 = 160 + rOuter * Math.sin(rad);
        const y1 = 160 - rOuter * Math.cos(rad);
        const x2 = 160 + rInner * Math.sin(rad);
        const y2 = 160 - rInner * Math.cos(rad);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={isMajor ? "#F2EEDD" : "#4A5580"}
            strokeWidth={isMajor ? 2 : 1}
          />
        );
      })}

      {/* Needle, swept via CSS to its resting position */}
      <g className="origin-[160px_160px] animate-[gauge-sweep_1.4s_ease-out_forwards]">
        <line x1="160" y1="160" x2="160" y2="60" stroke="#C9A227" strokeWidth="4" strokeLinecap="round" />
        <circle cx="160" cy="160" r="9" fill="#C9A227" />
        <circle cx="160" cy="160" r="4" fill="#1B2340" />
      </g>

      <text
        x="160"
        y="215"
        textAnchor="middle"
        className="font-mono"
        fill="#F2EEDD"
        fontSize="28"
        fontWeight="500"
      >
        {psi}
      </text>
      <text
        x="160"
        y="236"
        textAnchor="middle"
        className="font-display"
        fill="#C9A227"
        fontSize="11"
        letterSpacing="2"
      >
        PSI TESTED
      </text>
    </svg>
  );
}
