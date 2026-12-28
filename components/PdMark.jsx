// Pierson Digital mark (logo sheet no. 18): two rings with stems, reading "pd".
// Drawn in currentColor, so it's white on dark backgrounds and black on light.
export default function PdMark({ size = 36, title = "Pierson Digital", className = "pd-mark" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}
      fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="butt">
      <circle cx="36" cy="50" r="15" />
      <path d="M21 50 V92" />
      <circle cx="68" cy="50" r="15" />
      <path d="M83 50 V8" />
    </svg>
  );
}
