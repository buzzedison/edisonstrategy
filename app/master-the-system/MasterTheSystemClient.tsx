"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Mail, Wrench } from "lucide-react";
import { Reveal } from "@/app/components/MotionPrimitives";

const issueSections = [
  {
    number: "01",
    title: "The constraint",
    description: "One pattern quietly making the business slower, heavier, or more dependent on you.",
  },
  {
    number: "02",
    title: "The principle",
    description: "A clear way to think about the problem without hiding behind a fashionable playbook.",
  },
  {
    number: "03",
    title: "The move",
    description: "One action you can take this week to improve how the company thinks, sells, or operates.",
  },
];

function LetterSignup({ dark = false }: { dark?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setState("sending");
    setError("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName: name, email, source: "master_the_system" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not subscribe you.");
      setState("sent");
    } catch (submitError) {
      setState("idle");
      setError(submitError instanceof Error ? submitError.message : "Something went wrong. Please try again.");
    }
  };

  if (state === "sent") {
    return (
      <div className={`rounded-3xl border p-7 ${dark ? "border-white/15 bg-white/[0.06]" : "border-black/10 bg-[#f4f2ec]"}`}>
        <CheckCircle2 className={`h-9 w-9 ${dark ? "text-white" : "text-black/55"}`} />
        <h3 className="mt-5 text-2xl font-medium tracking-[-0.03em]">You&rsquo;re on the list.</h3>
        <p className={`mt-3 leading-relaxed ${dark ? "text-white/70" : "text-black/62"}`}>
          Check your inbox for a welcome note. The next useful operating idea arrives with the weekly send.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={dark ? "footer-name" : "hero-name"} className="sr-only">First name</label>
          <input
            id={dark ? "footer-name" : "hero-name"}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoComplete="given-name"
            placeholder="First name"
            className={`w-full rounded-full border px-5 py-4 text-sm outline-none transition ${
              dark
                ? "border-white/15 bg-white/[0.08] text-white placeholder:text-white/45 focus:border-white/25"
                : "border-black/12 bg-white text-[#111111] placeholder:text-black/38 focus:border-black/25 focus:ring-2 focus:ring-black/20/20"
            }`}
          />
        </div>
        <div>
          <label htmlFor={dark ? "footer-email" : "hero-email"} className="sr-only">Email address</label>
          <input
            id={dark ? "footer-email" : "hero-email"}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            placeholder="Email address"
            className={`w-full rounded-full border px-5 py-4 text-sm outline-none transition ${
              dark
                ? "border-white/15 bg-white/[0.08] text-white placeholder:text-white/45 focus:border-white/25"
                : "border-black/12 bg-white text-[#111111] placeholder:text-black/38 focus:border-black/25 focus:ring-2 focus:ring-black/20/20"
            }`}
          />
        </div>
      </div>
      {error && <p className={`text-sm font-semibold ${dark ? "text-[#f2a294]" : "text-red-700"}`}>{error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-60 ${
          dark
            ? "bg-[#f4f2ec] text-[#111111] hover:bg-white"
            : "bg-[#111111] text-[#f4f2ec] hover:bg-[#232320]"
        }`}
      >
        {state === "sending" ? "Joining…" : "Join the weekly letter"}
        {state !== "sending" && (
          <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${dark ? "text-black/55" : "text-white"}`} />
        )}
      </button>
      <p className={`text-center text-xs ${dark ? "text-white/45" : "text-black/48"}`}>
        Free. One thoughtful email a week. Unsubscribe anytime.
      </p>
    </form>
  );
}

export default function MasterTheSystemClient() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] pt-24 text-[#111111] selection:bg-[#111110] selection:text-[#faf9f6]">
      <main>
        <section className="px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
          <div className="mx-auto grid max-w-6xl gap-14 border-b border-black/15 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:pb-24">
            <Reveal>
              <p className="eyebrow text-black/50">A weekly letter for founders</p>
              <h1 className="page-display mt-7">
                Master<br />the System.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-black/62 sm:text-2xl">
                One precise idea each week for building a company that can think, sell, and move without waiting for you.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="surface-card rounded-[1.75rem] p-7 sm:p-9">
                <div className="mb-7 flex items-center gap-3.5 border-b border-black/10 pb-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f4f2ec] text-black/55">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">Every Thursday morning</p>
                    <p className="text-xs text-black/50">Five minutes. One practical move.</p>
                  </div>
                </div>
                <LetterSignup />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Reveal className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow text-black/50">Why it exists</p>
              <h2 className="section-display mt-5">
                Most founder advice adds work.
              </h2>
            </div>
            <div className="max-w-3xl text-xl leading-relaxed text-black/65">
              <p>
                Master the System is about removing the work that should never have depended on you. No motivational theatre. No borrowed playbook presented as universal truth.
              </p>
              <p className="mt-6">
                Each issue starts with a real operating constraint, explains the principle underneath it, and ends with one move your team can actually make.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="border-y border-black/10 bg-[#ece8df]/55 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12 max-w-3xl">
              <p className="eyebrow text-black/50">Inside each issue</p>
              <h2 className="section-display mt-5">
                A short letter with a job to do.
              </h2>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {issueSections.map((section) => (
                <article key={section.number} className="surface-card rounded-[1.5rem] p-8 sm:p-10">
                  {section.number}
                  <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em]">{section.title}</h3>
                  <p className="mt-4 leading-7 text-black/62">{section.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="surface-card rounded-[1.75rem] p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f4f2ec] text-black/55">
                <Clock3 className="h-5 w-5" />
              </span>
              <h2 className="mt-8 text-3xl font-medium tracking-[-0.035em]">Written for a real Thursday.</h2>
              <p className="mt-4 text-lg leading-relaxed text-black/62">
                Short enough to read before the day takes over. Substantial enough to change a conversation, meeting, or decision.
              </p>
            </div>
            <div className="surface-card rounded-[1.75rem] p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f4f2ec] text-black/55">
                <Wrench className="h-5 w-5" />
              </span>
              <h2 className="mt-8 text-3xl font-medium tracking-[-0.035em]">Made to be used.</h2>
              <p className="mt-4 text-lg leading-relaxed text-black/62">
                Frameworks, questions, and operating moves—not content designed only to be admired or shared.
              </p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
          <Reveal>
            <div className="surface-obsidian mx-auto grid max-w-6xl gap-12 rounded-[1.5rem] p-8 text-white sm:p-12 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:rounded-[2rem] lg:p-20">
              <div>
                <p className="eyebrow text-white/55">The next issue</p>
                <h2 className="closing-display mt-5">
                  Build a company that can carry the{" "}
                  conviction.
                </h2>
              </div>
              <LetterSignup dark />
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
