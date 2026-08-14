import * as React from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import catWellness from "@/assets/cat-wellness.jpg";
import catPersonal from "@/assets/cat-personal.jpg";
import catDevices from "@/assets/cat-devices.jpg";
import catMedicines from "@/assets/cat-medicines.jpg";
import catElderly from "@/assets/cat-elderly.jpg";
import { useCart } from "@/components/site/CartProvider";

const products = [
  {
    name: "Vitamin C 1000mg Tablets",
    pack: "Bottle of 60 tablets",
    price: 349,
    mrp: 449,
    off: "22% off",
    rating: 4.6,
    img: catWellness,
  },
  {
    name: "Gentle Daily Face Wash",
    pack: "100 ml tube",
    price: 199,
    mrp: 260,
    off: "23% off",
    rating: 4.4,
    img: catPersonal,
  },
  {
    name: "Digital BP Monitor",
    pack: "1 device with cuff",
    price: 1899,
    mrp: 2499,
    off: "24% off",
    rating: 4.7,
    img: catDevices,
  },
  {
    name: "Paracetamol 650mg",
    pack: "Strip of 15 tablets",
    price: 32,
    mrp: 40,
    off: "20% off",
    rating: 4.8,
    img: catMedicines,
  },
  {
    name: "Calcium + D3 Softgels",
    pack: "Bottle of 30 softgels",
    price: 279,
    mrp: 359,
    off: "22% off",
    rating: 4.5,
    img: catElderly,
  },
  {
    name: "Omega 3 Fish Oil",
    pack: "Bottle of 60 capsules",
    price: 599,
    mrp: 799,
    off: "25% off",
    rating: 4.6,
    img: catWellness,
  },
  {
    name: "Digital Thermometer",
    pack: "1 device",
    price: 249,
    mrp: 349,
    off: "28% off",
    rating: 4.5,
    img: catDevices,
  },
  {
    name: "Multivitamin for Seniors",
    pack: "Bottle of 30 tablets",
    price: 429,
    mrp: 549,
    off: "21% off",
    rating: 4.7,
    img: catElderly,
  },
];

export function ProductsSection() {
  const { addItem } = useCart();
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 });
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!embla || paused) return;
    const id = window.setInterval(() => embla.scrollNext(), 2000);
    return () => window.clearInterval(id);
  }, [embla, paused]);

  return (
    <section className="mx-auto mt-4 max-w-[1536px] px-4 lg:px-8">
      <div className="rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-[20px] font-semibold tracking-tight text-ink">Best Sellers</h2>
            <p className="mt-0.5 text-[12px] text-ink-soft">
              Most loved products by our customers
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              aria-label="Previous products"
              onClick={() => embla?.scrollPrev()}
              className="hidden h-8 w-8 place-items-center rounded-full border border-border text-ink sm:grid"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Next products"
              onClick={() => embla?.scrollNext()}
              className="hidden h-8 w-8 place-items-center rounded-full border border-border text-ink sm:grid"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-[12px] font-medium text-brand">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div
          className="mt-4 overflow-hidden"
          ref={emblaRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex gap-3">
            {products.map((p) => (
              <article
                key={p.name}
                className="group flex min-w-0 shrink-0 grow-0 basis-[calc(50%-6px)] flex-col overflow-hidden rounded-lg border border-border bg-card p-3 transition-shadow hover:shadow-card sm:basis-[calc(33.333%-8px)] lg:basis-[calc(20%-10px)]"
              >
                <div className="relative grid h-[110px] place-items-center rounded-md bg-brand-soft/60">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={400}
                    height={400}
                    loading="lazy"
                    className="h-[92px] w-[92px] object-contain transition-transform group-hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-chart-2/15 px-2 py-0.5 text-[10px] font-medium text-chart-2">
                    {p.off}
                  </span>
                </div>

                <h3 className="mt-3 line-clamp-2 text-[13px] font-medium leading-snug text-ink">
                  {p.name}
                </h3>
                <p className="mt-1 text-[11px] text-ink-soft">{p.pack}</p>

                <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-ink-soft">
                  <Star className="h-3 w-3 fill-chart-4 text-chart-4" />
                  {p.rating}
                </span>

                <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                  <div className="leading-tight">
                    <p className="text-[14px] font-semibold text-ink">₹{p.price}</p>
                    <p className="text-[11px] text-ink-soft line-through">₹{p.mrp}</p>
                  </div>
                  <button
                    aria-label={`Add ${p.name} to cart`}
                    onClick={() =>
                      addItem({
                        name: p.name,
                        pack: p.pack,
                        price: p.price,
                        mrp: p.mrp,
                        img: p.img,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg gradient-brand px-2.5 py-1.5 text-[11px] font-medium text-brand-foreground shadow-pill"
                  >
                    <Plus className="h-3 w-3" /> Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
