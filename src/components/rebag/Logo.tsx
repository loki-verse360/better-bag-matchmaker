export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" className="fill-secondary" />
      <path d="M13 16h14l-1.4 14.2a2 2 0 0 1-2 1.8h-7.2a2 2 0 0 1-2-1.8L13 16Z" className="fill-primary-bright" />
      <path d="M16.5 16v-2a3.5 3.5 0 0 1 7 0v2" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-secondary-foreground" />
      <path d="M20 29c-3-1.6-3.6-5.4-.6-8.2 2.4 1.3 4.4 4.6.6 8.2Z" className="fill-leaf-soft" />
    </svg>
  );
}
