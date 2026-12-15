import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  as: Heading = "h2",
  face = "brush",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** "dark" for a section on an ink/black background — swaps text colors so eyebrow/title/description stay readable. */
  tone?: "light" | "dark";
  className?: string;
  /** Render as the page's real <h1> for the topmost heading on a page — every other instance should stay the default <h2>. */
  as?: "h1" | "h2";
  /** Face for an h1 — "stage" swaps 22 Brush for the clean 22 STAGE Solid face (see PageHero's `face`). h2s are always Anton. */
  face?: "brush" | "stage";
}) {
  const isDark = tone === "dark";
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "label-caps mb-3",
            isDark ? "property-eyebrow-dark" : "property-eyebrow",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          "text-balance uppercase",
          // A page's H1 gets the hero scale + worn print in the 22 Brush face;
          // section titles stay Anton on the section step.
          Heading !== "h1"
            ? "font-display text-section leading-none"
            : face === "stage"
              ? "font-stage text-[clamp(36px,4.7vw,66px)] leading-[1.02]"
              : "text-worn font-brand text-[clamp(44px,6vw,84px)] leading-[0.95]",
          isDark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed sm:text-lg",
            isDark ? "text-mist" : "text-[#3e4247]",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
