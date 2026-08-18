export type DemoStepId = "intent" | "category" | "products" | "quantity" | "identity" | "review";

export type DemoStep = {
  id: DemoStepId;
  title: string;
  prompt: string;
  enabled: boolean;
  required: boolean;
};

export type DemoProduct = {
  id: string;
  name: string;
  price: number;
  enabled: boolean;
  tone: "green" | "berry" | "citrus";
};

export type DemoConfig = {
  businessName: string;
  handle: string;
  welcome: string;
  whatsapp: string;
  steps: DemoStep[];
  products: DemoProduct[];
};

export type DemoEvent = {
  id: string;
  type: "visit" | "start" | "conversion";
  timestamp: string;
  detail: string;
};

export const DEMO_CONFIG_KEY = "virou:demo:casa-de-sucos-mix:config:v1";
export const DEMO_EVENTS_KEY = "virou:demo:casa-de-sucos-mix:events:v1";
export const DEMO_CHANNEL = "virou:demo:casa-de-sucos-mix";

export const defaultDemoConfig: DemoConfig = {
  businessName: "Casa de Sucos Mix",
  handle: "@casadesucosmix",
  welcome: "O que vai refrescar seu dia?",
  whatsapp: "(11) 99999-2026",
  steps: [
    { id: "intent", title: "Intenção", prompt: "O que você deseja fazer hoje?", enabled: true, required: true },
    { id: "category", title: "Categoria", prompt: "Qual tipo de sabor combina com agora?", enabled: true, required: true },
    { id: "products", title: "Produtos", prompt: "Escolha seus produtos favoritos.", enabled: true, required: true },
    { id: "quantity", title: "Quantidade", prompt: "Quantas unidades você deseja?", enabled: true, required: true },
    { id: "identity", title: "Seus dados", prompt: "Como podemos identificar seu pedido?", enabled: true, required: true },
    { id: "review", title: "Revisão", prompt: "Revise antes de preparar a mensagem.", enabled: true, required: true },
  ],
  products: [
    { id: "verde", name: "Suco Verde", price: 9, enabled: true, tone: "green" },
    { id: "morango-laranja", name: "Morango + Laranja", price: 10, enabled: true, tone: "berry" },
    { id: "energia", name: "Combo Energia", price: 12, enabled: true, tone: "citrus" },
  ],
};

export const seededDemoEvents: DemoEvent[] = [
  { id: "seed-1", type: "conversion", timestamp: "2026-08-06T20:41:00.000Z", detail: "Pedido com 2 itens preparado" },
  { id: "seed-2", type: "start", timestamp: "2026-08-06T20:34:00.000Z", detail: "Visitante iniciou a jornada" },
  { id: "seed-3", type: "conversion", timestamp: "2026-08-06T20:18:00.000Z", detail: "Combo Energia enviado" },
];

export const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function isDemoConfig(value: unknown): value is DemoConfig {
  if (!value || typeof value !== "object") return false;
  const config = value as Partial<DemoConfig>;
  return typeof config.businessName === "string"
    && typeof config.handle === "string"
    && typeof config.welcome === "string"
    && typeof config.whatsapp === "string"
    && Array.isArray(config.steps)
    && Array.isArray(config.products);
}

export function isDemoEvents(value: unknown): value is DemoEvent[] {
  return Array.isArray(value) && value.every((event) => (
    event
    && typeof event === "object"
    && typeof event.id === "string"
    && typeof event.type === "string"
    && typeof event.timestamp === "string"
    && typeof event.detail === "string"
  ));
}
