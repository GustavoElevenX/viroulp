"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Brand } from "@/components/ui/brand";

const steps = [
  { title: "Conte como você vende", text: "Explique o que oferece, para quem vende e qual ação deseja gerar.", preview: "Seu negócio em poucas palavras", rows: ["O que você oferece?", "Para quem você vende?", "Qual ação deseja gerar?"] },
  { title: "Receba sua bio inteligente", text: "A SOBE organiza os textos, o visual e a jornada inicial.", preview: "Sua jornada inicial", rows: ["Boas-vindas", "Escolha guiada", "Ação final"] },
  { title: "Personalize e publique", text: "Revise tudo, faça ajustes e coloque o link no seu perfil.", preview: "Pronta para publicar", rows: ["Textos revisados", "Cores ajustadas", "Link disponível"] },
  { title: "Acompanhe o que acontece", text: "Veja intenções, abandonos, pedidos, leads e conversões.", preview: "Jornada em movimento", rows: ["Intenções", "Avanços", "Conversões"] },
] as const;

function CreationPreview({ index }: { index: number }) {
  const step = steps[index];
  return <div className="creation-preview"><div className="creation-preview__top"><Brand tone="light" className="creation-preview__brand" /><i>{index + 1}/4</i></div><h3>{step.preview}</h3><div>{step.rows.map((row, i) => <p key={row}><span>{i + 1}</span>{row}<Check /></p>)}</div><button type="button">{index < 2 ? "Continuar" : index === 2 ? "Publicar" : "Ver jornada"}<ArrowRight /></button></div>;
}

export function CreationSteps() {
  const [active, setActive] = useState(0);

  return (
    <section className="creation-section virou-section">
      <div className="virou-container">
        <h2 className="section-title section-title--light">Você explica o negócio. A SOBE monta o caminho.</h2>
        <div className="creation-layout">
          <div className="creation-copy" role="tablist" aria-label="Etapas de criação">
            {steps.map((step, index) => (
              <div className="creation-step-wrap" key={step.title}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  className={`creation-step ${active === index ? "is-active" : ""}`}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span>0{index + 1}</span><span className="creation-step__body"><strong>{step.title}</strong><small>{step.text}</small></span><ArrowRight />
                </button>
                <div className="creation-mobile-preview"><CreationPreview index={index} /></div>
              </div>
            ))}
            <a className="virou-button" href="/app/onboarding">Criar minha bio <ArrowRight /></a>
          </div>
          <div className="creation-visual" aria-live="polite"><CreationPreview index={active} /></div>
        </div>
      </div>
    </section>
  );
}
