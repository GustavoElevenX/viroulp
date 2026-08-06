"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  { title: "Conte como você vende", text: "Explique o que oferece, para quem vende e qual ação deseja gerar.", preview: "Seu negócio em poucas palavras", rows: ["O que você oferece?", "Para quem você vende?", "Qual ação deseja gerar?"] },
  { title: "Receba sua bio inteligente", text: "A Virou organiza os textos, o visual e a jornada inicial.", preview: "Sua jornada inicial", rows: ["Boas-vindas", "Escolha guiada", "Ação final"] },
  { title: "Personalize e publique", text: "Revise tudo, faça ajustes e coloque o link no seu perfil.", preview: "Pronta para publicar", rows: ["Textos revisados", "Cores ajustadas", "Link disponível"] },
  { title: "Acompanhe o que acontece", text: "Veja intenções, abandonos, pedidos, leads e conversões.", preview: "Jornada em movimento", rows: ["Intenções", "Avanços", "Conversões"] },
] as const;

function CreationPreview({ index }: { index: number }) {
  const step = steps[index];
  return <div className="creation-preview"><div className="creation-preview__top"><span>Virou</span><i>{index + 1}/4</i></div><h3>{step.preview}</h3><div>{step.rows.map((row, i) => <p key={row}><span>{i + 1}</span>{row}<Check /></p>)}</div><button type="button">{index < 2 ? "Continuar" : index === 2 ? "Publicar" : "Ver jornada"}<ArrowRight /></button></div>;
}

export function CreationSteps() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(min-width: 900px)").matches) return;
    gsap.utils.toArray<HTMLElement>(".creation-step").forEach((step, index) => {
      ScrollTrigger.create({ trigger: step, start: "top 48%", end: "bottom 48%", onEnter: () => setActive(index), onEnterBack: () => setActive(index) });
    });
  }, { scope: root });

  return (
    <section className="creation-section virou-section" ref={root}>
      <div className="virou-container">
        <h2 className="section-title section-title--light">Você explica o negócio. A Virou monta o caminho.</h2>
        <div className="creation-layout">
          <div className="creation-copy">
            {steps.map((step, index) => <article className={`creation-step ${active === index ? "is-active" : ""}`} key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p><div className="creation-mobile-preview"><CreationPreview index={index} /></div></article>)}
            <a className="virou-button" href="/app/onboarding">Criar minha bio <ArrowRight /></a>
          </div>
          <div className="creation-visual"><CreationPreview index={active} /></div>
        </div>
      </div>
    </section>
  );
}
