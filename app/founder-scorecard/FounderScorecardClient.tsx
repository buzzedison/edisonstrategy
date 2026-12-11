"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  answerOptions,
  categoryDetails,
  getScoreBand,
  scorecardQuestions,
  type ScorecardCategory,
} from "./scorecard-data";

type Answers = Record<string, number>;
type Stage = "intro" | "questions" | "results";

function ProgressDots({ current }: { current: number }) {
  return (
    <div className="flex gap-1.5" aria-label={`Question ${current + 1} of ${scorecardQuestions.length}`}>
      {scorecardQuestions.map((question, index) => (
        <span
          key={question.id}
          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
            index <= current ? "bg-[#111111]" : "bg-black/10"
          }`}
        />
      ))}
    </div>
  );
}

export default function FounderScorecardClient() {
  const [stage, setStage] = useState<Stage>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "sent">("idle");
  const [submitError, setSubmitError] = useState("");

  const results = useMemo(() => {
    const categoryScores = Object.keys(categoryDetails).reduce((acc, key) => {
      const category = key as ScorecardCategory;
      const questions = scorecardQuestions.filter((question) => question.category === category);
      const total = questions.reduce((sum, question) => sum + (answers[question.id] || 0), 0);
      acc[category] = Math.round((total / (questions.length * 5)) * 100);
      return acc;
    }, {} as Record<ScorecardCategory, number>);

    const total = Object.values(categoryScores).reduce((sum, value) => sum + value, 0);
    const score = Math.round(total / Object.keys(categoryScores).length);
    const primaryConstraint =
      (Object.entries(categoryScores) as [ScorecardCategory, number][]).sort(
        (a, b) => a[1] - b[1]
      )[0]?.[0] || "decisions";

    return { score, categoryScores, primaryConstraint, band: getScoreBand(score) };
  }, [answers]);

  const chooseAnswer = (value: number) => {
    const question = scorecardQuestions[currentQuestion];
    const nextAnswers = { ...answers, [question.id]: value };
    setAnswers(nextAnswers);

    window.setTimeout(() => {
      if (currentQuestion === scorecardQuestions.length - 1) {
        setStage("results");
      } else {
        setCurrentQuestion((current) => current + 1);
      }
    }, 180);
  };

  const goBack = () => {
    if (currentQuestion === 0) {
      setStage("intro");
      return;
    }
    setCurrentQuestion((current) => current - 1);
  };

  const reset = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setStage("intro");
    setSubmitState("idle");
    setSubmitError("");
  };

  const submitResults = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitState("sending");
    setSubmitError("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: name,
          email,
          source: "founder_bottleneck_scorecard",
          fields: {
            founder_score: String(results.score),
            score_band: results.band.label,
            primary_constraint: results.primaryConstraint,
          },
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not send your result.");

      setSubmitState("sent");
    } catch (error) {
      setSubmitState("idle");
      setSubmitError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  const question = scorecardQuestions[currentQuestion];
  const constraint = categoryDetails[results.primaryConstraint];

  return (
    <div className="min-h-screen bg-[#f7f5f0] pt-24 text-[#111111] selection:bg-[#111110] selection:text-[#faf9f6]">
      {stage === "intro" && (
        <main>
          <section className="px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
            <div className="mx-auto grid max-w-6xl gap-14 border-b border-black/15 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:pb-24">
              <div>
                <p className="eyebrow text-black/50">Free 4-minute assessment</p>
                <h1 className="page-display mt-7 max-w-4xl">
                  Is your company growing—or just becoming more{" "}
                  dependent on you?
                </h1>
              </div>
              <div className="border-l-2 border-black/25 pl-6 sm:pl-8">
                <p className="text-xl leading-relaxed text-black/65">
                  Find the operating constraint that keeps important work returning to your desk—and get three moves you can make this week.
                </p>
                <button
                  type="button"
                  onClick={() => setStage("questions")}
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#111111] px-8 py-4 text-sm font-semibold text-[#f4f2ec] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all hover:bg-[#232320] active:scale-[0.97]"
                >
                  Start the scorecard
                  <ArrowRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
            <div className="grid gap-5 md:grid-cols-3">
              {[
                [Clock3, "4 minutes", "Ten direct questions. No jargon or personality typing."],
                [Sparkles, "Immediate result", "See your score, primary constraint, and action plan on screen."],
                [Mail, "Useful follow-up", "Continue with one practical operating idea each week."],
              ].map(([Icon, title, description]) => {
                const CardIcon = Icon as typeof Clock3;
                return (
                  <div key={title as string} className="surface-card rounded-[1.5rem] p-8 sm:p-10">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f4f2ec] text-black/55">
                      <CardIcon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-8 text-2xl font-medium tracking-[-0.03em]">{title as string}</h2>
                    <p className="mt-3 leading-7 text-black/60">{description as string}</p>
                  </div>
                );
              })}
            </div>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-black/50">
              Your answers are not stored while you take the assessment. The scorecard is a practical operating diagnostic, not a clinical or financial assessment.
            </p>
          </section>
        </main>
      )}

      {stage === "questions" && (
        <main className="mx-auto flex min-h-[calc(100vh-110px)] max-w-4xl flex-col px-5 py-10 sm:px-8 sm:py-16">
          <div className="mb-12">
            <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-black/50">
              <span className="text-black/55">{categoryDetails[question.category].shortLabel}</span>
              <span className="tabular-nums">{currentQuestion + 1} / {scorecardQuestions.length}</span>
            </div>
            <ProgressDots current={currentQuestion} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-center"
            >
              <p className="eyebrow text-black/50">How true is this today?</p>
              <h1 className="mt-5 text-3xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-5xl">
                {question.statement}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/60">{question.context}</p>

              <div className="mt-10 grid gap-3 sm:grid-cols-5">
                {answerOptions.map((option) => {
                  const selected = answers[question.id] === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => chooseAnswer(option.value)}
                      className={`group min-h-28 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-[#141412] bg-[#111111] text-white shadow-lg"
                          : "surface-card hover:-translate-y-1"
                      }`}
                    >
                      <span className={`editorial-serif text-3xl ${selected ? "text-white" : "text-black/55"}`}>
                        {option.value}
                      </span>
                      <span className="mt-3 block text-xs font-semibold leading-snug">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={goBack}
            className="mt-10 inline-flex w-fit items-center gap-2 text-sm font-semibold text-black/55 transition-colors hover:text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4 text-black/55" />
            Back
          </button>
        </main>
      )}

      {stage === "results" && (
        <main>
          <section className="px-5 pb-16 pt-10 sm:px-8 lg:px-12 lg:pb-20 lg:pt-16">
            <div className="mx-auto grid max-w-6xl gap-12 border-b border-black/15 pb-16 lg:grid-cols-[0.65fr_1.35fr]">
              <div>
                <p className="eyebrow text-black/50">Your operating score</p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="text-6xl font-semibold leading-none tracking-[-0.05em] tabular-nums sm:text-7xl">{results.score}</span>
                  <span className="mb-1.5 text-xl font-medium text-black/40">/100</span>
                </div>
                <span className="mt-4 inline-flex rounded-full border border-black/25/50 bg-[#ece8df]/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-black/55">
                  {results.band.label}
                </span>
              </div>
              <div className="lg:pt-7">
                <h1 className="section-display">{results.band.headline}</h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-black/65">{results.band.description}</p>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
            <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <div className="flex items-end justify-between border-b border-black/15 pb-4">
                  <h2 className="text-2xl font-medium tracking-[-0.03em]">How the system is carrying the work</h2>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">0–100</span>
                </div>
                <div className="divide-y divide-black/10">
                  {(Object.entries(results.categoryScores) as [ScorecardCategory, number][]).map(([category, score]) => (
                    <div key={category} className="grid grid-cols-[110px_1fr_42px] items-center gap-4 py-5 sm:grid-cols-[160px_1fr_50px]">
                      <span className="text-sm font-semibold text-[#111111]">{categoryDetails[category].shortLabel}</span>
                      <div className="h-2 overflow-hidden rounded-full bg-black/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#111111] to-[#111111]"
                          style={{ width: `${score}%` }}
                        />
                      </div>
                      <span className="text-right text-sm font-semibold tabular-nums">{score}</span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="surface-obsidian rounded-[1.75rem] p-8 text-white sm:p-10">
                <p className="eyebrow text-white/55">Primary constraint</p>
                <h2 className="mt-5 text-3xl font-medium tracking-[-0.035em] text-white">{constraint.label}</h2>
                <p className="mt-4 leading-7 text-white/72">{constraint.description}</p>
              </aside>
            </div>

            <div className="mt-16 border-t border-black/15 pt-12">
              <p className="eyebrow text-black/50">Your next seven days</p>
              <h2 className="section-display mt-5">
                Three moves to reduce the constraint
              </h2>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {constraint.actions.map((action, index) => (
                  <div key={action} className="surface-card rounded-[1.5rem] p-8">
                    0{index + 1}
                    <p className="mt-6 text-lg font-medium leading-relaxed text-[#111111]">{action}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card mt-16 grid overflow-hidden rounded-[2rem] lg:grid-cols-[1fr_0.9fr]">
              <div className="p-8 sm:p-10 lg:p-12">
                <p className="eyebrow text-black/50">Keep building</p>
                <h2 className="mt-5 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                  Get the weekly Master the System letter.
                </h2>
                <p className="mt-5 max-w-xl leading-7 text-black/62">
                  You already have your score and action plan. Join for one useful operating idea each week—short enough to read, specific enough to use.
                </p>
              </div>

              <div className="border-t border-black/10 bg-[#ece8df]/55 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
                {submitState === "sent" ? (
                  <div className="flex h-full min-h-72 flex-col justify-center">
                    <CheckCircle2 className="h-10 w-10 text-black/55" />
                    <h3 className="mt-5 text-2xl font-medium tracking-[-0.03em]">You&rsquo;re on the list.</h3>
                    <p className="mt-3 leading-relaxed text-black/62">
                      Check {email} to confirm your subscription. Your first issue arrives with the next weekly send.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={submitResults} className="space-y-4">
                    <div>
                      <label htmlFor="scorecard-name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-black/55">First name</label>
                      <input
                        id="scorecard-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                        autoComplete="given-name"
                        className="w-full rounded-xl border border-black/12 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-black/25 focus:ring-2 focus:ring-black/20/20"
                        placeholder="Edison"
                      />
                    </div>
                    <div>
                      <label htmlFor="scorecard-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-black/55">Email</label>
                      <input
                        id="scorecard-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                        autoComplete="email"
                        className="w-full rounded-xl border border-black/12 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-black/25 focus:ring-2 focus:ring-black/20/20"
                        placeholder="you@company.com"
                      />
                    </div>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/10 bg-[#f4f2ec] p-4">
                      <input
                        type="checkbox"
                        checked={newsletterConsent}
                        onChange={(event) => setNewsletterConsent(event.target.checked)}
                        required
                        className="mt-1 h-4 w-4 accent-[#141412]"
                      />
                      <span className="text-sm leading-relaxed text-black/65">
                        Send me <strong className="text-[#111111]">Master the System</strong>, one useful operating idea every week. Unsubscribe anytime.
                      </span>
                    </label>
                    {submitError && <p className="text-sm font-semibold text-red-700">{submitError}</p>}
                    <button
                      type="submit"
                      disabled={submitState === "sending"}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-4 text-sm font-semibold text-[#f4f2ec] transition-all hover:bg-[#232320] active:scale-[0.98] disabled:opacity-60"
                    >
                      {submitState === "sending" ? "Joining…" : "Join Master the System"}
                      {submitState !== "sending" && <ArrowRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5" />}
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-black/15 pt-8 sm:flex-row sm:items-center">
              <button type="button" onClick={reset} className="inline-flex items-center gap-2 text-sm font-semibold text-black/55 transition-colors hover:text-[#111111]">
                <RotateCcw className="h-4 w-4 text-black/55" />
                Retake the scorecard
              </button>
              <Link href="/contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#111111] underline decoration-black/35 decoration-2 underline-offset-4">
                Bring me the constraint
                <ArrowRight className="h-4 w-4 text-black/55 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
