import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const layout = readFileSync(resolve(process.cwd(), "src/app/layout.tsx"), "utf8");
const landing = readFileSync(resolve(process.cwd(), "src/components/marketing/virou-landing.tsx"), "utf8");
const brand = readFileSync(resolve(process.cwd(), "src/components/ui/brand.tsx"), "utf8");
const palette = readFileSync(resolve(process.cwd(), "src/components/marketing/virou-landing.module.css"), "utf8");
const simulation = readFileSync(resolve(process.cwd(), "src/components/marketing/journey-simulation.tsx"), "utf8");

describe("SOBE landing", () => {
  it("uses the approved Arquitetura da Atenção direction and the official logo", () => {
    expect(layout).toContain("SOBE — Transforme atração em ação");
    expect(layout).toContain("IMPECCABLE_DIRECTION 430f8e2e");
    expect(landing).toContain("Transforme<br />atração em <span>ação.</span>");
    expect(landing).toContain("/visuals/attention-gate.png");
    expect(brand).toContain("imagens/logos/Logo Simbolo Sobe.png");
    expect(brand).toContain("quality={90}");
    expect(brand).toContain(">SOBE</span>");
    expect(palette).toContain("#02e5cd 0%, #01d2df 34%, #0186fc 68%, #0054fc 100%");
  });

  it("keeps the new narrative order and omits fictitious business examples", () => {
    const sections = ["<Hero />", "<Problem />", "<Mechanism />", "<Possibilities />", "<BuildRoute />", "<Faq />", "<FinalCta />"];
    const positions = sections.map((section) => landing.lastIndexOf(section));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(landing).not.toContain("Casa de Sucos Mix");
    expect(landing).not.toContain("Vértice");
    expect(landing).not.toContain("Clínica Aurora");
    expect(landing).not.toContain("Chalés Serra Clara");
  });

  it("simulates the real choice → capability → action journey without business examples", () => {
    expect(landing).toContain("<JourneySimulation />");
    expect(simulation).toContain("Como podemos ajudar?");
    expect(simulation).toContain("Pedir orçamento");
    expect(simulation).toContain("Escolher um horário");
    expect(simulation).toContain("Ver produtos");
    expect(simulation).toContain("Pronto para o próximo passo?");
    expect(simulation).not.toContain("Casa de Sucos Mix");
    expect(simulation).not.toContain("Vértice");
  });
});
