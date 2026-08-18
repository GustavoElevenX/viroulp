"use client";

import Link from "next/link";
import { ArrowLeft, Check, ChevronRight, Minus, Plus, RotateCcw, Send } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Brand } from "@/components/ui/brand";
import {
  DEMO_CHANNEL,
  DEMO_CONFIG_KEY,
  DEMO_EVENTS_KEY,
  defaultDemoConfig,
  isDemoConfig,
  isDemoEvents,
  money,
  type DemoConfig,
  type DemoEvent,
} from "@/lib/demo-model";

type Answers = {
  intent: string;
  category: string;
  products: string[];
  quantities: Record<string, number>;
  name: string;
  phone: string;
};

const initialAnswers: Answers = { intent: "", category: "", products: [], quantities: {}, name: "", phone: "" };

function appendDemoEvent(type: DemoEvent["type"], detail: string) {
  const event: DemoEvent = {
    id: typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${type}`,
    type,
    timestamp: new Date().toISOString(),
    detail,
  };
  try {
    const stored = window.localStorage.getItem(DEMO_EVENTS_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    const current = isDemoEvents(parsed) ? parsed : [];
    window.localStorage.setItem(DEMO_EVENTS_KEY, JSON.stringify([event, ...current].slice(0, 40)));
    const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(DEMO_CHANNEL);
    channel?.postMessage({ type: "event", event });
    channel?.close();
  } catch {
    // Analytics are illustrative; the purchase flow remains usable without storage.
  }
}

export function PublicBio() {
  const [config, setConfig] = useState<DemoConfig>(() => structuredClone(defaultDemoConfig));
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(DEMO_CONFIG_KEY);
        const parsed: unknown = stored ? JSON.parse(stored) : null;
        if (isDemoConfig(parsed)) setConfig(parsed);
      } catch {
        window.localStorage.removeItem(DEMO_CONFIG_KEY);
      }
      const visitKey = "virou:demo:casa-de-sucos-mix:visited";
      if (!window.sessionStorage.getItem(visitKey)) {
        appendDemoEvent("visit", "Nova visita na bio pública");
        window.sessionStorage.setItem(visitKey, "1");
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const steps = useMemo(() => config.steps.filter((step) => step.enabled), [config.steps]);
  const currentStep = steps[stepIndex] ?? steps[0];
  const selectedProducts = config.products.filter((product) => answers.products.includes(product.id));
  const total = selectedProducts.reduce((sum, product) => sum + product.price * (answers.quantities[product.id] ?? 1), 0);

  const validateCurrentStep = () => {
    if (!currentStep) return "";
    if (currentStep.id === "intent" && !answers.intent) return "Escolha o que você deseja fazer para continuar.";
    if (currentStep.id === "category" && currentStep.required && !answers.category) return "Escolha uma categoria para continuar.";
    if (currentStep.id === "products" && !answers.products.length) return "Escolha pelo menos um produto para montar o pedido.";
    if (currentStep.id === "identity" && currentStep.required && answers.name.trim().length < 2) return "Informe seu nome para identificar o pedido.";
    if (currentStep.id === "identity" && currentStep.required && answers.phone.replace(/\D/g, "").length < 10) return "Informe um WhatsApp com DDD para continuar.";
    return "";
  };

  const continueFlow = () => {
    const nextError = validateCurrentStep();
    if (nextError) {
      setError(nextError);
      return;
    }
    if (!started) {
      appendDemoEvent("start", "Visitante iniciou um pedido");
      setStarted(true);
    }
    setError("");
    setStepIndex((current) => Math.min(steps.length - 1, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finish = () => {
    appendDemoEvent("conversion", `Pedido com ${selectedProducts.length} ${selectedProducts.length === 1 ? "item" : "itens"} preparado`);
    setComplete(true);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restart = () => {
    setAnswers(initialAnswers);
    setStepIndex(0);
    setComplete(false);
    setStarted(false);
    setError("");
  };

  const toggleProduct = (id: string) => {
    setAnswers((current) => {
      const selected = current.products.includes(id);
      return {
        ...current,
        products: selected ? current.products.filter((productId) => productId !== id) : [...current.products, id],
        quantities: selected ? current.quantities : { ...current.quantities, [id]: current.quantities[id] ?? 1 },
      };
    });
    setError("");
  };

  if (!currentStep) return null;

  return (
    <main className="public-bio-page" data-impeccable-seed="9b198515" data-impeccable-concept="a-current-palette">
      <header className="public-bio-header">
        <Link href="/" aria-label="SOBE — início"><Brand compact preload /></Link>
        <span>Demonstração fictícia</span>
        <Link href="/app/demo/casa-de-sucos-mix">Ver painel da demo</Link>
      </header>

      <section className="public-bio-shell" aria-labelledby="public-bio-title">
        <div className="public-bio-progress" role="progressbar" aria-label={`Etapa ${stepIndex + 1} de ${steps.length}`} aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={complete ? steps.length : stepIndex + 1}>
          <span style={{ width: `${(complete ? 1 : (stepIndex + 1) / steps.length) * 100}%` }} />
        </div>
        <p className="public-bio-progress-meta">{complete ? "Jornada concluída" : `Passo ${stepIndex + 1} de ${steps.length}`}</p>

        <div className="public-bio-brand">
          <span className="demo-business-mark" aria-hidden="true">SM</span>
          <div><strong>{config.businessName}</strong><small>{config.handle}</small></div>
        </div>

        {complete ? (
          <div className="public-bio-success">
            <span><Check /></span>
            <h1 id="public-bio-title">Pedido preparado.</h1>
            <p>A mensagem foi simulada com seus itens e dados. Nenhum pedido real foi enviado.</p>
            <div className="public-bio-success-summary"><small>Total do pedido</small><strong>{money.format(total)}</strong><p>{selectedProducts.map((product) => product.name).join(" · ")}</p></div>
            <button className="public-bio-primary" type="button" onClick={restart}><RotateCcw /> Fazer outra simulação</button>
          </div>
        ) : (
          <>
            <div className="public-bio-copy" key={currentStep.id}>
              <h1 id="public-bio-title">{currentStep.id === "products" ? config.welcome : currentStep.prompt}</h1>
              {currentStep.id === "products" ? <p>{currentStep.prompt}</p> : null}
            </div>

            <div className="public-bio-stage">
              {currentStep.id === "intent" ? (
                <div className="public-choice-list">
                  {["Fazer um pedido", "Conhecer os sabores", "Ver os mais pedidos"].map((label) => (
                    <button className={answers.intent === label ? "is-selected" : ""} aria-pressed={answers.intent === label} type="button" key={label} onClick={() => { setAnswers((current) => ({ ...current, intent: label })); setError(""); }}><span>{label}</span>{answers.intent === label ? <Check /> : <ChevronRight />}</button>
                  ))}
                </div>
              ) : null}

              {currentStep.id === "category" ? (
                <div className="public-category-grid">
                  {["Naturais", "Detox", "Combos", "Mais pedidos"].map((label) => (
                    <button className={answers.category === label ? "is-selected" : ""} aria-pressed={answers.category === label} type="button" key={label} onClick={() => { setAnswers((current) => ({ ...current, category: label })); setError(""); }}>{label}{answers.category === label ? <Check /> : null}</button>
                  ))}
                </div>
              ) : null}

              {currentStep.id === "products" ? (
                <div className="public-product-list">
                  {config.products.filter((product) => product.enabled).map((product) => {
                    const selected = answers.products.includes(product.id);
                    return (
                      <button className={selected ? "is-selected" : ""} aria-pressed={selected} type="button" key={product.id} onClick={() => toggleProduct(product.id)}>
                        <span className={`demo-product-visual demo-product-visual--${product.tone}`}><i /></span>
                        <span><strong>{product.name}</strong><small>{money.format(product.price)}</small></span>
                        <span className="public-product-check">{selected ? <Check /> : null}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {currentStep.id === "quantity" ? (
                <div className="public-quantity-list">
                  {selectedProducts.map((product) => (
                    <div key={product.id}>
                      <span><strong>{product.name}</strong><small>{money.format(product.price)}</small></span>
                      <span><button type="button" onClick={() => setAnswers((current) => ({ ...current, quantities: { ...current.quantities, [product.id]: Math.max(1, (current.quantities[product.id] ?? 1) - 1) } }))} aria-label={`Diminuir quantidade de ${product.name}`}><Minus /></button><strong>{answers.quantities[product.id] ?? 1}</strong><button type="button" onClick={() => setAnswers((current) => ({ ...current, quantities: { ...current.quantities, [product.id]: (current.quantities[product.id] ?? 1) + 1 } }))} aria-label={`Aumentar quantidade de ${product.name}`}><Plus /></button></span>
                    </div>
                  ))}
                </div>
              ) : null}

              {currentStep.id === "identity" ? (
                <div className="public-fields">
                  <label><span>Seu nome</span><input autoFocus autoComplete="name" value={answers.name} onChange={(event) => { setAnswers((current) => ({ ...current, name: event.target.value })); setError(""); }} placeholder="Como podemos chamar você?" /></label>
                  <label><span>WhatsApp</span><input inputMode="tel" autoComplete="tel" value={answers.phone} onChange={(event) => { setAnswers((current) => ({ ...current, phone: event.target.value })); setError(""); }} placeholder="(11) 99999-9999" /></label>
                </div>
              ) : null}

              {currentStep.id === "review" ? (
                <div className="public-review">
                  <div><span>Pedido</span><strong>{selectedProducts.length} {selectedProducts.length === 1 ? "item" : "itens"}</strong></div>
                  {selectedProducts.map((product) => <p key={product.id}><span>{answers.quantities[product.id] ?? 1}× {product.name}</span><strong>{money.format(product.price * (answers.quantities[product.id] ?? 1))}</strong></p>)}
                  <div className="public-review-total"><span>Total</span><strong>{money.format(total)}</strong></div>
                  <small>A próxima ação apenas simula uma mensagem para {config.whatsapp}.</small>
                </div>
              ) : null}
            </div>

            <p className="public-bio-error" role="alert" aria-live="polite">{error}</p>
            <div className="public-bio-actions">
              {stepIndex > 0 ? <button className="public-bio-back" type="button" onClick={() => { setStepIndex((current) => current - 1); setError(""); }}><ArrowLeft /> Voltar</button> : <span />}
              {currentStep.id === "review" ? <button className="public-bio-primary" type="button" onClick={finish}>Simular envio <Send /></button> : <button className="public-bio-primary" type="button" onClick={continueFlow}>Continuar <ChevronRight /></button>}
            </div>
          </>
        )}
      </section>

      <footer className="public-bio-footer"><p>Esta é uma demonstração navegável. Nenhum pedido ou mensagem real será enviado.</p><Brand /></footer>
    </main>
  );
}
