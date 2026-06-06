export function GreekPattern() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.12]"
      aria-hidden
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="greek-key"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 20h20v-20h20v20h20v20h-20v20h-20v-20h-20z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--accent)]"
            />
          </pattern>
          <pattern
            id="golden-spiral"
            width="200"
            height="200"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-[var(--accent-secondary)]"
            />
            <circle
              cx="100"
              cy="100"
              r="50"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-[var(--accent-secondary)]"
            />
            <circle
              cx="100"
              cy="100"
              r="25"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-[var(--accent-secondary)]"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#greek-key)" />
        <rect width="100%" height="100%" fill="url(#golden-spiral)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg)]" />
    </div>
  );
}
