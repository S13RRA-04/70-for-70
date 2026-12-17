"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import type { QrMatrix } from "./qr-code";

const NAVY = "#121e3d";
const HELP = "#0a6aa6";
const MIST = "#c9d3e6";

export type KitGraphicKind = "social" | "signage";

const SIZES: Record<KitGraphicKind, { width: number; height: number }> = {
  social: { width: 1080, height: 1080 },
  signage: { width: 1920, height: 1080 },
};

/** next/font hashes family names; read the real one off the CSS variable. */
function fontFamily(variable: string, fallback: string) {
  const name = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return name ? `${name}, ${fallback}` : fallback;
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Greedy word wrap; returns the lines. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function drawQr(ctx: CanvasRenderingContext2D, qr: QrMatrix, x: number, y: number, box: number) {
  const pad = box * 0.06;
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(x, y, box, box, box * 0.04);
  ctx.fill();
  const cell = (box - pad * 2) / qr.size;
  ctx.fillStyle = NAVY;
  for (let row = 0; row < qr.size; row++) {
    for (let col = 0; col < qr.size; col++) {
      if (qr.bits[row * qr.size + col] === "1") {
        // Slight overlap so adjacent modules don't show hairline seams when scaled.
        ctx.fillRect(x + pad + col * cell, y + pad + row * cell, cell + 0.5, cell + 0.5);
      }
    }
  }
}

/**
 * Social (1080×1080) and digital-signage (1920×1080) graphics, drawn on a
 * canvas in the browser and downloaded as PNG. Rendered client-side on
 * purpose: a runtime next/og renderer would push the Worker past
 * Cloudflare's bundle limit (see src/app/opengraph-image.tsx).
 */
export function KitGraphic({
  kind,
  headline,
  url,
  qr,
  fileName,
}: {
  kind: KitGraphicKind;
  headline: string;
  url: string;
  qr: QrMatrix;
  fileName: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const { width, height } = SIZES[kind];

  useEffect(() => {
    let cancelled = false;
    async function draw() {
      await document.fonts.ready;
      const logo = await loadImage("/logo-white.png");
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || cancelled) return;

      const display = fontFamily("--font-anton", "Impact, sans-serif");
      const sans = fontFamily("--font-public-sans", "system-ui, sans-serif");
      const margin = kind === "social" ? 80 : 110;
      const barHeight = kind === "social" ? 120 : 130;

      ctx.fillStyle = NAVY;
      ctx.fillRect(0, 0, width, height);

      // Brand row.
      const logoSize = kind === "social" ? 96 : 110;
      if (logo) ctx.drawImage(logo, margin, margin, logoSize, logoSize);
      ctx.fillStyle = "#fff";
      ctx.textBaseline = "middle";
      ctx.font = `${kind === "social" ? 44 : 52}px ${display}`;
      ctx.fillText("FOR THE 22", margin + logoSize + 24, margin + logoSize / 2);

      // Crisis bar.
      ctx.fillStyle = HELP;
      ctx.fillRect(0, height - barHeight, width, barHeight);
      ctx.fillStyle = "#fff";
      ctx.font = `700 ${kind === "social" ? 38 : 46}px ${sans}`;
      ctx.textAlign = "center";
      ctx.fillText("In crisis? Call or text 988, then press 1.", width / 2, height - barHeight / 2);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";

      if (kind === "social") {
        const qrBox = 330;
        const qrY = height - barHeight - margin - qrBox;
        const textWidth = width - margin * 2;
        const subline = "Free, reviewed resources for veterans, first responders, and their families.";
        const top = margin + logoSize + 40;
        // Shrink the headline until headline + subline clear the QR code.
        let size = 112;
        let headLines: string[] = [];
        let subLines: string[] = [];
        for (; size >= 64; size -= 8) {
          ctx.font = `${size}px ${display}`;
          headLines = wrap(ctx, headline.toUpperCase(), textWidth);
          ctx.font = `36px ${sans}`;
          subLines = wrap(ctx, subline, textWidth);
          if (top + headLines.length * size + 20 + subLines.length * 48 <= qrY - 40) break;
        }
        let y = top + size;
        ctx.fillStyle = "#fff";
        ctx.font = `${size}px ${display}`;
        for (const line of headLines) {
          ctx.fillText(line, margin, y);
          y += size;
        }
        ctx.fillStyle = MIST;
        ctx.font = `36px ${sans}`;
        y += 20 - size + 48;
        for (const line of subLines) {
          ctx.fillText(line, margin, y);
          y += 48;
        }
        drawQr(ctx, qr, margin, qrY, qrBox);
        ctx.fillStyle = "#fff";
        ctx.font = `56px ${display}`;
        ctx.fillText("SCAN TO FIND", margin + qrBox + 48, qrY + 120);
        ctx.fillText("SUPPORT", margin + qrBox + 48, qrY + 182);
        ctx.fillStyle = MIST;
        ctx.font = `30px ${sans}`;
        ctx.fillText("No account needed.", margin + qrBox + 48, qrY + 250);
        ctx.fillText(url, margin + qrBox + 48, qrY + 296);
      } else {
        const qrBox = 560;
        const qrX = width - margin - qrBox;
        const qrY = (height - barHeight - qrBox) / 2;
        const textWidth = qrX - margin - 90;
        ctx.fillStyle = "#fff";
        ctx.font = `128px ${display}`;
        let y = margin + logoSize + 170;
        for (const line of wrap(ctx, headline.toUpperCase(), textWidth)) {
          ctx.fillText(line, margin, y);
          y += 128;
        }
        ctx.fillStyle = MIST;
        ctx.font = `42px ${sans}`;
        y += 16;
        for (const line of wrap(ctx, "Free, reviewed resources for veterans, first responders, and their families. No account needed.", textWidth)) {
          ctx.fillText(line, margin, y);
          y += 58;
        }
        drawQr(ctx, qr, qrX, qrY, qrBox);
        ctx.fillStyle = "#fff";
        ctx.font = `36px ${sans}`;
        ctx.textAlign = "center";
        ctx.fillText(url, qrX + qrBox / 2, qrY + qrBox + 56);
        ctx.textAlign = "left";
      }
      setReady(true);
    }
    draw();
    return () => {
      cancelled = true;
    };
  }, [kind, headline, url, qr, width, height]);

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = fileName;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <div className="flex flex-col gap-3">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        role="img"
        aria-label={`${headline}: ${kind === "social" ? "social media graphic" : "digital signage graphic"} with a QR code to the resource directory`}
        className="h-auto w-full rounded-lg border border-line"
      />
      <button
        type="button"
        onClick={download}
        disabled={!ready}
        data-analytics-event="resource_kit_graphic_download"
        className="action-control inline-flex min-h-[44px] items-center gap-2 self-start bg-navy px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-navy-hover disabled:opacity-50"
      >
        <Download size={16} aria-hidden />
        Download PNG ({width} × {height})
      </button>
    </div>
  );
}
