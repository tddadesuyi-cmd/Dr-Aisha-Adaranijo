export default function ResearchBackdrop() {
  return (
    <svg
      className="absolute inset-0 h-full w-full text-navy/10"
      aria-hidden="true"
      viewBox="0 0 400 500"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="1">
        <path d="M0 120 L400 60" />
        <path d="M0 220 L400 160" />
        <path d="M0 320 L400 260" />
        <path d="M0 420 L400 360" />
        <path d="M120 0 L60 500" />
        <path d="M220 0 L160 500" />
        <path d="M320 0 L260 500" />
      </g>
      <g fill="currentColor">
        <circle cx="120" cy="120" r="4" />
        <circle cx="220" cy="60" r="3" />
        <circle cx="320" cy="220" r="5" />
        <circle cx="60" cy="320" r="3" />
        <circle cx="160" cy="420" r="4" />
        <circle cx="260" cy="160" r="3" />
      </g>
      <g stroke="currentColor" strokeWidth="1">
        <path d="M120 120 C 170 80, 190 90, 220 60" />
        <path d="M120 120 C 200 160, 260 180, 320 220" />
        <path d="M220 60 C 240 120, 250 140, 260 160" />
        <path d="M60 320 C 100 360, 130 400, 160 420" />
      </g>
      <path d="M40 460 Q 100 400, 200 440 T 360 420" stroke="currentColor" strokeWidth="1.5" />
      <path d="M40 470 Q 100 410, 200 450 T 360 430" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
