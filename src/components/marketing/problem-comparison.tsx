"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleHelp, Link2 } from "lucide-react";

const looseLinks = ["WhatsApp", "Catálogo", "Serviços", "Orçamento", "Agenda", "Localização", "Instagram"];

function TraditionalState() {
  return (
    <div className="comparison-state comparison-state--traditional">
      <div className="comparison-label"><span>Geralmente é assim</span><strong>Página de links</strong></div>
      <div className="loose-links">{looseLinks.map((link) => <span key={link}>{link}<ArrowRight /></span>)}</div>
      <p className="flow-caption">Perfil <i /> vários botões <i /> dúvida <i /> abandono</p>
    </div>
  );
}

function GuidedState() {
  return (
    <div className="comparison-state comparison-state--guided">
      <div className="comparison-label"><span>Com a SOBE pode ser assim</span><strong>Jornada guiada</strong></div>
      <div className="guided-flow">
        <div><CircleHelp /><span>O que você deseja fazer?</span></div>
        <div><Link2 /><span>Uma escolha relevante</span></div>
        <div><Check /><span>Próximo passo</span></div>
        <div className="guided-flow__result"><Check /><span>Ação concluída</span></div>
      </div>
      <p className="flow-caption">Perfil <i /> intenção <i /> jornada guiada <i /> ação</p>
    </div>
  );
}

export function ProblemComparison() {
  const [split, setSplit] = useState(50);
  const [mobileTab, setMobileTab] = useState<"usual" | "virou">("usual");

  return (
    <section className="problem-section">
      <div className="comparison-pin">
        <div className="virou-container problem-copy">
          <h2>Seu cliente entrou interessado. Não faça ele descobrir sozinho o que fazer.</h2>
          <div>
            <p>Em uma página comum, o visitante encontra vários botões, escolhe por conta própria e muitas vezes abandona antes de chegar ao atendimento.</p>
            <p>A SOBE organiza esse caminho e mostra apenas o próximo passo necessário para aquela pessoa.</p>
          </div>
        </div>

        <div className="mobile-comparison-tabs" role="tablist" aria-label="Comparar experiências">
          <button role="tab" aria-selected={mobileTab === "usual"} onClick={() => setMobileTab("usual")}>Página comum</button>
          <button role="tab" aria-selected={mobileTab === "virou"} onClick={() => setMobileTab("virou")}>Com a SOBE</button>
        </div>

        <div className="virou-container comparison-mobile">
          {mobileTab === "usual" ? <TraditionalState /> : <GuidedState />}
        </div>

        <div className="virou-container comparison-desktop">
          <div className="comparison-split" style={{ "--split": `${split}%` } as React.CSSProperties}>
            <TraditionalState />
            <div className="comparison-reveal"><GuidedState /></div>
            <div className="comparison-divider" aria-hidden="true"><span /></div>
            <input aria-label="Arrastar comparação entre página comum e SOBE" type="range" min="16" max="84" value={split} onChange={(event) => setSplit(Number(event.target.value))} />
          </div>
          <div className="comparison-range-labels" aria-hidden="true"><span>Página comum</span><span>Arraste para comparar</span><span>SOBE</span></div>
        </div>
        <p className="comparison-close">Menos escolhas soltas. Mais decisões conduzidas.</p>
      </div>
    </section>
  );
}
