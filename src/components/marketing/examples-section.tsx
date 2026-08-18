"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

const examples = [
  { brand: "Casa de Sucos Mix", title: "Do desejo ao pedido.", text: "O visitante escolhe os produtos, monta o carrinho e envia um pedido organizado.", goal: "vender", color: "#80B744", screen: ["Monte seu pedido", "Sucos", "Combos", "Finalizar pedido"] },
  { brand: "Vértice", title: "Do interesse à oportunidade qualificada.", text: "A pessoa responde às perguntas certas e chega ao atendimento com contexto comercial.", goal: "qualificar", color: "#4361EE", screen: ["Vamos entender", "Sua empresa", "Seu objetivo", "Continuar"] },
  { brand: "Clínica Aurora", title: "Da intenção ao horário marcado.", text: "O visitante consulta serviços, disponibilidade e solicita o agendamento.", goal: "agendar", color: "#9C73C8", screen: ["Agende sua consulta", "Serviços", "Horários", "Solicitar"] },
  { brand: "Chalés Serra Clara", title: "Da pesquisa de datas à solicitação de reserva.", text: "A pessoa informa período, hóspedes e consulta as opções disponíveis.", goal: "agendar", color: "#8B684A", screen: ["Planeje sua estadia", "Datas", "Hóspedes", "Consultar"] },
] as const;

export function ExamplesSection() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const go = useCallback((next: number) => {
    const value = Math.max(0, Math.min(examples.length - 1, next));
    const container = track.current;
    const element = container?.children[value] as HTMLElement | undefined;
    setActive(value);
    if (container && element) {
      container.scrollTo({
        left: element.offsetLeft - (container.clientWidth - element.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const center = element.scrollLeft + element.clientWidth / 2;
        let closest = 0;
        let distance = Number.POSITIVE_INFINITY;
        Array.from(element.children).forEach((child, index) => {
          const item = child as HTMLElement;
          const itemCenter = item.offsetLeft + item.offsetWidth / 2;
          const nextDistance = Math.abs(itemCenter - center);
          if (nextDistance < distance) { closest = index; distance = nextDistance; }
        });
        setActive(closest);
      });
    };
    element.addEventListener("scroll", update, { passive: true });
    return () => { element.removeEventListener("scroll", update); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="examples-section" id="exemplos" onKeyDown={(event) => { if (event.key === "ArrowRight") go(active + 1); if (event.key === "ArrowLeft") go(active - 1); }} tabIndex={0} aria-label="Exemplos de bios">
      <div className="examples-pin">
        <div className="virou-container examples-heading">
          <div><h2 className="section-title">Uma bio diferente para cada negócio.</h2><p>A estrutura se adapta ao objetivo, à marca e à forma de vender de cada empresa.</p></div>
          <div className="examples-arrows">
            <button aria-label="Exemplo anterior" onClick={() => go(active - 1)} disabled={active === 0}><ArrowLeft /></button>
            <span>{active + 1} / {examples.length}</span>
            <button aria-label="Próximo exemplo" onClick={() => go(active + 1)} disabled={active === examples.length - 1}><ArrowRight /></button>
          </div>
        </div>
        <div className="examples-track" ref={track}>
          {examples.map((example, index) => (
            <article className="example-panel" key={example.brand} style={{ "--example": example.color } as React.CSSProperties}>
              <div className="example-copy"><span className="example-badge">Demonstração fictícia</span><small>{example.brand}</small><h3>{example.title}</h3><p>{example.text}</p><Link href={`/app/onboarding?modelo=${example.goal}`}>Criar um roteiro como este <ArrowRight /></Link></div>
              <div className="example-phone" aria-hidden="true"><span>{example.screen[0]}</span>{example.screen.slice(1).map((row, i) => <i key={row} className={i === 2 ? "is-action" : ""}>{row}</i>)}</div>
              <span className="example-number">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
