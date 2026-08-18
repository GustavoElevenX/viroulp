import type { Metadata } from "next";
import { OnboardingFlow, type GoalId } from "@/components/onboarding/onboarding-flow";

export const metadata: Metadata = {
  title: "Crie seu primeiro roteiro — SOBE",
  description: "Monte uma primeira jornada comercial para a bio do seu negócio.",
};

const validGoals = new Set<GoalId>(["vender", "orcamentos", "agendar", "qualificar"]);

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ modelo?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedGoal = Array.isArray(params.modelo) ? params.modelo[0] : params.modelo;
  const initialGoal = requestedGoal && validGoals.has(requestedGoal as GoalId)
    ? requestedGoal as GoalId
    : undefined;

  return <OnboardingFlow initialGoal={initialGoal} />;
}
