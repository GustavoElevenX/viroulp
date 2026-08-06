import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = [
  "src/app/layout.tsx",
  "src/components/marketing/virou-landing.tsx",
  "src/components/marketing/hero-section.tsx",
  "src/components/marketing/marketing-footer.tsx",
].map((file) => readFileSync(resolve(process.cwd(), file), "utf8")).join("\n");

describe("Virou landing", () => {
  it("uses the Virou public identity and approved hero copy", () => {
    expect(source).toContain("Virou — Sua bio virou negócio");
    expect(source).toContain("Transforme o link da sua bio em");
    expect(source).not.toContain("SmartBio");
  });

  it("keeps the required section order", () => {
    const composition = readFileSync(resolve(process.cwd(), "src/components/marketing/virou-landing.tsx"), "utf8");
    const sections = ["HeroSection", "ProblemComparison", "ProductExplanation", "AudiencePaths", "ExamplesSection", "TraditionalComparison", "CreationSteps", "CapabilitiesStrip", "FaqSection", "FinalCta", "MarketingFooter"];
    const positions = sections.map((section) => composition.lastIndexOf(`<${section}`));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(positions.every((position) => position >= 0)).toBe(true);
  });
});
