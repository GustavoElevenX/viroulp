"use client";

import { useState } from "react";

const faqs = [
  ["É igual a um Linktree?", "Não. Uma página tradicional organiza links. A Virou identifica o que a pessoa deseja e conduz até uma ação comercial."],
  ["Preciso substituir meu site?", "Não. A Virou pode ser sua principal página da bio ou funcionar como uma porta de entrada para seu site, WhatsApp, agenda e outros canais."],
  ["Preciso configurar tudo manualmente?", "Não. Você explica como o negócio funciona e recebe uma primeira jornada criada para você. Depois pode ajustar o que desejar."],
  ["Funciona para negócios pequenos?", "Sim. Um negócio pode utilizar apenas catálogo, WhatsApp ou agenda. Recursos mais avançados ficam disponíveis quando forem necessários."],
  ["Meu atendimento continua no WhatsApp?", "Pode continuar. A diferença é que o cliente chega com o pedido, a necessidade e as respostas já organizadas."],
  ["Serve para o meu nicho?", "Se o seu negócio recebe pessoas pelas redes sociais e precisa levá-las até alguma ação, a Virou pode estruturar esse caminho."],
] as const;

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="faq-section virou-section">
      <div className="virou-container faq-inner">
        <h2>Dúvidas frequentes</h2>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => {
            const active = open === index;
            return <div className={`faq-item ${active ? "is-open" : ""}`} key={question}><h3><button type="button" aria-expanded={active} aria-controls={`faq-${index}`} onClick={() => setOpen(active ? null : index)}><span>{question}</span><i aria-hidden="true">{active ? "−" : "+"}</i></button></h3><div className="faq-answer" id={`faq-${index}`} role="region" aria-hidden={!active}><div><p>{answer}</p></div></div></div>;
          })}
        </div>
      </div>
    </section>
  );
}
