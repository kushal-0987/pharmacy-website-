import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Clipboard, Clock3, Home, MapPin, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { createCareNote, PLAN_DAYS, PLAN_WINDOWS, type PlanDay, type PlanWindow } from "./care-planner";
import { PLAN_SERVICE_EVENT, SERVICES } from "./site-data";
import { Eyebrow, Reveal } from "./ui";

const STEPS = ["Choose care", "Pick a time", "Your note"];

export function CarePlanner() {
  const [step, setStep] = useState(1);
  const [serviceKey, setServiceKey] = useState(SERVICES[0]?.key ?? "");
  const [day, setDay] = useState<PlanDay>("Today");
  const [time, setTime] = useState<PlanWindow>("Morning");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const service = SERVICES.find((item) => item.key === serviceKey) ?? SERVICES[0];
  const note = useMemo(() => (service ? createCareNote(service, day, time) : ""), [service, day, time]);

  useEffect(() => {
    const onPlan = (event: Event) => {
      const key = (event as CustomEvent<string>).detail;
      if (!SERVICES.some((item) => item.key === key)) return;
      setServiceKey(key);
      setStep(2);
      setCopyState("idle");
    };
    window.addEventListener(PLAN_SERVICE_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_SERVICE_EVENT, onPlan);
  }, []);

  const goTo = (next: number) => {
    setStep(next);
    setCopyState("idle");
  };

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(note);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  if (!service) return null;
  const ServiceIcon = service.icon;

  return (
    <section id="planner" aria-labelledby="planner-title" className="grain relative overflow-hidden bg-navy-deep py-24 text-on-dark sm:py-32">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute -right-48 top-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--cyan)_18%,transparent),transparent_68%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
          <Eyebrow>Plan your care</Eyebrow>
          <h2 id="planner-title" className="mt-5 font-display text-[clamp(2.5rem,4.8vw,4.2rem)] font-light leading-[1.02] tracking-tight">
            A little planning. <span className="italic text-gradient-brand">A lot less worry.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-on-dark-muted">
            Choose what you need and when you’d prefer it. We’ll turn it into a clear note you can bring when arranging care with our team.
          </p>
          <div className="mt-8 space-y-4 border-t border-on-dark/10 pt-7 text-sm">
            <p className="flex items-center gap-3"><Home className="h-4 w-4 text-cyan" /> Home-care services come to you</p>
            <p className="flex items-center gap-3"><Clock3 className="h-4 w-4 text-cyan" /> Our pharmacy remains open 24/7</p>
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-cyan" /> Based in Sanagau, Lalitpur</p>
          </div>
        </Reveal>

        <Reveal delay={0.12} y={40} className="lg:col-span-8">
          <div className="overflow-hidden rounded-[2rem] bg-card text-card-foreground shadow-[var(--shadow-card)]">
            <div className="border-b border-border px-5 py-5 sm:px-8">
              <ol className="grid grid-cols-3 gap-2" aria-label="Care planner progress">
                {STEPS.map((label, index) => {
                  const number = index + 1;
                  const active = step === number;
                  const complete = step > number;
                  return (
                    <li key={label} className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs font-bold transition-colors",
                          active && "border-brand-blue bg-brand-blue text-white",
                          complete && "border-brand-blue bg-brand-blue/10 text-brand-blue",
                          !active && !complete && "border-border text-muted-foreground",
                        )}
                      >
                        {complete ? <Check className="h-3.5 w-3.5" /> : number}
                      </span>
                      <span className={cn("hidden text-xs font-semibold sm:block", active ? "text-navy" : "text-muted-foreground")}>{label}</span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="min-h-[460px] p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="service" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.25 }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Step one</p>
                    <h3 className="mt-2 font-display text-3xl font-light text-navy">What can we help with?</h3>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {SERVICES.map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          aria-pressed={serviceKey === item.key}
                          onClick={() => setServiceKey(item.key)}
                          className={cn(
                            "flex items-center gap-3 rounded-2xl border p-4 text-left transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 cursor-pointer",
                            serviceKey === item.key ? "border-brand-blue bg-care-sky" : "border-border bg-background hover:border-brand-blue/50",
                          )}
                        >
                          <span
                            className={cn(
                              "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
                              serviceKey === item.key ? "bg-brand-blue text-white" : "bg-secondary text-brand-blue",
                            )}
                          >
                            <item.icon className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-bold text-navy">{item.title}</span>
                            <span className="mt-0.5 block text-xs text-muted-foreground">{item.setting === "Home" ? "At home" : "At our pharmacy"}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="time" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.25 }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Step two</p>
                    <h3 className="mt-2 font-display text-3xl font-light text-navy">When would you prefer it?</h3>
                    <div className="mt-4 flex items-center gap-2 rounded-xl bg-care-sky px-3 py-2 text-sm text-navy">
                      <ServiceIcon className="h-4 w-4 text-brand-blue" /> {service.title}
                    </div>
                    <fieldset className="mt-7">
                      <legend className="text-sm font-bold text-navy">Preferred day</legend>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {PLAN_DAYS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={day === option}
                            onClick={() => setDay(option)}
                            className={cn(
                              "rounded-xl border px-2 py-3 text-sm font-semibold transition-colors cursor-pointer",
                              day === option ? "border-brand-blue bg-brand-blue text-white" : "border-border text-muted-foreground hover:border-brand-blue/50",
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset className="mt-7">
                      <legend className="text-sm font-bold text-navy">Preferred time</legend>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {PLAN_WINDOWS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={time === option}
                            onClick={() => setTime(option)}
                            className={cn(
                              "rounded-xl border px-2 py-3 text-sm font-semibold transition-colors cursor-pointer",
                              time === option ? "border-brand-blue bg-brand-blue text-white" : "border-border text-muted-foreground hover:border-brand-blue/50",
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="note" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.25 }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Your care note</p>
                    <h3 className="mt-2 font-display text-3xl font-light text-navy">Everything in one place.</h3>
                    <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-background px-5">
                      <div className="flex justify-between gap-5 py-4"><dt className="text-sm text-muted-foreground">Service</dt><dd className="text-right text-sm font-bold text-navy">{service.title}</dd></div>
                      <div className="flex justify-between gap-5 py-4"><dt className="text-sm text-muted-foreground">Preferred day</dt><dd className="text-sm font-bold text-navy">{day}</dd></div>
                      <div className="flex justify-between gap-5 py-4"><dt className="text-sm text-muted-foreground">Preferred time</dt><dd className="text-sm font-bold text-navy">{time}</dd></div>
                      <div className="flex justify-between gap-5 py-4"><dt className="text-sm text-muted-foreground">Care setting</dt><dd className="text-right text-sm font-bold text-navy">{service.setting === "Home" ? "At home" : "At our pharmacy"}</dd></div>
                    </dl>
                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                      This is a personal note, not a confirmed appointment. Bring it when arranging your service with our team in Sanagau, or book an official slot online.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background px-5 py-5 sm:px-8">
              <button
                type="button"
                onClick={() => (step === 1 ? goTo(1) : goTo(step - 1))}
                disabled={step === 1}
                className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-muted-foreground transition-colors hover:text-navy disabled:opacity-0 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => goTo(step + 1)}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-on-dark transition-colors hover:bg-midnight cursor-pointer"
                >
                  {step === 1 ? "Choose a time" : "Review care note"} <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-muted-foreground hover:text-navy cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" /> Start over
                  </button>
                  <button
                    type="button"
                    onClick={copyNote}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-navy bg-card px-5 text-sm font-semibold text-navy transition-colors hover:bg-care-sky cursor-pointer"
                  >
                    {copyState === "copied" ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
                    {copyState === "copied" ? "Copied" : "Copy care note"}
                  </button>
                  <Link
                    to="/book"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-on-dark transition-colors hover:bg-midnight"
                  >
                    <CalendarCheck className="h-4 w-4" /> Book Appointment
                  </Link>
                </div>
              )}
            </div>
            <p aria-live="polite" className="sr-only">{copyState === "failed" ? "Could not copy the note. Please try again." : copyState === "copied" ? "Care note copied." : ""}</p>
            {copyState === "failed" && <p className="bg-destructive/10 px-8 py-3 text-sm text-destructive">Couldn’t copy automatically. Please try again.</p>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
