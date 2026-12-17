import { create } from "qrcode/lib/core/qrcode";

/**
 * A QR code rendered on the server as one SVG path, so it prints sharp at any
 * size and ships no client JS. Error correction "M" survives a scuffed card
 * while keeping modules large enough for small prints.
 */
export interface QrMatrix {
  size: number;
  /** Row-major "1"/"0" per module — a compact, serializable prop for client canvases. */
  bits: string;
}

export function qrMatrix(value: string): QrMatrix {
  const { size, data } = create(value, { errorCorrectionLevel: "M" }).modules;
  return { size, bits: Array.from(data, (cell) => (cell ? "1" : "0")).join("") };
}

export function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const { size, data } = create(value, { errorCorrectionLevel: "M" }).modules;
  const quiet = 2;
  let d = "";
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (data[row * size + col]) d += `M${col + quiet} ${row + quiet}h1v1h-1z`;
    }
  }
  const box = size + quiet * 2;
  return (
    <svg viewBox={`0 0 ${box} ${box}`} role="img" aria-label={label} shapeRendering="crispEdges" className={className}>
      <rect width={box} height={box} fill="#fff" />
      <path d={d} fill="#121e3d" />
    </svg>
  );
}
