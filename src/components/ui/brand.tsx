import Image from "next/image";
import primaryLogo from "../../../imagens/logos/Logo Simbolo Sobe.png";

type BrandProps = {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
  preload?: boolean;
};

export const sobePrimaryLogo = primaryLogo;

export function Brand({ tone = "light", compact = false, className = "", preload = false }: BrandProps) {
  return (
    <span className={`brand brand--${tone} ${compact ? "brand--compact" : ""} ${className}`} aria-label="SOBE">
      <span className="brand__asset" aria-hidden="true">
        <Image
          className="brand__art"
          src={primaryLogo}
          alt=""
          sizes={compact ? "64px" : "(max-width: 760px) 38px, 44px"}
          preload={preload}
          quality={90}
        />
      </span>
      {!compact && <span className="brand__name">SOBE</span>}
    </span>
  );
}
