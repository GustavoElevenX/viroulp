"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CalendarCheck,
  Check,
  ClipboardList,
  Copy,
  MessageCircle,
  RotateCcw,
  Route,
  ShoppingBag,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Brand } from "@/components/ui/brand";

export type GoalId = "vender" | "orcamentos" | "agendar" | "qualificar";
type ChannelId = "whatsapp" | "formulario" | "agenda" | "site";

type Draft = {
  goal: GoalId | "";
  businessName: string;
  segment: string;
  instagram: string;
  channel: ChannelId | "";
};

const STORAGE_KEY = "virou:onboarding:v1";

const goals = [
  {
    id: "vender" as const,
    title: "Vender produtos",
    description: "Organizar escolhas e levar o cliente até o pedido.",
    icon: ShoppingBag,
    steps: ["Escolhe o que procura", "Monta o pedido", "Confirma os dados"],
  },
  {
    id: "orcamentos" as const,
    title: "Receber orçamentos",
    description: "Entender a necessidade antes de iniciar o atendimento.",
    icon: ClipboardList,
    steps: ["Explica a necessidade", "Responde o essencial", "Revisa a solicitação"],
  },
  {
    id: "agendar" as const,
    title: "Agendar ou reservar",
    description: "Conduzir até uma data, horário ou disponibilidade.",
    icon: CalendarCheck,
    steps: ["Escolhe o serviço", "Informa data e horário", "Confirma a solicitação"],
  },
  {
    id: "qualificar" as const,
    title: "Qualificar e encaminhar",
    description: "Fazer as perguntas certas e direcionar com contexto.",
    icon: BriefcaseBusiness,
    steps: ["Identifica o objetivo", "Qualifica o contexto", "Direciona para a equipe"],
  },
] as const;

const channels = [
  { id: "whatsapp" as const, title: "WhatsApp", description: "A conversa começa com contexto organizado.", icon: MessageCircle },
  { id: "formulario" as const, title: "Formulário da SOBE", description: "As respostas ficam reunidas antes do contato.", icon: ClipboardList },
  { id: "agenda" as const, title: "Agenda ou reserva", description: "O visitante segue para a ferramenta que você já usa.", icon: CalendarCheck },
  { id: "site" as const, title: "Site ou checkout", description: "A jornada termina em uma página externa específica.", icon: ArrowRight },
] as const;

const initialDraft = (goal: GoalId | undefined): Draft => ({
  goal: goal ?? "",
  businessName: "",
  segment: "",
  instagram: "",
  channel: "",
});

function isStoredDraft(value: unknown): value is Draft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Partial<Draft>;
  return typeof draft.businessName === "string"
    && typeof draft.segment === "string"
    && typeof draft.instagram === "string"
    && typeof draft.goal === "string"
    && typeof draft.channel === "string";
}

export function OnboardingFlow({ initialGoal }: { initialGoal?: GoalId }) {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<Draft>(() => initialDraft(initialGoal));
  const [hydrated, setHydrated] = useState(false);
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as { draft?: unknown; step?: unknown };
          if (isStoredDraft(parsed.draft)) {
            setDraft(initialGoal ? { ...parsed.draft, goal: initialGoal } : parsed.draft);
            setStep(initialGoal ? 1 : Math.min(4, Math.max(1, Number(parsed.step) || 1)));
          }
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      } finally {
        setHydrated(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialGoal]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ draft, step }));
    } catch {
      // The flow still works when storage is unavailable.
    }
  }, [draft, hydrated, step]);

  const selectedGoal = goals.find((goal) => goal.id === draft.goal);
  const selectedChannel = channels.find((channel) => channel.id === draft.channel);
  const journey = useMemo(() => {
    const lastStep = selectedChannel ? `Segue para ${selectedChannel.title}` : "Chega à ação certa";
    return [...(selectedGoal?.steps ?? ["Descobre o que precisa", "Avança com orientação", "Confirma as informações"]), lastStep];
  }, [selectedChannel, selectedGoal]);

  const updateDraft = <Key extends keyof Draft>(key: Key, value: Draft[Key]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const continueFlow = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 1 && !draft.goal) {
      setError("Escolha o principal resultado que sua bio precisa gerar.");
      return;
    }
    if (step === 2 && draft.businessName.trim().length < 2) {
      setError("Informe o nome do negócio para personalizar o roteiro.");
      return;
    }
    if (step === 2 && draft.segment.trim().length < 2) {
      setError("Descreva rapidamente o tipo de negócio.");
      return;
    }
    if (step === 3 && !draft.channel) {
      setError("Escolha onde a jornada deve terminar.");
      return;
    }
    setError("");
    setStep((current) => Math.min(4, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restart = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setDraft(initialDraft(initialGoal));
    setStep(1);
    setError("");
    setCopyStatus("idle");
  };

  const summary = `${draft.businessName || "Seu negócio"}: ${journey.join(" → ")}.`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <main className="onboarding-page">
      <header className="onboarding-header">
        <Link href="/" aria-label="SOBE — voltar para o início"><Brand preload /></Link>
        <Link className="onboarding-exit" href="/">Voltar ao site</Link>
      </header>

      <div className={`onboarding-shell ${step === 4 ? "onboarding-shell--complete" : ""}`}>
        <section className="onboarding-workspace" aria-labelledby="onboarding-title">
          <div className="onboarding-progress" aria-label={`Etapa ${Math.min(step, 3)} de 3`}>
            <div><span>Seu roteiro</span><strong>{step < 4 ? `${step} de 3` : "pronto"}</strong></div>
            <span className="onboarding-progress__track"><i style={{ width: `${Math.min(step, 3) / 3 * 100}%` }} /></span>
          </div>

          {step < 4 ? (
            <form onSubmit={continueFlow} noValidate>
              {step === 1 ? (
                <div className="onboarding-step">
                  <h1 id="onboarding-title">O que sua bio precisa fazer melhor?</h1>
                  <p>Escolha o resultado mais importante agora. Você poderá combinar outros caminhos depois.</p>
                  <fieldset className="onboarding-options">
                    <legend className="sr-only">Principal objetivo da bio</legend>
                    {goals.map(({ id, title, description, icon: Icon }) => (
                      <label className="onboarding-choice" key={id}>
                        <input
                          className="onboarding-choice__input"
                          type="radio"
                          name="goal"
                          value={id}
                          checked={draft.goal === id}
                          onChange={() => updateDraft("goal", id)}
                        />
                        <span className="onboarding-choice__icon"><Icon aria-hidden="true" /></span>
                        <span><strong>{title}</strong><small>{description}</small></span>
                        <Check className="onboarding-choice__check" aria-hidden="true" />
                      </label>
                    ))}
                  </fieldset>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="onboarding-step">
                  <h1 id="onboarding-title">Agora, dê contexto ao roteiro.</h1>
                  <p>São apenas os dados necessários para a primeira versão. Nenhuma conta será criada nesta demonstração.</p>
                  <div className="onboarding-fields">
                    <label>
                      <span>Nome do negócio</span>
                      <input
                        autoFocus
                        autoComplete="organization"
                        value={draft.businessName}
                        onChange={(event) => updateDraft("businessName", event.target.value)}
                        placeholder="Ex.: Casa Horizonte"
                        aria-invalid={Boolean(error && draft.businessName.trim().length < 2)}
                      />
                    </label>
                    <label>
                      <span>O que você vende ou oferece?</span>
                      <input
                        value={draft.segment}
                        onChange={(event) => updateDraft("segment", event.target.value)}
                        placeholder="Ex.: confeitaria, clínica, consultoria"
                        aria-invalid={Boolean(error && draft.segment.trim().length < 2)}
                      />
                    </label>
                    <label>
                      <span>Perfil no Instagram <small>opcional</small></span>
                      <div className="onboarding-input-prefix"><i>@</i><input value={draft.instagram} onChange={(event) => updateDraft("instagram", event.target.value.replace(/^@/, ""))} placeholder="seunegocio" /></div>
                    </label>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="onboarding-step">
                  <h1 id="onboarding-title">Onde essa jornada deve terminar?</h1>
                  <p>A SOBE organiza o caminho e entrega o visitante no canal que já faz sentido para sua operação.</p>
                  <fieldset className="onboarding-options">
                    <legend className="sr-only">Destino final da jornada</legend>
                    {channels.map(({ id, title, description, icon: Icon }) => (
                      <label className="onboarding-choice" key={id}>
                        <input className="onboarding-choice__input" type="radio" name="channel" value={id} checked={draft.channel === id} onChange={() => updateDraft("channel", id)} />
                        <span className="onboarding-choice__icon"><Icon aria-hidden="true" /></span>
                        <span><strong>{title}</strong><small>{description}</small></span>
                        <Check className="onboarding-choice__check" aria-hidden="true" />
                      </label>
                    ))}
                  </fieldset>
                </div>
              ) : null}

              <p className="onboarding-error" role="alert" aria-live="polite">{error}</p>
              <div className="onboarding-actions">
                {step > 1 ? <button className="onboarding-back" type="button" onClick={() => { setStep((current) => current - 1); setError(""); }}><ArrowLeft /> Voltar</button> : <span />}
                <button className="virou-button" type="submit">{step === 3 ? "Gerar meu roteiro" : "Continuar"}<ArrowRight /></button>
              </div>
            </form>
          ) : (
            <div className="onboarding-success">
              <span className="onboarding-success__mark"><Check aria-hidden="true" /></span>
              <h1 id="onboarding-title">Seu primeiro roteiro está pronto.</h1>
              <p>Você chegou ao ponto central da SOBE: transformar uma intenção em uma sequência clara até a conversão.</p>
              <div className="onboarding-summary" tabIndex={copyStatus === "error" ? 0 : -1}>{summary}</div>
              <div className="onboarding-success__actions">
                <button className="virou-button" type="button" onClick={copySummary}><Copy /> {copyStatus === "copied" ? "Resumo copiado" : "Copiar meu roteiro"}</button>
                <button className="onboarding-back" type="button" onClick={restart}><RotateCcw /> Criar outro roteiro</button>
              </div>
              <p className="onboarding-copy-status" aria-live="polite">{copyStatus === "copied" ? "O resumo foi copiado para a área de transferência." : copyStatus === "error" ? "Não foi possível copiar automaticamente. Selecione o resumo acima." : "Seu progresso fica salvo neste dispositivo."}</p>
            </div>
          )}
        </section>

        <aside className="onboarding-preview" aria-label="Prévia do roteiro">
          <div className="onboarding-preview__top"><Brand tone="light" /><span>prévia em tempo real</span></div>
          <div className="onboarding-preview__identity">
            <small>{draft.segment || "Seu tipo de negócio"}</small>
            <h2>{draft.businessName || "Seu negócio"}</h2>
            {draft.instagram ? <p>@{draft.instagram}</p> : null}
          </div>
          <div className="onboarding-route">
            {journey.map((item, index) => (
              <div className={index === journey.length - 1 ? "is-result" : ""} key={`${item}-${index}`}>
                <span>{index + 1}</span><p>{item}</p>{index === journey.length - 1 ? <Check aria-hidden="true" /> : <Route aria-hidden="true" />}
              </div>
            ))}
          </div>
          <p className="onboarding-preview__note">Esta é uma demonstração funcional. Publicação, integrações e atendimento ainda não são executados.</p>
        </aside>
      </div>
    </main>
  );
}
