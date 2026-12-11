interface BrandLogoProps {
  inverse?: boolean;
  symbolOnly?: boolean;
  className?: string;
}

/** Arquivos vetoriais com letras em curvas: independem da fonte instalada. */
export function BrandLogo({ inverse = false, symbolOnly = false, className = "" }: BrandLogoProps) {
  const file = symbolOnly
    ? `symbol-${inverse ? "white" : "blue"}`
    : `logo-horizontal-${inverse ? "white" : "color"}`;
  return <img src={`/brand/${file}.svg`} width={symbolOnly ? 56 : 322} height={symbolOnly ? 56 : 64} alt={symbolOnly ? "" : "Leonardo Brasil"} aria-hidden={symbolOnly || undefined} className={className} />;
}
