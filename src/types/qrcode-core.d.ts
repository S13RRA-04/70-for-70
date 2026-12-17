/**
 * The pure-JS encoder inside `qrcode`. Imported directly (not the package
 * root) because the root pulls in fs/PNG rendering, which doesn't belong in
 * a Worker bundle. See src/components/resource-partners/qr-code.tsx.
 */
declare module "qrcode/lib/core/qrcode" {
  export function create(
    text: string,
    options?: { errorCorrectionLevel?: "L" | "M" | "Q" | "H"; version?: number },
  ): { modules: { size: number; data: Uint8Array } };
}
