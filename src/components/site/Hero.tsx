import { ArrowRight, ChevronLeft, ChevronRight, Clock, ShieldCheck, Truck, Tags, Zap } from "lucide-react";
import heroWoman from "@/assets/hero-woman.png.asset.json";

const trust = [
  { Icon: ShieldCheck, title: "100% Original", sub: "Genuine Products" },
  { Icon: Truck, title: "Express Delivery", sub: "In 30 Minutes" },
  { Icon: Tags, title: "Best Prices", sub: "Everyday" },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-[1536px] px-4 lg:px-8">
      <div className="relative overflow-hidden rounded-xl gradient-hero shadow-card">
        <img
          src={heroWoman.url}
          alt="Woman holding a phone with the MediSwift app open"
          width={1600}
          height={848}
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[70%_center] opacity-95 lg:w-[72%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.95_0.02_240/0.96)_0%,oklch(0.95_0.02_240/0.85)_28%,oklch(0.95_0.02_240/0.25)_48%,transparent_62%)]" />

        {/* Prominent delivery promise */}
        <div className="pointer-events-none absolute right-3 top-3 z-20 flex flex-col items-center rounded-xl bg-card/95 px-4 py-3 shadow-card backdrop-blur-sm sm:right-5 sm:top-5 sm:px-5 sm:py-4 lg:right-8 lg:top-6">
          <div className="flex items-center gap-1 text-[10px] font-semibold text-chart-2 sm:text-[11px]">
            <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Express Delivery
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-bold leading-none tracking-tight text-brand">
            <span className="text-[32px] sm:text-[40px] lg:text-[48px]">22</span>
            <span className="text-[12px] sm:text-[14px]">min</span>
          </div>
          <div className="mt-0.5 text-[10px] text-ink-soft sm:text-[11px]">To your doorstep</div>
        </div>

        <div className="relative grid gap-8 px-5 py-8 sm:px-8 lg:min-h-[380px] lg:grid-cols-[minmax(0,520px)_1fr] lg:items-center lg:px-14 lg:py-12">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-card/85 px-3 py-1 text-[11px] font-medium text-brand shadow-soft">
              <span className="text-brand-light">✛</span> Your Health, Our Priority
            </span>
            <h1 className="mt-4 text-[30px] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[40px]">
              Healthcare,
              <br />
              Now{" "}
              <span className="italic text-brand-light">
                Swift<span className="ml-1 not-italic">≈</span>
              </span>
            </h1>
            <p className="mt-3 max-w-[300px] text-[14px] leading-relaxed text-ink-soft">
              All your healthcare needs, delivered to your doorstep in minutes.
            </p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-lg gradient-brand px-5 py-2.5 text-[14px] font-medium text-brand-foreground shadow-pill transition-transform hover:-translate-y-0.5">
              Order Now <ArrowRight className="h-4 w-4" />
            </button>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {trust.map(({ Icon, title, sub }) => (
                <li key={title} className="flex items-center gap-2">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-card/85 shadow-soft">
                    <Icon className="h-4 w-4 text-brand" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[11px] font-semibold text-ink">{title}</span>
                    <span className="block text-[10px] text-ink-soft">{sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Offer card */}
          <div className="lg:justify-self-end">
            <div className="w-[160px] rounded-lg bg-card/90 p-4 shadow-card backdrop-blur-sm">
              <p className="text-[12px] font-medium text-ink">Flat</p>
              <p className="mt-1 text-[22px] font-semibold leading-none text-brand-light">
                20% <span className="text-[13px] font-medium text-ink">OFF</span>
              </p>
              <p className="mt-2 text-[12px] text-ink-soft">on all medicines</p>
              <p className="mt-3 text-[11px] text-ink-soft">Use Code</p>
              <p className="mt-1 rounded-md border border-border bg-card px-3 py-1.5 text-center text-[12px] font-semibold text-ink">
                HEALTH20
              </p>
            </div>
          </div>
        </div>

        <button
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink shadow-soft sm:grid"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          aria-label="Next slide"
          className="absolute right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink shadow-soft sm:grid"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-card/80 px-3 py-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={
                i === 0
                  ? "h-1 w-5 rounded-full bg-brand"
                  : "h-1 w-3 rounded-full bg-border"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
