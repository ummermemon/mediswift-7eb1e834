import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Truck, Tags } from "lucide-react";
import heroWoman from "@/assets/hero-woman.png.asset.json";

const trust = [
  { Icon: ShieldCheck, title: "100% Original", sub: "Genuine Products" },
  { Icon: Truck, title: "Express Delivery", sub: "In 30 Minutes" },
  { Icon: Tags, title: "Best Prices", sub: "Everyday" },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-[1536px] px-4 lg:px-9">
      <div className="relative overflow-hidden rounded-2xl gradient-hero shadow-card">
        <img
          src={heroWoman.url}
          alt="Woman holding a phone with the MediSwift app open"
          width={1600}
          height={848}
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[70%_center] opacity-95 lg:w-[72%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.95_0.02_240/0.96)_0%,oklch(0.95_0.02_240/0.85)_28%,oklch(0.95_0.02_240/0.25)_48%,transparent_62%)]" />

        <div className="relative grid gap-8 px-6 py-10 sm:px-10 lg:min-h-[430px] lg:grid-cols-[minmax(0,520px)_1fr] lg:items-center lg:px-16 lg:py-14">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-card/85 px-3.5 py-1.5 text-[11px] font-medium text-brand shadow-soft">
              <span className="text-brand-light">✛</span> Your Health, Our Priority
            </span>
            <h1 className="mt-5 text-[38px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[52px]">
              Healthcare,
              <br />
              Now{" "}
              <span className="italic text-brand-light">
                Swift<span className="ml-1 not-italic">≈</span>
              </span>
            </h1>
            <p className="mt-4 max-w-[330px] text-[15px] leading-relaxed text-ink-soft">
              All your healthcare needs, delivered to your doorstep in minutes.
            </p>
            <button className="mt-7 inline-flex items-center gap-3 rounded-xl gradient-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground shadow-pill transition-transform hover:-translate-y-0.5">
              Order Now <ArrowRight className="h-[18px] w-[18px]" />
            </button>

            <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
              {trust.map(({ Icon, title, sub }) => (
                <li key={title} className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-card/85 shadow-soft">
                    <Icon className="h-[18px] w-[18px] text-brand" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[12px] font-semibold text-ink">{title}</span>
                    <span className="block text-[11px] text-ink-soft">{sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Offer card */}
          <div className="lg:justify-self-end">
            <div className="w-[190px] rounded-xl bg-card/90 p-5 shadow-card backdrop-blur-sm">
              <p className="text-[13px] font-semibold text-ink">Flat</p>
              <p className="mt-1 text-[26px] font-extrabold leading-none text-brand-light">
                20% <span className="text-[15px] font-bold text-ink">OFF</span>
              </p>
              <p className="mt-2 text-[13px] text-ink-soft">on all medicines</p>
              <p className="mt-4 text-[12px] text-ink-soft">Use Code</p>
              <p className="mt-1.5 rounded-md border border-border bg-card px-3 py-2 text-center text-[13px] font-bold text-ink">
                HEALTH20
              </p>
            </div>
          </div>
        </div>

        <button
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink shadow-card sm:grid"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          aria-label="Next slide"
          className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink shadow-card sm:grid"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-card/80 px-3 py-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={
                i === 0
                  ? "h-1.5 w-6 rounded-full bg-brand"
                  : "h-1.5 w-4 rounded-full bg-border"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
