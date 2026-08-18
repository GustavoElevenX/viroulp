import Link from "next/link";
import { Brand } from "@/components/ui/brand";

export function MarketingFooter() {
  return <footer className="marketing-footer"><div className="virou-container"><Brand /><p>© 2026 SOBE. Sua bio virou negócio.</p><nav aria-label="Links do rodapé"><Link href="/#como-funciona">Como funciona</Link><Link href="/#exemplos">Demonstrações</Link><Link href="/app/onboarding">Criar roteiro</Link></nav></div></footer>;
}
