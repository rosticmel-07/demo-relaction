export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M6 17a10 10 0 0 1 20 0" />
        <path d="M3 17h26" />
        <path d="M8 22h16" />
        <path d="M12.5 27h7" />
      </svg>
      <span className="font-display text-[1.75rem] font-bold uppercase leading-none tracking-wide">Плесо</span>
    </span>
  );
}
