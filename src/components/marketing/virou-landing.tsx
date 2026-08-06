import { Header } from "./header";
import { HeroSection } from "./hero-section";
import { ProblemComparison } from "./problem-comparison";
import { ProductExplanation } from "./product-explanation";
import { AudiencePaths } from "./audience-paths";
import { ExamplesSection } from "./examples-section";
import { TraditionalComparison } from "./traditional-comparison";
import { CreationSteps } from "./creation-steps";
import { CapabilitiesStrip } from "./capabilities-strip";
import { FaqSection } from "./faq-section";
import { FinalCta } from "./final-cta";
import { MarketingFooter } from "./marketing-footer";

export function VirouLanding() {
  return (
    <main className="virou-landing">
      <Header />
      <HeroSection />
      <ProblemComparison />
      <ProductExplanation />
      <AudiencePaths />
      <ExamplesSection />
      <TraditionalComparison />
      <CreationSteps />
      <CapabilitiesStrip />
      <FaqSection />
      <FinalCta />
      <MarketingFooter />
    </main>
  );
}
