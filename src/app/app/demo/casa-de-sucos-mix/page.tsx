import type { Metadata } from "next";
import { DemoStudio } from "@/components/demo/demo-studio";

export const metadata: Metadata = {
  title: "Casa de Sucos Mix — Demo SOBE",
  description: "Personalize uma jornada de pedido e acompanhe conversões simuladas.",
};

export default function CasaDeSucosMixStudioPage() {
  return <DemoStudio />;
}
