import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  FileText,
  MapPin,
  Menu,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { Brand } from "@/components/ui/brand";
import { JourneySimulation } from "./journey-simulation";
import styles from "./virou-landing.module.css";

const capabilities = [
  { icon: ShoppingBag, label: "Pedidos", detail: "Da escolha ao pedido organizado." },
  { icon: FileText, label: "Orçamentos", detail: "A necessidade chega com contexto." },
  { icon: CalendarDays, label: "Agendamentos", detail: "Serviço, data e próximo passo." },
  { icon: MessageCircle, label: "Atendimento", detail: "A conversa começa mais preparada." },
  { icon: MapPin, label: "Unidades", detail: "Cada pessoa encontra o lugar certo." },
  { icon: BarChart3, label: "Jornada", detail: "Você acompanha avanços e abandonos." },
] as const;

const faqs = [
  [
    "É apenas uma página com links?",
    "Não. A SOBE organiza uma jornada: entende o que a pessoa procura e mostra o próximo passo adequado para chegar a uma ação.",
  ],
  [
    "Preciso trocar as ferramentas que já uso?",
    "Não. A jornada pode encaminhar para os canais que já fazem parte da sua operação, como WhatsApp, agenda, site ou atendimento humano.",
  ],
  [
    "Serve para negócios de qualquer tamanho?",
    "Sim. O roteiro se adapta à forma como cada negócio vende, desde uma conversão rápida até um atendimento que exige mais contexto.",
  ],
  [
    "Preciso saber programar?",
    "Não. Você descreve o negócio, escolhe a ação que deseja gerar e a SOBE organiza o primeiro roteiro para você ajustar.",
  ],
] as const;

function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.brandLink} href="/" aria-label="SOBE — página inicial">
        <Brand tone="light" preload />
      </Link>
      <nav className={styles.desktopNav} aria-label="Navegação principal">
        <a href="#como-funciona">Como funciona</a>
        <a href="#possibilidades">Possibilidades</a>
        <a href="#duvidas">Dúvidas</a>
      </nav>
      <Link className={styles.headerCta} href="/app/onboarding">
        Criar meu roteiro <ArrowRight aria-hidden="true" />
      </Link>
      <details className={styles.mobileMenu}>
        <summary aria-label="Abrir menu"><Menu aria-hidden="true" /></summary>
        <nav aria-label="Navegação mobile">
          <a href="#como-funciona">Como funciona</a>
          <a href="#possibilidades">Possibilidades</a>
          <a href="#duvidas">Dúvidas</a>
          <Link href="/app/onboarding">Criar meu roteiro</Link>
        </nav>
      </details>
    </header>
  );
}

function Hero() {
  return (
    <section className={styles.hero}>
      <Header />
      <div className={styles.heroArtwork} aria-hidden="true">
        <Image
          src="/visuals/attention-gate.png"
          alt=""
          fill
          sizes="(max-width: 760px) 150vw, 72vw"
          preload
        />
      </div>
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.heroContent}>
        <h1>Transforme<br />atração em <span>ação.</span></h1>
        <p>
          A SOBE transforma o link da bio em uma jornada que entende o que cada pessoa procura e a conduz até o próximo passo certo.
        </p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} href="/app/onboarding">
            Criar meu roteiro <ArrowRight aria-hidden="true" />
          </Link>
          <a className={styles.textButton} href="#como-funciona">
            Ver como funciona <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={styles.heroRoute} aria-label="Da atração à ação">
        <div><span>Atração</span><small>A pessoa chega pela bio.</small></div>
        <i aria-hidden="true" />
        <div><span>Intenção</span><small>A SOBE entende o que ela procura.</small></div>
        <i aria-hidden="true" />
        <div className={styles.routeAction}><span>Ação</span><small>O próximo passo fica claro.</small></div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className={styles.problem}>
      <div className={styles.sectionHeading}>
        <h2>Sua bio não precisa ser uma lista de saídas.</h2>
        <p>Quando cada link compete pela atenção, a decisão fica por conta do visitante. A SOBE organiza a escolha e conduz o movimento.</p>
      </div>
      <div className={styles.problemStage}>
        <div className={styles.scattered} aria-label="Atenção dispersa">
          <svg className={styles.scatterRoutes} viewBox="0 0 560 430" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="attention-route-gradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#02E5CD" stopOpacity="0.18" />
                <stop offset="0.38" stopColor="#01D2DF" stopOpacity="0.62" />
                <stop offset="0.72" stopColor="#0186FC" stopOpacity="0.82" />
                <stop offset="1" stopColor="#0054FC" stopOpacity="0.96" />
              </linearGradient>
            </defs>
            <path d="M146 121 C234 118 330 163 560 215" />
            <path d="M414 106 C466 126 505 176 560 215" />
            <path d="M112 224 C224 228 348 205 560 215" />
            <path d="M401 207 C463 205 508 211 560 215" />
            <path d="M171 337 C284 328 396 263 560 215" />
            <path d="M447 335 C491 302 529 253 560 215" />
            <circle className={styles.scatterJunction} cx="485" cy="226" r="3" />
            <circle className={styles.scatterConvergence} cx="553" cy="215" r="5" />
          </svg>
          <span className={`${styles.scatterTag} ${styles.scatterCatalog}`}><i aria-hidden="true" />Catálogo</span>
          <span className={`${styles.scatterTag} ${styles.scatterWhatsapp}`}><i aria-hidden="true" />WhatsApp</span>
          <span className={`${styles.scatterTag} ${styles.scatterServices}`}><i aria-hidden="true" />Serviços</span>
          <span className={`${styles.scatterTag} ${styles.scatterAgenda}`}><i aria-hidden="true" />Agenda</span>
          <span className={`${styles.scatterTag} ${styles.scatterLocation}`}><i aria-hidden="true" />Localização</span>
          <span className={`${styles.scatterTag} ${styles.scatterBudget}`}><i aria-hidden="true" />Orçamento</span>
        </div>
        <div className={styles.aperture} aria-hidden="true"><i /><i /><i /></div>
        <div className={styles.focused}>
          <small>Próximo passo</small>
          <strong>Uma ação adequada para cada intenção.</strong>
          <span><Check aria-hidden="true" /> Decisão guiada</span>
        </div>
      </div>
    </section>
  );
}

function Mechanism() {
  return (
    <section className={styles.mechanism} id="como-funciona">
      <div className={styles.mechanismIntro}>
        <h2>Uma arquitetura para conduzir decisões.</h2>
        <p>A SOBE corta o ruído, organiza o contexto e revela a ação que faz sentido para o visitante e para o negócio.</p>
      </div>
      <div className={styles.mechanismBody}>
        <ol className={styles.steps}>
          <li>
            <span>01</span>
            <div><strong>Entende a intenção</strong><p>A pessoa escolhe o que procura em vez de decifrar uma lista de destinos.</p></div>
          </li>
          <li>
            <span>02</span>
            <div><strong>Organiza o caminho</strong><p>A jornada apresenta somente as informações necessárias para avançar.</p></div>
          </li>
          <li>
            <span>03</span>
            <div><strong>Entrega a ação</strong><p>O visitante chega ao canal certo com mais clareza e contexto.</p></div>
          </li>
        </ol>
        <div className={styles.routeCanvas} aria-label="Fluxo funcional da SOBE">
          <JourneySimulation />
        </div>
      </div>
    </section>
  );
}

function Possibilities() {
  return (
    <section className={styles.possibilities} id="possibilidades">
      <div className={styles.sectionHeading}>
        <h2>A jornada se adapta à forma como você vende.</h2>
        <p>Qualificação entra apenas quando ajuda. Conversão rápida continua rápida. Cada roteiro respeita a operação que já existe.</p>
      </div>
      <div className={styles.capabilityRail}>
        {capabilities.map(({ icon: Icon, label, detail }) => (
          <article key={label}>
            <Icon aria-hidden="true" />
            <strong>{label}</strong>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function BuildRoute() {
  return (
    <section className={styles.buildRoute}>
      <div>
        <h2>Seu primeiro roteiro começa com três decisões.</h2>
        <p>Sem conta obrigatória nesta demonstração. Você estrutura a jornada primeiro e conecta o restante quando estiver pronto.</p>
        <Link className={styles.primaryButton} href="/app/onboarding">
          Estruturar minha jornada <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <ol>
        <li><span>1</span><strong>Como você vende</strong><p>Conte o que oferece e para quem.</p></li>
        <li><span>2</span><strong>Qual ação importa</strong><p>Defina o resultado que a bio deve gerar.</p></li>
        <li><span>3</span><strong>Como a pessoa avança</strong><p>Revise o caminho até o próximo passo.</p></li>
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section className={styles.faq} id="duvidas">
      <h2>O que você precisa saber.</h2>
      <div>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<span aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className={styles.finalCta}>
      <div className={styles.finalPortal} aria-hidden="true"><i /><i /></div>
      <div>
        <h2>A atenção já chegou.<br />Agora faça ela <span>avançar.</span></h2>
        <p>Transforme o link da bio em uma jornada clara até a ação.</p>
        <Link className={styles.primaryButton} href="/app/onboarding">
          Criar meu roteiro <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function SobeLanding() {
  return (
    <main className={styles.page}>
      <Hero />
      <Problem />
      <Mechanism />
      <Possibilities />
      <BuildRoute />
      <Faq />
      <FinalCta />
      <footer className={styles.footer}>
        <Brand tone="light" />
        <p>© 2026 SOBE. Sua bio virou negócio.</p>
        <Link href="/app/onboarding">Criar roteiro <ArrowRight aria-hidden="true" /></Link>
      </footer>
    </main>
  );
}
