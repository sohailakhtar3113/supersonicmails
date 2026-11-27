"use client";
import { useState } from "react";

/** Footer email capture → /api/subscribe → MailerLite "EMAIL LIST" group. */
export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [msg, setMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("done");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMsg(err.message);
    }
  }

  return (
    <div className="w-full max-w-[460px]">
      <p className="font-display text-[17px] font-semibold text-white">Get retention teardowns in your inbox</p>
      <p className="font-body mt-1.5 text-[14px] text-[#8A90A2]">Real flows, real numbers. No spam, unsubscribe anytime.</p>

      {status === "done" ? (
        <p role="status" className="font-body mt-4 rounded-xl border border-[#37E17B]/30 bg-[#37E17B]/10 px-4 py-3 text-[14.5px] font-medium text-[#8BF0B4]">
          You&rsquo;re in. Check your inbox.
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="footer-email" className="sr-only">Email address</label>
          <input
            id="footer-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@brand.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={status === "error"}
            aria-describedby={msg ? "footer-email-msg" : undefined}
            className="font-body h-12 min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0A0E22] px-4 text-[15px] text-white placeholder:text-[#5E6478] outline-none transition-colors focus:border-[#3362FF]/70 focus:ring-2 focus:ring-[#3362FF]/25"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="font-display h-12 shrink-0 rounded-xl bg-[#3362FF] px-6 text-[15px] font-semibold text-white shadow-[0_0_20px_rgba(51,98,255,0.35)] transition hover:bg-[#4a74ff] disabled:cursor-wait disabled:opacity-70"
          >
            {status === "loading" ? "Subscribing…" : "Subscribe"}
          </button>
        </form>
      )}
      {msg && (
        <p id="footer-email-msg" role="alert" className="font-body mt-2 text-[13.5px] text-[#FF8A8A]">{msg}</p>
      )}
    </div>
  );
}
