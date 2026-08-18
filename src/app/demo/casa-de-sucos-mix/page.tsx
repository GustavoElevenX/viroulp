import type { Metadata } from "next";
import { PublicBio } from "@/components/demo/public-bio";

export const metadata: Metadata = {
  title: "Casa de Sucos Mix — Bio inteligente",
  description: "Demonstração navegável de uma jornada de pedido criada com a SOBE.",
};

export default function CasaDeSucosMixPublicPage() {
  return <PublicBio />;
}
