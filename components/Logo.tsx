// Official brand mark: the real logo supplied by David (public/logo.png).
// Always rendered with object-fit: contain — never stretched or cropped.
export function Logo({ size = 44, withWordmark = true }: { size?: number; withWordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt="The Official Darax Free JAMB Prep logo"
        width={size}
        height={size}
        style={{ width: size, height: size, objectFit: 'contain', borderRadius: 10, flexShrink: 0 }}
      />
      {withWordmark && (
        <span className="leading-tight whitespace-nowrap">
          <span className="block font-extrabold tracking-tight text-ink text-[13px] sm:text-[15px]">Official Darax</span>
          <span className="block text-[9px] tracking-[0.14em] text-accent/80 font-semibold sm:text-[11px] sm:tracking-[0.18em]">FREE JAMB PREP</span>
        </span>
      )}
    </span>
  );
}

export function VerifiedBadge({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Official Darax verified" role="img">
      <circle cx="12" cy="12" r="11" fill="#006633" />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
