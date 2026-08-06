"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const rows = [
  ["Exibe vários destinos", "Entende a intenção"],
  ["Mesmo caminho para todos", "Jornada adaptada a cada pessoa"],
  ["Registra principalmente cliques", "Registra intenção, avanço e conversão"],
  ["Encaminha o visitante", "Entrega pedido, lead, reserva ou agendamento"],
  ["A pessoa decide sozinha", "A Virou recomenda o próximo passo"],
] as const;

export function TraditionalComparison() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.utils.toArray<HTMLElement>(".evolution-row").forEach((row) => {
      const timeline = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", once: true } });
      timeline.from(row.querySelector(".evolution-left"), { x: -20, opacity: 0 })
        .from(row.querySelector(".evolution-divider"), { scaleX: 0, duration: .35 })
        .from(row.querySelector(".evolution-right"), { x: 20, opacity: 0 }, "-=.15");
    });
  }, { scope: root });

  return (
    <section className="evolution-section virou-section" ref={root}>
      <div className="virou-container virou-narrow">
        <h2 className="section-title">Organizar links é útil. Conduzir decisões é melhor.</h2>
        <div className="evolution-list">
          {rows.map(([left, right]) => <div className="evolution-row" key={left}><p className="evolution-left">{left}</p><span className="evolution-divider" /><p className="evolution-right">{right}</p></div>)}
        </div>
        <p className="evolution-close">Você continua podendo usar botões e links. A diferença é que eles passam a fazer parte de uma jornada.</p>
      </div>
    </section>
  );
}
