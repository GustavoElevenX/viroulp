import { Brand } from "@/components/ui/brand";

export function MarketingFooter() {
  return <footer className="marketing-footer"><div className="virou-container"><Brand /><p>© 2026 Virou. Sua bio virou negócio.</p><nav aria-label="Links do rodapé"><a href="/pricing">Planos</a><a href="/login">Entrar</a><a href="/app/onboarding">Criar grátis</a></nav></div></footer>;
}
