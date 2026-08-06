"use client";

import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const examples = [
  { brand: "Casa de Sucos Mix", title: "Do desejo ao pedido.", text: "O visitante escolhe os produtos, monta o carrinho e envia um pedido organizado.", href: "/casadesucosmix", color: "#80B744", screen: ["Monte seu pedido", "Sucos", "Combos", "Finalizar pedido"] },
  { brand: "Vértice", title: "Do interesse à oportunidade qualificada.", text: "A pessoa responde às perguntas certas e chega ao atendimento com contexto comercial.", href: "/vertice", color: "#4361EE", screen: ["Vamos entender", "Sua empresa", "Seu objetivo", "Continuar"] },
  { brand: "Clínica Aurora", title: "Da intenção ao horário marcado.", text: "O visitante consulta serviços, disponibilidade e solicita o agendamento.", href: "/clinica-aurora", color: "#9C73C8", screen: ["Agende sua consulta", "Serviços", "Horários", "Solicitar"] },
  { brand: "Chalés Serra Clara", title: "Da pesquisa de datas à solicitação de reserva.", text: "A pessoa informa período, hóspedes e consulta as opções disponíveis.", href: "/chales-serra-clara", color: "#8B684A", screen: ["Planeje sua estadia", "Datas", "Hóspedes", "Consultar"] },
] as const;

export function ExamplesSection() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(min-width: 900px)").matches) return;
    const tween = gsap.to(track.current, {
      x: () => -(track.current ? track.current.scrollWidth - window.innerWidth + 80 : 0),
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "+=160%", scrub: .7, pin: ".examples-pin", invalidateOnRefresh: true },
    });
    return () => tween.kill();
  }, { scope: root });

  const go = useCallback((next: number) => {
    const value = Math.max(0, Math.min(examples.length - 1, next));
    setActive(value);
    if (window.matchMedia("(min-width: 900px)").matches) {
      gsap.to(track.current, { x: `-${value * 78}vw`, duration: .65, ease: "power3.out" });
    } else {
      track.current?.children[value]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  }, []);

  return (
    <section className="examples-section" id="exemplos" ref={root} onKeyDown={(event) => { if (event.key === "ArrowRight") go(active + 1); if (event.key === "ArrowLeft") go(active - 1); }} tabIndex={0} aria-label="Exemplos de bios">
      <div className="examples-pin">
        <div className="virou-container examples-heading">
          <div><h2 className="section-title">Uma bio diferente para cada negócio.</h2><p>A estrutura se adapta ao objetivo, à marca e à forma de vender de cada empresa.</p></div>
          <div className="examples-arrows">
            <button aria-label="Exemplo anterior" onClick={() => go(active - 1)} disabled={active === 0}><ArrowLeft /></button>
            <button aria-label="Próximo exemplo" onClick={() => go(active + 1)} disabled={active === examples.length - 1}><ArrowRight /></button>
          </div>
        </div>
        <div className="examples-track" ref={track}>
          {examples.map((example, index) => (
            <article className="example-panel" key={example.brand} style={{ "--example": example.color } as React.CSSProperties}>
              <div className="example-copy"><span>{example.brand}</span><h3>{example.title}</h3><p>{example.text}</p><a href={example.href}>Testar esta experiência <ArrowRight /></a></div>
              <div className="example-phone" aria-hidden="true"><span>{example.screen[0]}</span>{example.screen.slice(1).map((row, i) => <i key={row} className={i === 2 ? "is-action" : ""}>{row}</i>)}</div>
              <span className="example-number">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
