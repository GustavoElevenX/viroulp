"use client";

import { KeyboardEvent, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const niches = [
  { name: "Delivery e lojas", flow: ["Catálogo", "quantidade", "carrinho", "pedido", "WhatsApp ou pagamento"], result: "Menos perguntas repetidas e pedidos mais organizados." },
  { name: "Serviços", flow: ["Necessidade", "perguntas", "qualificação", "orçamento ou reunião"], result: "Oportunidades com mais contexto antes do atendimento." },
  { name: "Clínicas e profissionais", flow: ["Serviço", "profissional", "disponibilidade", "horário", "agendamento"], result: "Menos troca de mensagens para encontrar um horário." },
  { name: "Hospedagem e reservas", flow: ["Datas", "hóspedes", "disponibilidade", "valor", "solicitação"], result: "O interessado avança sem depender de uma resposta manual imediata." },
  { name: "Multiunidades", flow: ["Localização", "unidade adequada", "horário", "rota ou atendimento"], result: "Cada pessoa é direcionada para o local correto." },
] as const;

export function AudiencePaths() {
  const [active, setActive] = useState(0);

  const onKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    setActive((active + (event.key === "ArrowRight" ? 1 : niches.length - 1)) % niches.length);
  };

  const niche = niches[active];
  return (
    <section className="audience-section virou-section" id="para-quem-e">
      <div className="virou-container">
        <div className="section-heading-row">
          <h2 className="section-title">Não importa se você vende em dois cliques ou depois de uma conversa.</h2>
          <p>A SOBE se adapta à maneira como o seu negócio vende.</p>
        </div>
        <div className="audience-layout">
          <div className="niche-tabs" role="tablist" aria-label="Tipos de negócio" onKeyDown={onKeys}>
            {niches.map((item, index) => (
              <button key={item.name} role="tab" aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}>{item.name}<ArrowRight /></button>
            ))}
          </div>
          <div className="journey-panel" role="tabpanel" aria-live="polite">
            <div className="journey-stage" key={niche.name}>
              <span className="journey-stage__name">Jornada para {niche.name.toLowerCase()}</span>
              <div className="journey-path">
                {niche.flow.map((item, index) => <span key={item}>{item}{index < niche.flow.length - 1 && <ArrowRight />}</span>)}
              </div>
              <div className="journey-result"><Check /><p>{niche.result}</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
