"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CalendarDays, MapPin, RotateCcw, ShoppingBag, FileText } from "lucide-react";
import { Brand, sobePrimaryLogo } from "@/components/ui/brand";

gsap.registerPlugin(useGSAP);

const choices = [
  { label: "Fazer um pedido", icon: ShoppingBag, next: "Escolha seus itens", result: "Pedido organizado e enviado para a unidade correta." },
  { label: "Solicitar um orçamento", icon: FileText, next: "Conte o que você precisa", result: "Solicitação organizada e pronta para atendimento." },
  { label: "Agendar um horário", icon: CalendarDays, next: "Escolha um horário", result: "Solicitação de agendamento organizada para confirmação." },
  { label: "Encontrar uma unidade", icon: MapPin, next: "Informe sua localização", result: "Você foi direcionado para a unidade correta." },
] as const;

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const [choice, setChoice] = useState(0);
  const [step, setStep] = useState(0);
  const [manual, setManual] = useState(false);
  const reduceMotion = useRef(false);

  useGSAP(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion.current) return;
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline
      .from(".hero-line", { yPercent: 105, duration: .72, stagger: .08 })
      .from(".hero-copy__body, .hero-actions, .hero-safety, .hero-proof", { y: 16, duration: .52, stagger: .06 }, "-=.28")
      .from(".hero-demo", { y: 24, scale: .985, duration: .72 }, "-=.58")
      .from(".hero-curve-path", { strokeDashoffset: 1000, duration: .8 }, "-=.55");
  }, { scope: root });

  const schedule = useCallback(() => {
    timer.current?.kill();
    if (manual || reduceMotion.current) return;
    timer.current = gsap.delayedCall(3.8, () => {
      setStep((current) => {
        if (current < 3) return current + 1;
        setChoice((index) => (index + 1) % choices.length);
        return 0;
      });
    });
  }, [manual]);

  useEffect(() => {
    schedule();
    return () => { timer.current?.kill(); };
  }, [choice, step, schedule]);

  const select = (index: number) => {
    setManual(true);
    setChoice(index);
    setStep(1);
  };

  return (
    <section className="hero" ref={root}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="virou-container hero__inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="hero-title__mask"><span className="hero-line">Transforme o link da sua bio em</span></span>
            <span className="hero-title__mask"><span className="hero-line hero-title__accent">pedidos, orçamentos e agendamentos.</span></span>
          </h1>
          <p className="hero-copy__body">A SOBE cria uma bio inteligente que entende o que cada pessoa procura e conduz até a ação certa — pedir, agendar, solicitar orçamento, reservar ou falar com você.</p>
          <div className="hero-actions">
            <a className="virou-button" href="/app/onboarding">Criar minha bio grátis <ArrowRight aria-hidden="true" /></a>
            <a className="virou-button virou-button--ghost" href="#exemplos">Explorar demonstrações <ArrowRight aria-hidden="true" /></a>
          </div>
          <p className="hero-safety">Sem código <span>·</span> Pronta em minutos <span>·</span> Personalizada para o seu negócio</p>
          <div className="hero-proof" aria-label="Resultados que a SOBE ajuda a organizar">
            <span>Pedidos</span><span>Orçamentos</span><span>Agendamentos</span><span>Reservas</span>
          </div>
        </div>

        <div className="hero-demo">
          <div className="hero-brand-scene" aria-hidden="true">
            <Image src={sobePrimaryLogo} alt="" preload unoptimized sizes="430px" />
          </div>
          <svg className="hero-curve" viewBox="0 0 620 700" aria-hidden="true">
            <path className="hero-curve-path" d="M18 620C160 612 122 188 350 204c128 9 141 168 248 109" />
          </svg>
          <div className="phone hero-phone" aria-label="Demonstração interativa da SOBE">
            <div className="phone__top"><span>9:41</span><span className="phone__sensor" /><span>● ●</span></div>
            <div className="phone__screen" aria-live="polite">
              <div className="phone__brand"><Brand tone="light" /><span>bio inteligente</span></div>
              {step === 0 ? (
                <>
                  <p className="phone__title">O que você deseja fazer hoje?</p>
                  <div className="phone__options">
                    {choices.map(({ label, icon: Icon }, index) => (
                      <button key={label} className={choice === index ? "is-active" : ""} onClick={() => select(index)}>
                        <Icon aria-hidden="true" /><span>{label}</span><ArrowRight aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="demo-step">
                  <span className="demo-step__number">0{Math.min(step, 3)}</span>
                  <p className="demo-step__context">{choices[choice].label}</p>
                  <p className="phone__title">{step === 1 ? choices[choice].next : step === 2 ? "Revisar informações" : choices[choice].result}</p>
                  {step < 3 ? (
                    <div className="demo-form">
                      <span /><span /><span className="demo-form__short" />
                      <button type="button" onClick={() => setStep((value) => Math.min(3, value + 1))}>Continuar <ArrowRight /></button>
                    </div>
                  ) : <div className="demo-success"><span>✓</span></div>}
                  {manual && <button className="demo-reset" type="button" onClick={() => { setManual(false); setStep(0); }}><RotateCcw /> Reiniciar demonstração</button>}
                </div>
              )}
            </div>
          </div>
          <div className="hero-context" aria-hidden="true"><span>Próximo passo</span><strong>{step === 0 ? "Escolha a intenção" : step < 3 ? "Avance com contexto" : "Ação organizada"}</strong></div>
        </div>
      </div>
    </section>
  );
}
