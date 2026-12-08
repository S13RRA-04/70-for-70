import { cn } from "@/lib/utils";

/**
 * Decorative ROOTS mark: a young tree above a ground line, its roots
 * spreading and interlacing below. Pure SVG in the ROOTS accent, so it needs
 * no photography and scales cleanly. Always aria-hidden.
 */
export function RootsMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" focusable="false" className={cn("text-roots", className)}>
      {/* canopy */}
      <circle cx="120" cy="62" r="34" fill="currentColor" opacity="0.18" />
      <circle cx="96" cy="78" r="22" fill="currentColor" opacity="0.14" />
      <circle cx="146" cy="80" r="24" fill="currentColor" opacity="0.14" />
      {/* trunk and branches */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 128V64" strokeWidth="7" />
        <path d="M120 96 98 76M120 86l22-18M120 108l18-14" strokeWidth="4" />
      </g>
      {/* ground */}
      <path d="M30 128h180" stroke="var(--color-roots-dark)" strokeWidth="3" strokeLinecap="round" />
      {/* roots: spreading, branching, and reconnecting */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M120 128c0 22-6 38-26 52s-30 26-34 42" strokeWidth="5" />
        <path d="M120 128c0 22 6 38 26 52s30 26 34 42" strokeWidth="5" />
        <path d="M120 128v86" strokeWidth="5" />
        <path d="M120 150c-16 4-34 2-52 14M120 150c16 4 34 2 52 14" strokeWidth="3" />
        <path d="M94 180c10 10 16 20 26 22s16-12 26-22" strokeWidth="3" opacity="0.8" />
        <path d="M68 164c-10 8-16 18-34 24M172 164c10 8 16 18 34 24" strokeWidth="2.5" opacity="0.7" />
        <path d="M60 222c20-8 40-8 60-8s40 0 60 8" strokeWidth="2.5" opacity="0.6" />
      </g>
      {/* nodes where roots meet */}
      <g fill="var(--color-roots-dark)">
        <circle cx="120" cy="150" r="4" />
        <circle cx="94" cy="180" r="3.5" />
        <circle cx="146" cy="180" r="3.5" />
        <circle cx="120" cy="202" r="3.5" />
      </g>
    </svg>
  );
}
