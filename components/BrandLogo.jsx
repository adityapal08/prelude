export default function BrandLogo({ className = "h-9 w-auto", showSubtitle = false }) {
  return (
    <span data-no-magnify="true" className="inline-flex items-center gap-3 group select-none">
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Minimalist monochrome pick contour */}
        <path
          d="M22 3.5C32.5 3.5 39.5 10.2 38.2 20.4C37.1 29.3 29.2 38.4 22 40.8C14.8 38.4 6.9 29.3 5.8 20.4C4.5 10.2 11.5 3.5 22 3.5Z"
          stroke="#F3F1EF"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          fill="#171717"
          className="transition-transform duration-500 origin-center group-hover:scale-105"
        />
        {/* Soundhole ring */}
        <circle
          cx="22"
          cy="20"
          r="7.2"
          stroke="#888888"
          strokeWidth="1.1"
        />
        {/* Fine strings with one restrained crimson thread */}
        <line x1="19" y1="8.5" x2="19" y2="32.5" stroke="#F3F1EF" strokeWidth="0.9" strokeOpacity="0.55" />
        <line x1="22" y1="6.5" x2="22" y2="35" stroke="#B5122A" strokeWidth="1.35" />
        <line x1="25" y1="8.5" x2="25" y2="32.5" stroke="#F3F1EF" strokeWidth="0.9" strokeOpacity="0.55" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-display text-lg sm:text-xl font-extrabold tracking-[0.24em] text-offwhite">
          PRELUDE
        </span>
        {showSubtitle && (
          <span className="font-mono text-[10px] tracking-[0.28em] text-muted uppercase mt-1">
            Guitar Institute
          </span>
        )}
      </span>
    </span>
  );
}
