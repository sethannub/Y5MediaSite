// Smaller copies of big photos, so phones don't download the 2400px original.
// Make a new set with Pillow (widths 640/1200/1920, WebP q≈70) and list it here.
const variants: Record<string, number[]> = {
  '/images/hero/y5leads-hd.webp': [640, 1200, 1920],
};

export function srcset(src: string): string | undefined {
  const widths = variants[src];
  if (!widths) return undefined;
  return widths.map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`).join(', ');
}

