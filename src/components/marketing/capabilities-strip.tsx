import { ArrowUpRight } from "lucide-react";

const capabilities = ["Catálogo e pedidos", "Formulário inteligente", "Orçamento guiado", "Agenda e horários", "Reservas e disponibilidade", "Qualificação de leads", "Roteamento entre unidades", "WhatsApp com contexto", "Analytics de jornada"];

export function CapabilitiesStrip() {
  return <section className="capabilities-section virou-section"><div className="virou-container"><h2 className="section-title">Tudo o que sua bio pode virar</h2><div className="capabilities-list">{capabilities.map((item) => <p key={item}>{item}<ArrowUpRight /></p>)}</div><p className="capabilities-close">Você ativa apenas o que faz sentido para o seu negócio.</p></div></section>;
}
