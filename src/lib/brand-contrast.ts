/** Contraste de luminância relativa sRGB, conforme WCAG 2.x. */
export function contrastRatio(foreground: string, background: string): number {
  const luminance = (hex: string): number => {
    const channels = hex.replace("#", "").match(/.{2}/g);
    if (!channels || channels.length !== 3) throw new Error(`Cor HEX inválida: ${hex}`);
    const [r, g, b] = channels.map((part) => {
      const channel = parseInt(part, 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
