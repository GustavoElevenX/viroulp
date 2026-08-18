"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Save,
} from "lucide-react";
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
  seededDemoEvents,
  type DemoConfig,
  type DemoEvent,
  type DemoStepId,
} from "@/lib/demo-model";

type MobileMode = "edit" | "preview" | "analytics";

const cloneDefaultConfig = () => structuredClone(defaultDemoConfig);

function readStoredConfig() {
  try {
    const stored = window.localStorage.getItem(DEMO_CONFIG_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    return isDemoConfig(parsed) ? parsed : cloneDefaultConfig();
  } catch {
    return cloneDefaultConfig();
  }
}

function readStoredEvents() {
  try {
    const stored = window.localStorage.getItem(DEMO_EVENTS_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    return isDemoEvents(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function DemoPreview({ config, activeStepId }: { config: DemoConfig; activeStepId: DemoStepId }) {
  const step = config.steps.find((item) => item.id === activeStepId) ?? config.steps[0];
  const enabledProducts = config.products.filter((product) => product.enabled);

  return (
    <aside className="demo-live-preview" aria-label="Prévia da bio pública">
      <div className="demo-preview-topline">
        <span className="demo-business-mark" aria-hidden="true">SM</span>
        <span>Prévia em tempo real</span>
      </div>
      <div className="demo-preview-heading">
        <small>{config.businessName}</small>
        <h2>{activeStepId === "products" ? config.welcome : step.prompt}</h2>
        <p>{activeStepId === "products" ? step.prompt : "A prévia acompanha a etapa selecionada."}</p>
      </div>

      <div className="demo-preview-stage" key={activeStepId}>
        {activeStepId === "intent" ? (
          <div className="demo-preview-options">
            {['Fazer um pedido', 'Conhecer os sabores', 'Ver os mais pedidos'].map((label, index) => (
              <span className={index === 0 ? "is-selected" : ""} key={label}>{label}<ChevronRight /></span>
            ))}
          </div>
        ) : null}
        {activeStepId === "category" ? (
          <div className="demo-preview-options demo-preview-options--compact">
            {['Naturais', 'Detox', 'Combos'].map((label, index) => <span className={index === 0 ? "is-selected" : ""} key={label}>{label}<Check /></span>)}
          </div>
        ) : null}
        {activeStepId === "products" ? (
          <div className="demo-preview-products">
            {enabledProducts.map((product, index) => (
              <div className={index === 0 ? "is-selected" : ""} key={product.id}>
                <span className={`demo-product-visual demo-product-visual--${product.tone}`}><i /></span>
                <span><strong>{product.name}</strong><small>{money.format(product.price)}</small></span>
                <span className="demo-preview-check">{index === 0 ? <Check /> : null}</span>
              </div>
            ))}
          </div>
        ) : null}
        {activeStepId === "quantity" ? (
          <div className="demo-quantity-preview" aria-hidden="true"><span>−</span><strong>2</strong><span>+</span></div>
        ) : null}
        {activeStepId === "identity" ? (
          <div className="demo-preview-fields"><span>Seu nome</span><span>WhatsApp</span></div>
        ) : null}
        {activeStepId === "review" ? (
          <div className="demo-review-preview"><span><small>2 itens</small><strong>{money.format(21)}</strong></span><p>Suco Verde + Combo Energia</p></div>
        ) : null}
      </div>

      <div className="demo-preview-continue" aria-hidden="true">Continuar <ChevronRight /></div>
      <p className="demo-preview-credit"><span>Desenvolvido com</span><Brand tone="light" className="demo-preview-credit-brand" /></p>
    </aside>
  );
}

export function DemoStudio() {
  const [savedConfig, setSavedConfig] = useState<DemoConfig>(() => cloneDefaultConfig());
  const [draft, setDraft] = useState<DemoConfig>(() => cloneDefaultConfig());
  const [activeStepId, setActiveStepId] = useState<DemoStepId>("products");
  const [events, setEvents] = useState<DemoEvent[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [savedAt, setSavedAt] = useState("agora há pouco");
  const [mobileMode, setMobileMode] = useState<MobileMode>("edit");
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const storedConfig = readStoredConfig();
      setSavedConfig(storedConfig);
      setDraft(storedConfig);
      setEvents(readStoredEvents());
      setHydrated(true);
    });

    const sync = () => setEvents(readStoredEvents());
    window.addEventListener("storage", sync);
    const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(DEMO_CHANNEL);
    channel?.addEventListener("message", sync);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", sync);
      channel?.close();
    };
  }, []);

  const isDirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(savedConfig), [draft, savedConfig]);
  const localVisits = events.filter((event) => event.type === "visit").length;
  const localStarts = events.filter((event) => event.type === "start").length;
  const localConversions = events.filter((event) => event.type === "conversion").length;
  const metrics = {
    visits: 128 + localVisits,
    starts: 43 + localStarts,
    conversions: 18 + localConversions,
  };
  const conversionRate = Math.round(metrics.conversions / metrics.visits * 100);
  const recentEvents = [...events, ...seededDemoEvents]
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    .slice(0, 5);

  const updateStep = (id: DemoStepId, patch: Partial<DemoConfig["steps"][number]>) => {
    setDraft((current) => ({
      ...current,
      steps: current.steps.map((step) => step.id === id ? { ...step, ...patch } : step),
    }));
    setSaveError("");
  };

  const moveStep = (id: DemoStepId, direction: -1 | 1) => {
    setDraft((current) => {
      const index = current.steps.findIndex((step) => step.id === id);
      const target = index + direction;
      if (target < 0 || target >= current.steps.length) return current;
      const steps = [...current.steps];
      [steps[index], steps[target]] = [steps[target], steps[index]];
      return { ...current, steps };
    });
  };

  const save = () => {
    if (draft.welcome.trim().length < 6) {
      setSaveError("Escreva uma mensagem de abertura com pelo menos 6 caracteres.");
      return;
    }
    if (draft.whatsapp.replace(/\D/g, "").length < 10) {
      setSaveError("Informe um WhatsApp com DDD para concluir a configuração da demo.");
      return;
    }
    window.localStorage.setItem(DEMO_CONFIG_KEY, JSON.stringify(draft));
    setSavedConfig(structuredClone(draft));
    setSavedAt(new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date()));
    setSaveError("");
    const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(DEMO_CHANNEL);
    channel?.postMessage({ type: "config" });
    channel?.close();
  };

  const reset = () => {
    const next = cloneDefaultConfig();
    setDraft(next);
    setActiveStepId("products");
    setSaveError("");
  };

  const toggleProduct = (id: string) => {
    setDraft((current) => ({
      ...current,
      products: current.products.map((product) => product.id === id ? { ...product, enabled: !product.enabled } : product),
    }));
  };

  return (
    <main className="demo-studio" data-impeccable-seed="9b198515" data-impeccable-concept="a-current-palette">
      <header className="demo-studio-header">
        <Link href="/" aria-label="SOBE — início"><Brand preload /></Link>
        <nav aria-label="Localização"><Link href="/">Demonstração</Link><span>/</span><strong>Casa de Sucos Mix</strong></nav>
        <div className="demo-header-actions">
          <span className="demo-fictional"><i /> Demo fictícia</span>
          <button className="demo-save-button" type="button" onClick={save} disabled={!hydrated || !isDirty}><Save /> Salvar</button>
          <Link className="virou-button demo-public-link" href="/demo/casa-de-sucos-mix" target="_blank">Ver bio pública <ExternalLink /></Link>
        </div>
      </header>

      <section className="demo-studio-intro">
        <div>
          <h1>Personalize o caminho até o pedido</h1>
          <p>Edite cada passo e veja em tempo real como fica para seus clientes.</p>
        </div>
        <p className={`demo-save-state ${isDirty ? "is-dirty" : ""}`} aria-live="polite">
          <span>{isDirty ? "Alterações ainda não salvas" : `Salvo ${savedAt}`}</span>
        </p>
      </section>

      <div className="demo-mobile-modes" aria-label="Área da demonstração">
        {([
          ["edit", "Personalizar"],
          ["preview", "Prévia"],
          ["analytics", "Conversões"],
        ] as const).map(([id, label]) => (
          <button aria-pressed={mobileMode === id} type="button" key={id} onClick={() => setMobileMode(id)}>{label}</button>
        ))}
      </div>

      <div className="demo-workspace">
        <section className={`demo-editor ${mobileMode !== "edit" ? "is-mobile-hidden" : ""}`} aria-label="Editor da jornada">
          <div className="demo-journey-list">
            {draft.steps.map((step, index) => {
              const selected = step.id === activeStepId;
              const fixed = step.id === "intent" || step.id === "products" || step.id === "review";
              return (
                <div className={`demo-step ${selected ? "is-active" : ""} ${!step.enabled ? "is-disabled" : ""}`} key={step.id}>
                  <div className="demo-step-row">
                    <span className="demo-step-number">{index + 1}</span>
                    <button className="demo-step-select" type="button" onClick={() => setActiveStepId(step.id)} aria-expanded={selected}>
                      <span><strong>{step.title}</strong><small>{step.prompt}</small></span>
                      {selected ? <ChevronDown /> : <ChevronRight />}
                    </button>
                    <div className="demo-step-actions" aria-label={`Organizar etapa ${step.title}`}>
                      <button type="button" onClick={() => moveStep(step.id, -1)} disabled={index === 0} aria-label={`Mover ${step.title} para cima`}><ArrowUp /></button>
                      <button type="button" onClick={() => moveStep(step.id, 1)} disabled={index === draft.steps.length - 1} aria-label={`Mover ${step.title} para baixo`}><ArrowDown /></button>
                      <label className="demo-switch" title={fixed ? "Esta etapa faz parte do fluxo mínimo" : undefined}>
                        <input type="checkbox" checked={step.enabled} disabled={fixed} onChange={(event) => updateStep(step.id, { enabled: event.target.checked })} aria-label={`Ativar etapa ${step.title}`} />
                        <span />
                      </label>
                    </div>
                  </div>

                  {selected ? (
                    <div className="demo-step-editor">
                      <div className="demo-form-grid">
                        <label><span>Nome da etapa</span><input value={step.title} onChange={(event) => updateStep(step.id, { title: event.target.value })} /></label>
                        <label><span>Pergunta para o visitante</span><input value={step.prompt} onChange={(event) => updateStep(step.id, { prompt: event.target.value })} /></label>
                      </div>
                      {step.id === "intent" ? (
                        <label className="demo-field-wide"><span>Mensagem principal</span><input value={draft.welcome} onChange={(event) => { setDraft((current) => ({ ...current, welcome: event.target.value })); setSaveError(""); }} /></label>
                      ) : null}
                      {step.id !== "intent" && step.id !== "review" ? (
                        <label className="demo-required"><input type="checkbox" checked={step.required} onChange={(event) => updateStep(step.id, { required: event.target.checked })} /> Resposta obrigatória</label>
                      ) : null}
                      {step.id === "products" ? (
                        <fieldset className="demo-product-editor">
                          <legend>Produtos disponíveis</legend>
                          {draft.products.map((product) => (
                            <label key={product.id}>
                              <input type="checkbox" checked={product.enabled} onChange={() => toggleProduct(product.id)} />
                              <span className={`demo-product-visual demo-product-visual--${product.tone}`}><i /></span>
                              <span><strong>{product.name}</strong><small>{money.format(product.price)}</small></span>
                            </label>
                          ))}
                          <button type="button" disabled title="Disponível quando o catálogo estiver conectado">Adicionar produto</button>
                        </fieldset>
                      ) : null}
                      {step.id === "review" ? (
                        <label className="demo-field-wide"><span>WhatsApp de destino</span><input inputMode="tel" value={draft.whatsapp} onChange={(event) => { setDraft((current) => ({ ...current, whatsapp: event.target.value })); setSaveError(""); }} /></label>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="demo-editor-footer">
            <button type="button" onClick={reset}><RotateCcw /> Restaurar configuração original</button>
            <p className="demo-save-error" role="alert">{saveError}</p>
          </div>
        </section>

        <div className={`demo-preview-column ${mobileMode !== "preview" ? "is-mobile-hidden" : ""}`}>
          <span className="demo-sync-cue" aria-hidden="true"><i /> Etapa {draft.steps.findIndex((step) => step.id === activeStepId) + 1} sincronizada</span>
          <DemoPreview config={draft} activeStepId={activeStepId} />
        </div>
      </div>

      <section className={`demo-analytics ${analyticsOpen || mobileMode === "analytics" ? "is-open" : ""} ${mobileMode !== "analytics" ? "is-mobile-hidden" : ""}`} aria-label="Conversões simuladas">
        <button className="demo-analytics-summary" type="button" onClick={() => setAnalyticsOpen((current) => !current)} aria-expanded={analyticsOpen || mobileMode === "analytics"}>
          <span className="demo-analytics-label"><BarChart3 /> Conversões <ChevronDown /></span>
          <span><strong>{metrics.visits}</strong> visitas</span>
          <span><strong>{metrics.starts}</strong> pedidos iniciados</span>
          <span><strong>{metrics.conversions}</strong> enviados</span>
          <span className="demo-live-event"><i /> novo evento</span>
        </button>
        <div className="demo-analytics-detail">
          <div className="demo-conversion-rate"><strong>{conversionRate}%</strong><span>conversão total</span><p>Simulação baseada na jornada desta demonstração.</p></div>
          <div className="demo-dropoff">
            <h2>Abandono por etapa</h2>
            {[31, 22, 16, 13, 10].map((value, index) => (
              <div key={draft.steps[index]?.id ?? index}><span>{draft.steps[index]?.title ?? "Etapa"}</span><i><b style={{ width: `${value * 2.35}%` }} /></i><strong>{value}</strong></div>
            ))}
          </div>
          <div className="demo-events">
            <h2>Eventos recentes</h2>
            {recentEvents.map((event) => (
              <div key={event.id}><i className={event.type === "conversion" ? "is-conversion" : ""} /><span><strong>{event.detail}</strong><small>{new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date(event.timestamp))}</small></span></div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
