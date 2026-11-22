import DfyHero from "@/components/DfyHero";
import StatsPartners from "@/components/StatsPartners";
import CaseStudies from "@/components/CaseStudies";
import ShortsShowcase from "@/components/ShortsShowcase";
import TrustReviews from "@/components/TrustReviews";
import DesignShowcase from "@/components/DesignShowcase";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import {
  Problems,
  TheMath,
  SystemIntro,
  FirstFiftyDays,
  WhyDifferent,
  WhatYouGet,
  GuaranteeClose,
  NextStep,
  DFY_FAQ,
} from "@/components/DfySections";

export const metadata = {
  title: "Done-For-You Retention System | Supersonic Mails",
  description:
    "For health & wellness brands scaling past $200k/month: cut churn in half and add $50k–$800k/month from email & SMS in 50 days or less, or we work for free.",
  alternates: { canonical: "/dfy" },
};

// Section order follows the client's "VSL PAGE" doc top to bottom.
export default function DfyPage() {
  return (
    <>
      <main className="overflow-x-clip">
        <DfyHero />
        <div className="pt-6 md:pt-4">
          <StatsPartners
            eyebrow="Proven results"
            title={
              <>
                Multiple <span className="serif-i">Eight Figures</span>{" "}In Revenue Generated From Email &amp; SMS
              </>
            }
            subtitle={null}
            centered
            pull={false}
          />
        </div>
        <Problems />
        <TheMath />
        <SystemIntro />
        <FirstFiftyDays />
        <WhyDifferent />
        <CaseStudies
          title="We’ve Used This Exact System to Generate Multiple Eight Figures Through Email & SMS"
          subtitle="Here’s what it looked like for some of our clients."
          ctaLabel="Get Your Free Retention Audit"
        />
        <ShortsShowcase
          eyebrow="Testimonials"
          title="Don’t Take Our Word for It. Hear It From Them."
          showCta={false}
        />
        <TrustReviews title={null} blurb={null} showTrustRow={false} />
        <DesignShowcase
          eyebrow="Our work"
          title={
            <>
              Emails That Look Like Your Brand and{" "}
              <span className="serif-i text-[#9fb4ff]">Sell Like a Sales Channel</span>
            </>
          }
          ctaLabel="See If Your Brand Qualifies"
        />
        <Faq items={DFY_FAQ} title="Questions You’re Probably Asking" />
        <WhatYouGet />
        <GuaranteeClose />
        <NextStep />
      </main>
      <Footer />
    </>
  );
}
