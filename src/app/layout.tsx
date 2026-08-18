import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description =
  "Transforme a atenção que chega pela bio em uma jornada clara até a próxima ação comercial.";

const directionContract = `
IMPECCABLE_DIRECTION 430f8e2e
THESIS: A atenção difusa é recortada até virar uma ação clara; recusamos o hero SaaS com celular e uma parede de cards.
OWN-WORLD: Noite mineral, nuvens brancas, cortes prateados, índigo para percurso e verde mint para ação; placas têm cantos recortados e linhas técnicas finas.
STORY: O visitante entende que a SOBE organiza a intenção, acredita que a jornada respeita sua operação e inicia o próprio roteiro.
FIRST VIEWPORT: Headline e CTAs ocupam a esquerda; um portal de nuvens domina a direita; atração, intenção e ação formam a linha inferior.
FORM: Arquitetura da Atenção, alternativa escolhida pelo usuário, seed 430f8e2e.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
`.trim();

export const metadata: Metadata = {
  title: "SOBE — Transforme atração em ação",
  description,
  openGraph: {
    title: "SOBE — Transforme atração em ação",
    description,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#07172F", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.currentScript?.parentNode?.insertBefore(document.createComment(${JSON.stringify(directionContract)}), document.currentScript);`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
