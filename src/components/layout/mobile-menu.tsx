"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DONATE_LINK } from "@/lib/constants";
import { isNavGroup, type NavEntry, type NavLink } from "@/types/content";
import { cn } from "@/lib/utils";
import { PILLAR_TEXT, getOrgPillar, navSections, pillarEyebrow, type MissionPillar } from "@/lib/pillars";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  navLinks: NavEntry[];
  pathname: string;
  /** The hamburger button that opens this menu — focus returns there on close. */
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

/**
 * A real overlay drawer (not the old push-down inline panel) so the menu
 * reads as a distinct layer above the page, with proper dialog semantics —
 * focus trap, Escape-to-close, and focus return to the trigger button.
 */
export function MobileMenu({ open, onClose, navLinks, pathname, triggerRef }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Mount-then-animate / delay-unmount so the drawer can slide in and out
  // instead of popping. `rendered` controls whether the portal exists at
  // all; `visible` controls the transitioned classes. Mirroring `open` into
  // these synchronously during render (not inside an effect) is the pattern
  // this codebase already uses for this exact kind of derived state — see
  // Header's pathname-change handling just below. Only the genuinely
  // deferred parts (the next-frame flip to `visible`, and the delayed
  // unmount) belong in an effect.
  //
  // The drawer is mounted whenever `open` is true, so opening never depends
  // on a state update landing first. (The previous version mirrored `open`
  // into a `rendered` state during render; in production that update was
  // dropped, so tapping the menu button locked page scroll but never showed
  // the drawer.) `mounted` keeps it in the DOM through the 300ms slide-out
  // after `open` turns false.
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const rendered = open || mounted;

  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => {
        setMounted(true);
        setVisible(true);
      });
      return () => cancelAnimationFrame(raf);
    }
    const raf = requestAnimationFrame(() => setVisible(false));
    const timeout = setTimeout(() => setMounted(false), 300);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable?.[0]?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!rendered) return null;

  // Org menu: plain links other than "/resources" and "/crisis", which get
  // dedicated CTA treatment at the bottom (matching the desktop header) —
  // otherwise both would render twice. Empty with the pillar nav.
  const orgFlatLinks = navLinks
    .filter((entry): entry is NavLink => !isNavGroup(entry))
    .filter((link) => link.href !== "/resources" && link.href !== "/crisis");

  // Portaled to document.body — the trigger button lives inside <header>,
  // which has backdrop-blur. backdrop-filter establishes a new containing
  // block for fixed-position descendants (same category as
  // transform/filter/will-change), so without the portal this drawer's
  // "fixed inset-0" was sized against the header's own small bounding box
  // instead of the viewport, rendering as an unusable sliver.
  return createPortal(
    <div className="fixed inset-0 z-50 xl:hidden">
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        className={cn(
          "absolute inset-0 bg-anchor/60 transition-opacity duration-300 ease-out",
          visible ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        id="mobile-nav-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-off-white shadow-xl transition-transform duration-300 ease-out",
          visible ? "translate-x-0" : "translate-x-full",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col px-4 py-4 sm:px-6">
          <>
              {orgFlatLinks.length > 0 && (
                <ul className="mb-5 flex flex-col gap-1">
                  {orgFlatLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block rounded-sm px-3 py-3 text-base font-medium uppercase tracking-wide text-charcoal hover:bg-sand-light",
                          link.nested && "ml-4 rounded-none border-l-2 border-line py-2.5 pl-4 text-sm",
                          pathname === link.href && "text-bronze",
                        )}
                        aria-current={pathname === link.href ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {navLinks.filter(isNavGroup).map((group, i) => (
                <MobileNavGroup
                  key={group.label}
                  label={group.label}
                  pillar={group.pillar}
                  links={group.children}
                  pathname={pathname}
                  className={i > 0 || orgFlatLinks.length > 0 ? "mt-5 border-t border-ink/10 pt-5" : undefined}
                />
              ))}
              <div className="mt-auto flex flex-col gap-2 border-t border-ink/10 pt-3">
                <Link
                  href="/resources"
                  className="block rounded-sm bg-bronze-text px-3 py-3 text-center text-base font-semibold uppercase tracking-wide text-off-white hover:bg-bronze-dark"
                >
                  Find Support
                </Link>
                <Link
                  href="/crisis"
                  className="block rounded-sm bg-signal px-3 py-3 text-center text-base font-semibold uppercase tracking-wide text-off-white hover:bg-signal-dark"
                >
                  Get Help Now
                </Link>
                {!pathname.startsWith("/voices/talent") && (
                <Link
                  href={DONATE_LINK.href}
                  className="block rounded-sm border-2 border-navy bg-white px-3 py-3 text-center text-base font-semibold uppercase tracking-wide text-navy hover:bg-paper"
                >
                  Donate
                </Link>
                )}
                <Link
                  href="/volunteer"
                  className="block rounded-sm border-2 border-olive bg-white px-3 py-3 text-center text-base font-semibold uppercase tracking-wide text-olive hover:bg-paper"
                >
                  Volunteer
                </Link>
              </div>
          </>
        </nav>
      </div>
    </div>,
    document.body,
  );
}

function MobileNavGroup({
  label,
  pillar,
  links,
  pathname,
  className,
}: {
  label: string;
  /** Org pillar groups show their "01 · Connection" eyebrow above the label. */
  pillar?: MissionPillar;
  links: NavLink[];
  pathname: string;
  className?: string;
}) {
  const orgPillar = pillar ? getOrgPillar(pillar) : null;
  return (
    <div className={className}>
      {orgPillar && (
        <p className={cn("px-3 text-[11px] font-bold uppercase tracking-[0.2em]", PILLAR_TEXT[orgPillar.id])}>
          {pillarEyebrow(orgPillar)}
        </p>
      )}
      <p className="px-3 text-xs font-bold uppercase tracking-[0.2em] text-charcoal-light">{label}</p>
      {navSections(links).map((part) => (
        <div key={part.section ?? "main"}>
          {part.section && (
            <p className="mt-3 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-light">{part.section}</p>
          )}
          <ul className="mt-2 flex flex-col gap-1">
            {part.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "block rounded-sm px-3 py-3 text-base font-medium uppercase tracking-wide text-charcoal hover:bg-sand-light",
                    pathname === link.href && "text-bronze",
                  )}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
