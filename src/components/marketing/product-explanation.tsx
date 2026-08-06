"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  ["Entende", "Identifica o que a pessoa procura e coleta as informações necessárias."],
  ["Conduz", "Mostra perguntas, produtos, horários ou opções conforme cada resposta."],
  ["Entrega", "Gera um pedido, orçamento, agendamento, reserva ou lead pronto para atendimento."],
] as const;

export function ProductExplanation() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: .55 } });
    timeline.fromTo(".progress-line__fill", { scaleX: 0 }, { scaleX: 1, ease: "none" })
      .from(".progress-step", { y: 28, opacity: 0, stagger: .22, duration: .25 }, 0);
  }, { scope: root });

  return (
    <section className="progress-section virou-section" id="como-funciona" ref={root}>
      <div className="virou-container">
        <h2 className="section-title section-title--wide">Não é só onde seus links ficam. É o caminho que leva até a conversão.</h2>
        <div className="progress-steps">
          <div className="progress-line"><span className="progress-line__fill" /></div>
          {steps.map(([title, body], index) => (
            <article className="progress-step" key={title}>
              <span>0{index + 1}</span><h3>{title}</h3><p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
