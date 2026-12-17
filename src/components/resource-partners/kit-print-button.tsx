"use client";

import { Printer } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Prints the whole kit, or just one sheet: with `sheet`, the matching
 * [data-kit-sheet] is marked as the target and globals.css hides the others
 * for the duration of the print dialog.
 */
export function KitPrintButton({ sheet, label, className }: { sheet?: string; label: string; className?: string }) {
  function handlePrint() {
    const body = document.body;
    const target = sheet ? document.querySelector<HTMLElement>(`[data-kit-sheet="${sheet}"]`) : null;
    if (target) {
      target.setAttribute("data-kit-print-target", "");
      body.classList.add("kit-print-one");
    }
    const cleanup = () => {
      target?.removeAttribute("data-kit-print-target");
      body.classList.remove("kit-print-one");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
  }

  return (
    <button
      type="button"
      onClick={handlePrint}
      data-analytics-event="resource_kit_print"
      className={cn(
        "action-control inline-flex min-h-[44px] items-center gap-2 bg-navy px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-navy-hover",
        className,
      )}
    >
      <Printer size={16} aria-hidden />
      {label}
    </button>
  );
}
