export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="8" fill="#efba5a" />
      <path d="M7 10l4.5 12 4.5-9 4.5 9L25 10" fill="none" stroke="#193a5b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Full Wayfindr wordmark from wayfindr.io, gold on dark. */
export function Wordmark({ className }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}logo-yellow.svg`} alt="Wayfindr" className={className} />
}
