"use client";
import Script from "next/script";
import { motion } from "motion/react";
import { ApplyButton, Badge } from "./ui";
import { EASE_OUT } from "./motion";
import HeroFx from "./HeroFx";
import LogoBrand from "./LogoBrand";
import { LogoRow, ROW_ONE, ROW_TWO } from "./BrandTrust";

const WISTIA_ID = "pyvaelra9l";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE_OUT, delay },
});

export default function DfyHero() {
  return (
    <>
      <Script src="https://fast.wistia.com/player.js" strategy="afterInteractive" />
      <Script src={`https://fast.wistia.com/embed/${WISTIA_ID}.js`} type="module" strategy="afterInteractive" />

      <section className="relative overflow-hidden pt-6 md:pt-8 pb-16 md:pb-24">
        <HeroFx />

        {/* Funnel page: logo only, no nav links to leak attention.
            Inside the hero so the gradient runs behind it — no black strip. */}
        <header className="relative z-20 mb-10 md:mb-14 flex justify-center">
          <a href="/" aria-label="Supersonic Mails home">
            <LogoBrand preload />
          </a>
        </header>

        <div className="container-page relative z-10 flex flex-col items-center text-center">
          <motion.div {...fadeUp(0)}>
            <Badge
              dot
              // One line on phones: font scales with viewport width, the
              // inherited tracking-wide is dropped, and wrapping is disabled.
              className="!gap-1.5 !px-2.5 !py-1 !text-[length:clamp(8px,2.35vw,10.5px)] whitespace-nowrap uppercase [&>span]:!tracking-normal [&>span:first-child]:!h-2 [&>span:first-child]:!w-2 sm:!gap-2 sm:!px-4 sm:!py-1.5 sm:!text-[13.5px] sm:[&>span]:!tracking-wide sm:[&>span:first-child]:!h-2.5 sm:[&>span:first-child]:!w-2.5"
            >
              For health &amp; wellness brands scaling past $200k/month
            </Badge>
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="font-hero mt-7 md:mt-9 max-w-[1080px] text-white text-[length:clamp(26px,5.2vw,58px)]"
            style={{ lineHeight: 1.08, letterSpacing: "-0.01em" }}
          >
            Cut <span className="text-[#9fb4ff]">Churn in Half</span>, Raise 90-Day LTV:CAC, and Add{" "}
            <span className="grad-shine">$50k–$800k/Month</span>{" "}From Email &amp; SMS in 50 Days or{" "}
            <span className="serif-hero-i text-[#9fb4ff]">LESS</span>, Or We&apos;ll Work for Free.
          </motion.h1>

          <motion.p
            {...fadeUp(0.28)}
            className="font-body mt-6 md:mt-8 max-w-[760px] text-[16px] md:text-[18px] font-medium leading-[1.7] text-[#A7ADBE]"
          >
            We build an <span className="font-semibold text-white">ROI-First Retention System</span> that
            produces <span className="font-semibold text-white">predictable &amp; consistent monthly revenue</span>{" "}
            at a <span className="font-semibold text-[#9fb4ff]">higher profit margin</span>, so your brand keeps
            growing even when Meta doesn&apos;t cooperate.
          </motion.p>

          <motion.p
            {...fadeUp(0.4)}
            className="font-body mt-10 md:mt-12 text-[14px] md:text-[15px] font-semibold uppercase tracking-[0.14em] text-[#AEC4FF]"
          >
            (Step 1: Watch This Video)
          </motion.p>

          {/* VSL */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.5 }}
            className="relative mt-5 w-full max-w-[960px]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 rounded-[32px] opacity-60 blur-[60px]"
              style={{ background: "radial-gradient(closest-side, rgba(51,98,255,0.45), transparent)" }}
            />
            <div className="relative overflow-hidden rounded-[18px] md:rounded-[22px] border border-[#3362FF]/40 bg-[#06091a] p-1.5 md:p-2 shadow-[0_20px_70px_rgba(51,98,255,0.25)]">
              <div className="overflow-hidden rounded-[13px] md:rounded-[16px]">
                <style>{`wistia-player[media-id='${WISTIA_ID}']:not(:defined){background:center / contain no-repeat url('https://fast.wistia.com/embed/medias/${WISTIA_ID}/swatch');display:block;filter:blur(5px);padding-top:65%;}`}</style>
                <wistia-player media-id={WISTIA_ID} aspect="1.5384615384615385"></wistia-player>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.7)} className="mt-10 md:mt-12">
            <ApplyButton label="See If Your Brand Qualifies" />
          </motion.div>
        </div>
      </section>

      {/* Social proof */}
      <section className="relative border-t border-[#3362FF]/40 bg-[#06070B] py-14 md:py-20 select-none">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#3362FF] to-transparent" />
        <p className="container-page text-center font-display text-[20px] sm:text-[26px] md:text-[32px] font-semibold text-white">
          Trusted by <span className="text-[#9fb4ff]">60+</span> Fastest Scaling DTC Brands
        </p>
        <div className="mt-10 md:mt-12 flex flex-col gap-6 md:gap-8">
          <LogoRow logos={ROW_ONE} direction="left" duration="88s" />
          <LogoRow logos={ROW_TWO} direction="right" duration="80s" />
        </div>
      </section>
    </>
  );
}
