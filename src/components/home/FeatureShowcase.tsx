import { ArrowRight, Clock3, House, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { planService, scrollToId, SERVICES } from "./site-data";
import { Reveal } from "./ui";

const FEATURED_KEY: string = "";

function HomeMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-grid place-items-center text-navy", className)}>
      <House className="h-full w-full" strokeWidth={1.8} />
      <Plus className="absolute top-[45%] h-[46%] w-[46%] text-care-red" strokeWidth={4} />
    </span>
  );
}

export function FeatureShowcase() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden bg-card py-14 text-navy sm:py-20">
      <div aria-hidden className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-care-sky" />
      <div aria-hidden className="absolute -bottom-32 -right-24 h-72 w-96 rounded-full bg-care-sky" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-5">
            <span aria-hidden className="hidden h-px w-32 bg-navy sm:block" />
            <span className="inline-flex items-center gap-3 rounded-full border border-border bg-care-sky px-4 py-1.5 text-sm font-semibold">
              <HomeMark className="h-5 w-5" /> Our Services
            </span>
            <span aria-hidden className="hidden h-px w-32 bg-navy sm:block" />
          </div>
          <h2 id="services-title" className="mt-6 font-sans text-[clamp(1.7rem,3.2vw,2.6rem)] font-extrabold leading-tight tracking-tight">
            Professional Homecare Services
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Quality care, expert support, and compassionate service — right at your doorstep.
          </p>
          <span aria-hidden className="mx-auto mt-6 block h-1 w-24 rounded-full bg-care-red" />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const featured = service.key === FEATURED_KEY;
            return (
              <Reveal key={service.key} delay={i * 0.05}>
                <button
                  type="button"
                  onClick={() => planService(service.key)}
                  aria-label={`${service.title}: plan this care`}
                  className={cn(
                    "group relative grid h-full w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border p-4 text-left transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] cursor-pointer",
                    featured ? "border-care-red bg-care-blush shadow-[var(--shadow-soft)]" : "border-border bg-card",
                  )}
                >
                  {featured && (
                    <span className="absolute -top-4 right-10 inline-flex items-center gap-1.5 rounded-full bg-care-red px-4 py-1.5 text-sm font-semibold text-on-dark">
                      <Clock3 className="h-4 w-4" /> Available 24/7
                    </span>
                  )}
                  <span className={cn("grid h-16 w-16 shrink-0 place-items-center rounded-full", featured ? "bg-care-red/10 text-care-red" : "bg-care-sky text-navy")}>
                    <service.icon className="h-7 w-7" strokeWidth={1.8} />
                  </span>
                  <span className="flex min-h-20 min-w-0 flex-col border-l border-border pl-4">
                    <span className="mb-1 inline-flex w-fit rounded-full bg-care-sky px-2.5 py-0.5 text-[11px] font-semibold text-navy">{service.category}</span>
                    <span className="text-base font-bold">{service.title}</span>
                    <span className="mt-1 pr-9 text-xs leading-relaxed text-muted-foreground">{service.details[0]}.</span>
                    <span
                      className={cn(
                        "absolute bottom-4 right-4 grid h-8 w-8 place-items-center rounded-full border transition-transform group-hover:translate-x-0.5",
                        featured ? "border-care-red bg-care-red text-on-dark" : "border-navy text-navy",
                      )}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <div className="flex flex-col items-center gap-5 rounded-2xl bg-care-sky px-6 py-5 text-center sm:px-12 md:flex-row md:text-left">
            <HomeMark className="h-11 w-11 shrink-0" />
            <span aria-hidden className="hidden h-11 w-px bg-navy md:block" />
            <div className="min-w-0 flex-1">
              <p className="text-xl font-extrabold sm:text-2xl">
                Your Health. <span className="text-care-red">Our Priority.</span>
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">Because you deserve the best care, always.</p>
            </div>
            <button
              type="button"
              onClick={() => scrollToId("planner")}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-on-dark transition-colors hover:bg-midnight cursor-pointer"
            >
              Plan Your Care <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
