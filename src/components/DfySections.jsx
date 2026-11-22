"use client";
import { motion } from "motion/react";
import { Reveal, revealSm, container, EASE_OUT } from "./motion";
import { ApplyButton, Badge } from "./ui";

/* ------------------------------------------------------------------ *
 * Sections unique to /dfy. Copy is verbatim from the client's
 * "VSL PAGE" doc; only layout and emphasis are ours.
 * ------------------------------------------------------------------ */

const H2 = "font-display text-white text-[24px] sm:text-[32px] md:text-[44px] font-semibold leading-[1.18]";
const glow = (
  <div
    aria-hidden
    className="pointer-events-none absolute left-1/2 top-16 h-[420px] w-[820px] max-w-[100vw] -translate-x-1/2 rounded-full opacity-[0.2] blur-[130px]"
    style={{ background: "radial-gradient(circle, rgba(51,98,255,0.4) 0%, transparent 70%)" }}
  />
);

function SectionHead({ eyebrow, title, sub, className = "" }) {
  return (
    <Reveal className={`relative z-10 mx-auto mb-10 max-w-[900px] text-center md:mb-14 ${className}`}>
      {eyebrow && <Badge className="mb-5 uppercase !text-[11px] sm:!text-[12.5px]">{eyebrow}</Badge>}
      <h2 className={H2} style={{ letterSpacing: "-0.015em" }}>{title}</h2>
      {sub && (
        <p className="font-body mx-auto mt-5 max-w-[720px] text-[16px] leading-[1.7] text-[#A7ADBE] md:text-[17px]">
          {sub}
        </p>
      )}
    </Reveal>
  );
}

const card = "rounded-[20px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(14,18,40,0.75),rgba(6,8,20,0.9))]";

/* ── 1. Problems ─────────────────────────────────────────────────── */
const PROBLEMS = [
  {
    t: "The growth tax",
    d: "Every extra dollar of ad spend buys a slightly more expensive customer. Revenue rises while profit quietly shrinks.",
  },
  {
    t: "Customers who buy once and disappear",
    d: "Most first-time buyers never place a second order. Subscribers cancel in month two or three, before your product becomes a habit.",
  },
  {
    t: "You “do email,” but it’s not moving the needle",
    d: "You have basic flows and campaigns go out, but email feels flat while competitors pull ahead. A freelancer, a stretched in-house hire or a generalist agency hits send, usually to your whole list. Nobody tests, segments or watches deliverability, so nothing changes.",
  },
  {
    t: "You know the profit is in the second order, but nobody owns it",
    d: "The first order barely breaks even and the real margin comes after it. You know that. What you don’t have is a team that takes retention completely off your plate: no micromanaging, weekly updates, a proven track record with brands like yours, and no charge for every extra email.",
  },
];

export function Problems() {
  return (
    <section className="container-page relative py-16 md:py-24">
      {glow}
      <SectionHead
        eyebrow="The problem"
        title={<>Why Wellness Brands Stop Growing <span className="serif-i text-[#9fb4ff]">Profitably</span> Past $200k/Month</>}
      />
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 mx-auto grid max-w-[1080px] grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
      >
        {PROBLEMS.map((p, i) => (
          <motion.article key={p.t} variants={revealSm} className={`${card} group relative overflow-hidden p-7 md:p-8 transition-colors duration-300 hover:border-[#3362FF]/40`}>
            <span className="font-display text-[44px] font-semibold leading-none text-[#3362FF]/35 transition-colors group-hover:text-[#5B82FF]/70 md:text-[52px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display mt-5 text-[20px] font-semibold leading-snug text-white md:text-[22px]">{p.t}</h3>
            <p className="font-body mt-3 text-[15px] leading-[1.7] text-[#A7ADBE]">{p.d}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

/* ── 2. The math ─────────────────────────────────────────────────── */
const MATH = [
  ["Monthly revenue", "$1M", "$1M"],
  ["Customers buy", "Once, then disappear", "2, 3, 5, 7+ times"],
  ["Monthly ad spend", "~$300k", "~$160k"],
  ["Monthly profit", "~$200k", "~$340k"],
];

export function TheMath() {
  return (
    <section className="container-page relative py-16 md:py-24">
      {glow}
      <SectionHead
        eyebrow="The math"
        title={<>Let&rsquo;s Do Some Math: Two Brands, <span className="serif-i text-[#9fb4ff]">Both Doing $1M/Month</span></>}
      />

      <Reveal className="relative z-10 mx-auto max-w-[980px]">
        <div className="overflow-hidden rounded-[22px] border border-white/[0.09]">
          {/* header */}
          <div className="grid grid-cols-[1fr_1fr_1fr] text-[12px] sm:text-[14px] md:text-[15px]">
            <div className="bg-white/[0.02] p-3 sm:p-5" />
            <div className="border-l border-white/[0.08] bg-white/[0.03] p-3 text-center sm:p-5">
              <p className="font-display font-semibold text-white/80">Brand A</p>
              <p className="font-body mt-1 text-[11px] text-[#7B8399] sm:text-[13px]">No retention system</p>
            </div>
            <div className="border-l border-[#3362FF]/40 bg-[#3362FF]/[0.14] p-3 text-center sm:p-5">
              <p className="font-display font-semibold text-white">Brand B</p>
              <p className="font-body mt-1 text-[11px] text-[#AEC4FF] sm:text-[13px]">ROI-First Retention System</p>
            </div>
          </div>
          {MATH.map(([label, a, b], i) => {
            const last = i === MATH.length - 1;
            return (
              <div key={label} className="grid grid-cols-[1fr_1fr_1fr] border-t border-white/[0.08] text-[13px] sm:text-[15px] md:text-[16px]">
                <div className="font-body bg-white/[0.02] p-3 font-medium text-[#A7ADBE] sm:p-5">{label}</div>
                <div className={`font-body border-l border-white/[0.08] p-3 text-center text-white/70 sm:p-5 ${last ? "font-display text-[16px] font-semibold sm:text-[22px]" : ""}`}>{a}</div>
                <div className={`font-body border-l border-[#3362FF]/40 bg-[#3362FF]/[0.08] p-3 text-center font-semibold text-white sm:p-5 ${last ? "font-display text-[16px] text-[#9fb4ff] sm:text-[22px]" : ""}`}>{b}</div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="relative z-10 mx-auto mt-10 max-w-[820px] text-center">
        <p className="font-body text-[16px] leading-[1.75] text-[#A7ADBE] md:text-[18px]">
          Brand B spends about <span className="font-semibold text-white">$140k less on ads</span> and makes about{" "}
          <span className="font-semibold text-[#9fb4ff]">$140k more profit, every month</span>. That means it can pay more for
          customers, win the auctions, survive a bad quarter on Meta and command a higher valuation when it&rsquo;s time to raise or sell.
        </p>
        <p className="font-display mt-6 text-[18px] font-semibold leading-snug text-white md:text-[22px]">
          Same revenue, same product, same ad account. The only difference is what happens{" "}
          <span className="serif-i text-[#9fb4ff]">after the first order.</span>
        </p>
      </Reveal>
    </section>
  );
}

/* ── 3. The system + first 50 days ───────────────────────────────── */
const TIMELINE = [
  {
    when: "Hours 0–48",
    title: "We audit your entire funnel and launch your first email",
    part: "Part 1: Profit Baseline",
    bullets: [
      "Your store: website, Shopify and conversion path",
      "Your Klaviyo account: flows, campaigns, pop-ups, list growth, deliverability",
      "Your ads: the Meta and Google angles and offers that are already winning",
      "Your numbers: repeat rate, 90-day LTV:CAC, churn and margin per order",
    ],
    note: "Your first email goes live within 48 hours, fully on brand.",
  },
  {
    when: "Days 2–10",
    title: "We rebuild the system that wins the second order",
    part: "Part 2: Habit Engine",
    body: [
      "Say your best-seller is a 30-serving supplement and your reorder email fires on day 45. By then, many customers have bought elsewhere. We move it to around day 25, when they’re running low and still loyal.",
      "We rebuild your onboarding so customers know how and when to use the product, what to expect, and why your ingredients matter. Everything stays compliant. Every core flow is live by day 10, segmented by traffic source and purchase count.",
    ],
  },
  {
    when: "Days 10–30",
    title: "We stop guessing",
    part: "Part 3: Testing Engine",
    body: [
      "Unlimited A/B testing across flows, campaigns and pop-ups. Winning insights go to your ads team, so your emails and ads finally tell the same story. For subscription brands, we plug churn with renewal reminders, skip/swap/pause offers, cancellation saves and win-backs.",
    ],
  },
  {
    when: "Days 30–50",
    title: "We grow revenue without discounting",
    part: "Part 4: Margin Expansion",
    body: [
      "Bundles, cross-sells, VIP and loyalty programs, education-led launches, and SMS only when customers are ready to buy, all on a calendar you approve.",
    ],
  },
  {
    when: "Day 50",
    title: "We review your numbers together",
    body: [
      "We check results against the target we agreed on in writing. Hit it, and we keep scaling. Miss it, and you stop paying while we keep working for free until we do.",
    ],
    highlight: true,
  },
  {
    when: "The whole time",
    title: "No micromanaging",
    body: [
      "Weekly reports, a monthly Loom walkthrough, and direct access to your team on Slack or WhatsApp. Unlimited emails, with no surprise invoices.",
    ],
  },
];

export function SystemIntro() {
  return (
    <section className="container-page relative py-16 md:py-24">
      {glow}
      <SectionHead
        title={<>So How Does a Brand A Become a Brand B, <span className="serif-i text-[#9fb4ff]">in 50 Days?</span></>}
      />
      <Reveal className={`${card} relative z-10 mx-auto max-w-[900px] overflow-hidden p-8 text-center md:p-12`}>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#3362FF] to-transparent" />
        <p className="font-body text-[12px] font-semibold uppercase tracking-[0.22em] text-[#8FA9FF]">With the</p>
        <h3 className="font-hero mt-3 text-[28px] leading-[1.1] text-white md:text-[44px]">
          <span className="grad-shine">ROI-First</span>{" "}Retention System
        </h3>
        <p className="font-body mx-auto mt-6 max-w-[680px] text-[16px] leading-[1.75] text-[#A7ADBE] md:text-[18px]">
          It&rsquo;s an email and SMS system measured on one thing,{" "}
          <span className="font-semibold text-white">incremental profit</span>, not opens, clicks or Klaviyo&rsquo;s attribution
          number. It turns customers you&rsquo;ve already paid for into your most profitable revenue, every month.
        </p>
        <p className="font-body mt-6 text-[15px] font-medium text-[#AEC4FF] md:text-[16px]">
          Here&rsquo;s exactly how it works. Imagine you&rsquo;re doing $1M a month and you join us today.
        </p>
      </Reveal>
    </section>
  );
}

export function FirstFiftyDays() {
  return (
    <section className="container-page relative py-16 md:py-24">
      {glow}
      <SectionHead
        eyebrow="The timeline"
        title={<>Your First <span className="serif-i text-[#9fb4ff]">50 Days</span> With Supersonic Mails</>}
      />

      <div className="relative z-10 mx-auto max-w-[920px]">
        {/* rail */}
        <div aria-hidden className="absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-[#3362FF] via-[#3362FF]/40 to-transparent md:left-[19px]" />
        <ol className="flex flex-col gap-6 md:gap-8">
          {TIMELINE.map((s, i) => (
            <motion.li
              key={s.when}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="relative pl-12 md:pl-16"
            >
              <span className="absolute left-0 top-6 grid h-[31px] w-[31px] place-items-center rounded-full border border-[#3362FF]/60 bg-[#0A1230] font-display text-[12px] font-semibold text-[#AEC4FF] shadow-[0_0_16px_rgba(51,98,255,0.5)] md:h-[39px] md:w-[39px] md:text-[14px]">
                {i + 1}
              </span>
              <div className={`${card} p-6 md:p-8 ${s.highlight ? "!border-[#3362FF]/50 shadow-[0_0_40px_-12px_rgba(51,98,255,0.6)]" : ""}`}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-body rounded-full bg-[#3362FF]/15 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#AEC4FF]">
                    {s.when}
                  </span>
                  {s.part && (
                    <span className="font-body text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7B8399]">{s.part}</span>
                  )}
                </div>
                <h3 className="font-display mt-4 text-[20px] font-semibold leading-snug text-white md:text-[24px]">{s.title}</h3>
                {s.bullets && (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="font-body flex gap-3 text-[15px] leading-[1.6] text-[#A7ADBE]">
                        <Check />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.body?.map((p) => (
                  <p key={p.slice(0, 20)} className="font-body mt-3 text-[15px] leading-[1.7] text-[#A7ADBE]">{p}</p>
                ))}
                {s.note && <p className="font-body mt-4 text-[15px] font-semibold text-white">{s.note}</p>}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>

      <Reveal className="relative z-10 mt-12 flex justify-center md:mt-14">
        <ApplyButton label="See If Your Brand Qualifies" />
      </Reveal>
    </section>
  );
}

function Check({ className = "" }) {
  return (
    <span className={`mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-[#3362FF]/40 bg-[#3362FF]/15 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-[10px] w-[10px]" fill="none" aria-hidden>
        <path d="M5 12.5L9.8 17L19 7.5" stroke="#A9C0FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Cross() {
  return (
    <span className="mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03]">
      <svg viewBox="0 0 24 24" className="h-[9px] w-[9px]" fill="none" aria-hidden>
        <path d="M7 7L17 17M17 7L7 17" stroke="#7B8399" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/* ── 4. Why it's different ───────────────────────────────────────── */
const DIFF = [
  ["Klaviyo-attributed revenue", "Incremental revenue, proven with a holdout group"],
  ["Discounts to make campaigns work", "Habits, education and bundles that protect margin"],
  ["One welcome series for everyone", "Flows segmented by source, purchase count and product"],
  ["A generalist juggling 15–20 brands", "A senior strategist with no more than 4 brands"],
  ["Weeks before anything changes", "First email live in 48 hours"],
  ["“Trust us”", "Hit the target in 50 days, or we work for free"],
];

export function WhyDifferent() {
  return (
    <section className="container-page relative py-16 md:py-24">
      {glow}
      <SectionHead
        eyebrow="Why it's different"
        title={<>This Isn&rsquo;t &ldquo;More Emails.&rdquo; It&rsquo;s a <span className="serif-i text-[#9fb4ff]">Better Way</span> to Run Retention.</>}
      />
      {/* Phones: a two-column table squeezes each cell to ~3 words a line.
          Stacked "before → after" cards read calmly and keep the contrast. */}
      <div className="relative z-10 mx-auto flex max-w-[460px] flex-col gap-3.5 sm:hidden">
        {DIFF.map(([a, b]) => (
          <motion.div
            key={a}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#080B1C]"
          >
            <div className="font-body flex items-start gap-3 px-5 pb-3.5 pt-4 text-[14px] leading-[1.55] text-[#7B8399]">
              <Cross />
              <span className="line-through decoration-white/20">{a}</span>
            </div>
            <div className="font-body flex items-start gap-3 border-t border-[#3362FF]/30 bg-[#3362FF]/[0.1] px-5 py-4 text-[15px] font-medium leading-[1.55] text-white">
              <Check />
              <span>{b}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <Reveal className="relative z-10 mx-auto hidden max-w-[1000px] sm:block">
        <div className="overflow-hidden rounded-[22px] border border-white/[0.09]">
          <div className="grid grid-cols-2">
            <div className="font-display bg-white/[0.03] p-4 text-[14px] font-semibold text-white/70 sm:p-6 sm:text-[17px]">
              What you&rsquo;ve probably had
            </div>
            <div className="font-display border-l border-[#3362FF]/40 bg-[#3362FF]/[0.16] p-4 text-[14px] font-semibold text-white sm:p-6 sm:text-[17px]">
              The ROI-First Retention System
            </div>
          </div>
          {DIFF.map(([a, b]) => (
            <motion.div
              key={a}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="grid grid-cols-2 border-t border-white/[0.08]"
            >
              <div className="font-body flex gap-2.5 p-4 text-[13.5px] leading-[1.55] text-[#8A90A2] sm:gap-3 sm:p-6 sm:text-[15.5px]">
                <Cross />
                <span>{a}</span>
              </div>
              <div className="font-body flex gap-2.5 border-l border-[#3362FF]/40 bg-[#3362FF]/[0.07] p-4 text-[13.5px] font-medium leading-[1.55] text-white sm:gap-3 sm:p-6 sm:text-[15.5px]">
                <Check />
                <span>{b}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ── 5. What you get ─────────────────────────────────────────────── */
const GET = [
  { t: "Full-funnel audit", b: ["Website, Shopify, Klaviyo and ads", "Key metrics: repeat rate, 90-day LTV:CAC, churn, margin per order", "A clear map of every leak and what it’s worth"] },
  { t: "Unlimited emails, no extra charge", b: ["Unlimited flows and campaigns", "Free product launch campaigns", "Any future emails at no extra cost"] },
  { t: "Full retention management", b: ["Repeat purchase and replenishment flows", "Churn management for subscription brands", "High-converting pop-up, continuously tested", "Segmentation, deliverability and list health"] },
  { t: "Unlimited A/B testing", b: ["Across flows, campaigns and pop-ups, every month"] },
  { t: "Done for you, end to end", b: ["Strategy, compliant copywriting, custom design and Klaviyo implementation", "Monthly campaign calendar, approved by you"] },
  { t: "A senior team of five", b: ["Strategist, researcher, copywriter, designer, and Sam, the founder", "No more than 4 brands per strategist"] },
  { t: "Communication you never chase", b: ["Weekly reports, or whenever you want one", "Instant support on Slack or WhatsApp"] },
  { t: "Transparent pricing", b: ["One flat monthly retainer", "No percentage of revenue, no hidden fees, no long-term contract"] },
];

export function WhatYouGet() {
  return (
    <section className="container-page relative py-16 md:py-24">
      {glow}
      <SectionHead
        title={<>What Will <span className="serif-i text-[#9fb4ff]">You Get</span></>}
        sub={<span className="font-semibold text-[#AEC4FF]">(Hint: It&rsquo;s a GOLDMINE)</span>}
      />
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.08 }}
        className="relative z-10 mx-auto grid max-w-[1120px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {GET.map((g, i) => (
          <motion.article key={g.t} variants={revealSm} className={`${card} p-6 transition-colors duration-300 hover:border-[#3362FF]/40`}>
            <span className="font-display grid h-9 w-9 place-items-center rounded-lg border border-[#3362FF]/40 bg-[#3362FF]/15 text-[14px] font-semibold text-[#AEC4FF]">
              {i + 1}
            </span>
            <h3 className="font-display mt-4 text-[18px] font-semibold leading-snug text-white">{g.t}</h3>
            <ul className="mt-3.5 flex flex-col gap-2.5">
              {g.b.map((x) => (
                <li key={x} className="font-body flex gap-2.5 text-[14px] leading-[1.6] text-[#A7ADBE]">
                  <Check />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
      <Reveal className="relative z-10 mt-12 flex justify-center md:mt-14">
        <ApplyButton label="Book a Free Audit" />
      </Reveal>
    </section>
  );
}

/* ── 6. Guarantee + next step ────────────────────────────────────── */
export function GuaranteeClose() {
  return (
    <section className="container-page relative py-16 md:py-24">
      <Reveal
        className="relative overflow-hidden rounded-[28px] border border-[#3362FF]/40 px-6 py-14 text-center md:px-16 md:py-20"
        style={{ background: "radial-gradient(ellipse at top, rgba(51,98,255,0.28), rgba(6,8,20,0.95) 65%)" }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#5B82FF] to-transparent" />
        <span className="mx-auto grid h-[64px] w-[64px] place-items-center rounded-2xl" style={{ background: "linear-gradient(180deg,#2b4bff,#0a1a66)", boxShadow: "0 0 30px rgba(51,98,255,0.6)" }}>
          <svg width="28" height="32" viewBox="0 0 24 26" fill="none" aria-hidden>
            <path d="M12 1 21 5v7c0 6-4 10-9 12-5-2-9-6-9-12V5l9-4Z" fill="#fff" opacity="0.15" />
            <path d="M12 1 21 5v7c0 6-4 10-9 12-5-2-9-6-9-12V5l9-4Z" stroke="#fff" strokeWidth="1.4" />
            <path d="m8 12 3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="font-hero mx-auto mt-7 max-w-[860px] text-[28px] uppercase leading-[1.08] text-white md:text-[52px]">
          Get Your <span className="grad-shine">ROI Back</span> in 50 Days or Less
        </h2>
        <p className="font-body mx-auto mt-5 max-w-[620px] text-[16px] leading-[1.7] text-[#A7ADBE] md:text-[18px]">
          If we don&rsquo;t hit it, you stop paying and we keep working for free until we do.
        </p>
        <div className="mt-9 flex justify-center">
          <ApplyButton label="See If Your Brand Qualifies" />
        </div>
      </Reveal>
    </section>
  );
}

const STEPS = [
  "Apply. It takes 2 minutes.",
  "Book a 1-on-1 call with Sam.",
  "See every leak in your funnel, how to fix it and what it’s worth, yours to keep either way.",
];

export function NextStep() {
  return (
    <section className="container-page relative pb-20 pt-4 md:pb-28">
      {glow}
      <SectionHead
        eyebrow="Your next step"
        title={<>A Free 45-Minute <span className="serif-i text-[#9fb4ff]">Retention Audit</span></>}
        className="!mb-10"
      />
      <motion.ol
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto grid max-w-[1000px] grid-cols-1 gap-5 md:grid-cols-3"
      >
        {STEPS.map((s, i) => (
          <motion.li key={s} variants={revealSm} className={`${card} p-6 text-center md:p-7`}>
            <span className="font-display mx-auto grid h-10 w-10 place-items-center rounded-full border border-[#3362FF]/50 bg-[#3362FF]/15 text-[15px] font-semibold text-[#AEC4FF]">
              {i + 1}
            </span>
            <p className="font-body mt-4 text-[15.5px] font-medium leading-[1.6] text-white">{s}</p>
          </motion.li>
        ))}
      </motion.ol>
      <Reveal className="relative z-10 mt-12 flex justify-center">
        <ApplyButton label="See If Your Brand Qualifies" />
      </Reveal>
      <Reveal className="relative z-10 mx-auto mt-12 max-w-[760px] rounded-[16px] border border-white/[0.08] bg-white/[0.02] p-6 text-center md:p-7">
        <p className="font-body text-[15px] leading-[1.75] text-[#A7ADBE] md:text-[16px]">
          <span className="font-display font-semibold text-white">P.S.</span>{" "}We take on only{" "}
          <span className="font-semibold text-white">3 new brands a month</span>{" "}so every client gets a senior team. Every month
          without a retention system is another month paying Meta for growth you&rsquo;ve already earned.
        </p>
      </Reveal>
    </section>
  );
}

/* ── FAQ copy ────────────────────────────────────────────────────── */
export const DFY_FAQ = [
  { q: "We already have an agency or an in-house person. Why switch?", a: "If it were working, your repeat rate would be moving. The free audit shows what’s being missed and what it’s costing you. If your setup is strong, we’ll tell you." },
  { q: "Email is already 30%+ of our revenue. Is there room to grow?", a: "Usually more than you think. Attributed and incremental revenue are often far apart, and we’ll show you the gap on the call." },
  { q: "How fast will we see results?", a: "Your first email goes live in 48 hours and every core flow in 10 days. Most brands see real movement within 30 days." },
  { q: "What does the guarantee cover?", a: "One target, agreed in writing: incremental revenue, churn rate or 90-day LTV. Miss it within 50 days, and you stop paying while we keep working until we hit it." },
  { q: "Is there a long-term contract?", a: "No. It’s month to month. If we’re not making you money, you shouldn’t have to stay." },
  { q: "Will you get our brand voice and compliance right?", a: "We study your past emails, brand guidelines, reviews, ads and ingredients. Compliance-trained copywriters write everything, and every email is reviewed before you see it." },
  { q: "How much of our time will this take?", a: "No Micromanaging at all. All DFY." },
  { q: "Do you charge extra for more emails?", a: "Never. Flows, campaigns and launches are all unlimited." },
  { q: "What does it cost?", a: "One flat monthly fee based on your size and goals. We only make an offer if the math clearly works, and the guarantee protects you if it doesn’t." },
];
