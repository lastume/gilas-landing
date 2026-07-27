import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { BookingDemoSection } from '@/components/sections/BookingDemoSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { LifecycleSection } from '@/components/sections/LifecycleSection';
import { WorkspaceSection } from '@/components/sections/WorkspaceSection';
import { RevealProvider } from '@/components/ui/RevealProvider';
import { SkipLink } from '@/components/ui/SkipLink';

/**
 * Section order.
 *
 * Rationale (informed by the UUPM "Product Demo + Features" and
 * "Conversion-Optimized" landing patterns, adapted for a non-technical
 * audience):
 *
 *  1. Hero — headline, CTAs, immediate product preview.
 *  2. Value strip (inside the hero) — four verifiable facts, in place of the
 *     reference layout's partner-logo row.
 *  3. Booking demo — the working artefact, placed early: for a salon owner,
 *     *seeing* the customer flow is more persuasive than a feature list.
 *  4. Features — the full capability map, once interest exists.
 *  5. Lifecycle (3D) — how the pieces connect; answers "will I have to
 *     re-enter everything?".
 *  6. Workspace — three real panel views behind tabs.
 *  7. How it works — the effort question, right before the ask.
 *  8. FAQ — objection handling, standing in for the testimonials this page
 *     cannot honestly show.
 *  9. Final CTA — the form plus one last product preview.
 */
export default function HomePage() {
  return (
    <>
      <SkipLink />
      <RevealProvider />
      <SiteHeader />

      <main id="main">
        <HeroSection />
        <BookingDemoSection />
        <FeaturesSection />
        <LifecycleSection />
        <WorkspaceSection />
        <HowItWorksSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <SiteFooter />
    </>
  );
}
