export default function WaveDivider({ className = "", fill = "#F4F8FB" }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-8 w-full md:h-16 ${className}`} aria-hidden="true" focusable="false">
      <path fill={fill} d="M0,48 C240,84 480,84 720,52 C960,20 1200,16 1440,44 L1440,80 L0,80 Z" />
    </svg>
  );
}
