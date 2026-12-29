const waveEdge = "M0,48 C240,84 480,84 720,52 C960,20 1200,16 1440,44";

export default function WaveDivider({ className = "", fill = "#F4F8FB", beam = false }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-8 w-full md:h-16 ${className}`} aria-hidden="true" focusable="false">
      {beam && (
        <defs>
          <linearGradient id="wave-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#80b8d0" />
            <stop offset="50%" stopColor="#e8a838" />
            <stop offset="100%" stopColor="#80b8d0" />
          </linearGradient>
        </defs>
      )}
      <path fill={fill} d={`${waveEdge} L1440,80 L0,80 Z`} />
      {beam && (
        <>
          <path d={waveEdge} fill="none" stroke="rgba(128, 184, 208, 0.35)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          <path
            d={waveEdge}
            pathLength="100"
            fill="none"
            stroke="url(#wave-beam-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="wave-beam-stroke"
          />
        </>
      )}
    </svg>
  );
}
