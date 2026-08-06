"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check, CircleHelp, Link2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
      <div className="comparison-label"><span>Com a Virou pode ser assim</span><strong>Jornada guiada</strong></div>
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
  const root = useRef<HTMLElement>(null);
  const [split, setSplit] = useState(50);
  const [mobileTab, setMobileTab] = useState<"usual" | "virou">("usual");

  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 900px)").matches;
    if (reduce || !desktop) return;
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: "top top", end: "+=125%", pin: ".comparison-pin", scrub: .65 },
    });
    timeline
      .fromTo(".comparison-split", { "--split": "82%" }, { "--split": "18%", ease: "none" })
      .to(".loose-links span", { x: 38, scaleX: .72, opacity: .3, stagger: .025, ease: "power2.inOut" }, 0)
      .fromTo(".comparison-route-path", { strokeDashoffset: 900 }, { strokeDashoffset: 0, ease: "none" }, 0)
      .from(".comparison-close", { y: 28, opacity: 0, duration: .2 }, .78);
  }, { scope: root });

  return (
    <section className="problem-section" ref={root}>
      <div className="comparison-pin">
        <div className="virou-container problem-copy">
          <h2>Seu cliente entrou interessado. Não faça ele descobrir sozinho o que fazer.</h2>
          <div>
            <p>Em uma página comum, o visitante encontra vários botões, escolhe por conta própria e muitas vezes abandona antes de chegar ao atendimento.</p>
            <p>A Virou organiza esse caminho e mostra apenas o próximo passo necessário para aquela pessoa.</p>
          </div>
        </div>

        <div className="mobile-comparison-tabs" role="tablist" aria-label="Comparar experiências">
          <button role="tab" aria-selected={mobileTab === "usual"} onClick={() => setMobileTab("usual")}>Geralmente</button>
          <button role="tab" aria-selected={mobileTab === "virou"} onClick={() => setMobileTab("virou")}>Com a Virou</button>
        </div>

        <div className={`virou-container comparison-mobile ${mobileTab === "virou" ? "show-virou" : "show-usual"}`}>
          {mobileTab === "usual" ? <TraditionalState /> : <GuidedState />}
        </div>

        <div className="virou-container comparison-desktop">
          <div className="comparison-split" style={{ "--split": `${split}%` } as React.CSSProperties}>
            <TraditionalState />
            <div className="comparison-reveal"><GuidedState /></div>
            <svg className="comparison-route" viewBox="0 0 1200 220" aria-hidden="true"><path className="comparison-route-path" d="M60 112C270 112 322 28 488 112s278 72 388 0 166-42 264 0" /></svg>
            <div className="comparison-divider" aria-hidden="true" />
            <input aria-label="Arrastar comparação" type="range" min="12" max="88" value={split} onChange={(event) => setSplit(Number(event.target.value))} />
          </div>
        </div>
        <p className="comparison-close">Menos escolhas soltas. Mais decisões conduzidas.</p>
      </div>
    </section>
  );
}
