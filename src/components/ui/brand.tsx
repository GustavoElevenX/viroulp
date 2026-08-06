import Image from "next/image";
import logoHorizontal from "../../../imagens/logos/Logo 3.png";
import logoSymbol from "../../../imagens/logos/Logo Principal.png";

type BrandProps = {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
};

export function Brand({ tone = "light", compact = false, className = "" }: BrandProps) {
  return (
    <span className={`brand brand--${tone} ${compact ? "brand--compact" : ""} ${className}`} aria-label="Virou">
      <span className="brand__asset" aria-hidden="true">
        <Image
          className="brand__art"
          src={compact ? logoSymbol : logoHorizontal}
          alt=""
          width={compact ? 124 : 236}
          height={compact ? 83 : 157}
          sizes={compact ? "48px" : "132px"}
        />
      </span>
    </span>
  );
}
