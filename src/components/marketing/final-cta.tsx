"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { Brand } from "@/components/ui/brand";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
    timeline.fromTo(".final-line", { strokeDashoffset: 1400 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" })
      .from(".attention-word", { yPercent: 100, opacity: 0, duration: .55 }, 0)
      .from(".action-word", { yPercent: 100, opacity: 0, duration: .55 }, .25)
      .from(".final-cta__copy, .final-cta .virou-button, .final-signature", { y: 22, opacity: 0, stagger: .1 }, .45);
  }, { scope: root });

  return (
    <section className="final-cta" id="cta-final" ref={root}>
      <svg viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true"><path className="final-line" d="M-40 610C260 700 425 510 670 576s371 7 440-208 147-222 356-188" /></svg>
      <div className="virou-container final-cta__inner">
        <h2>Sua bio já recebe <span className="word-mask"><span className="attention-word">atenção.</span></span> Faça essa atenção <span className="word-mask"><span className="action-word">virar ação.</span></span></h2>
        <p className="final-cta__copy">Crie uma experiência que conduz cada visitante até o próximo passo do seu negócio.</p>
        <a className="virou-button virou-button--large" href="/app/onboarding">Criar minha bio grátis <ArrowRight /></a>
        <p className="final-signature">Sua bio virou negócio.</p>
        <span className="final-mark" aria-hidden="true"><Brand compact /></span>
      </div>
    </section>
  );
}
