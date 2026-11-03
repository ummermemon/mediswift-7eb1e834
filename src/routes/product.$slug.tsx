import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ChevronRight, ShieldCheck, Star, Timer, Truck } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductGrid } from "@/components/site/ProductCard";
import { useCart } from "@/components/site/CartProvider";
import { discountPercent, getProduct, products } from "@/data/catalog";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.product.name ?? "Product"} — Buy Online | MediSwift`,
      },
      {
        name: "description",
        content: `${loaderData?.product.name ?? "Product"} — ${loaderData?.product.pack ?? ""} at ₹${loaderData?.product.price ?? ""} on MediSwift. Delivered in 30 minutes.`,
      },
      {
        property: "og:title",
        content: `${loaderData?.product.name ?? "Product"} — MediSwift`,
      },
      {
        property: "og:description",
        content: `${loaderData?.product.name ?? "Product"} at ₹${loaderData?.product.price ?? ""} on MediSwift.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addItem } = useCart();
  const off = discountPercent(product);

  // Similar products from the same category (excluding this one)
  const similar = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 5);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1536px] px-4 py-4 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-soft">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            to="/category/$slug"
            params={{ slug: product.category }}
            className="hover:text-brand"
          >
            {product.category
              .split("-")
              .map((w) => w[0].toUpperCase() + w.slice(1))
              .join(" ")}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-ink">{product.name}</span>
        </nav>

        {/* Main detail card */}
        <div className="mt-3 grid gap-6 rounded-xl bg-card p-4 shadow-card sm:p-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          {/* Image */}
          <div className="grid h-[320px] place-items-center rounded-lg bg-brand-soft/60">
            <img
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              className="h-[240px] w-[240px] object-contain"
            />
          </div>

          {/* Info */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {product.requiresRx && (
                <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand">
                  Prescription required
                </span>
              )}
              <span className="rounded-full bg-chart-2/15 px-2 py-0.5 text-[10px] font-medium text-chart-2">
                {off}% off
              </span>
            </div>

            <h1 className="mt-2 text-[22px] font-semibold tracking-tight text-ink">
              {product.name}
            </h1>
            <p className="mt-1 text-[13px] text-ink-soft">{product.pack}</p>

            <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-chart-4/10 px-2 py-1 text-[11.5px] font-medium text-ink">
              <Star className="h-3.5 w-3.5 fill-chart-4 text-chart-4" />
              {product.rating}
            </span>

            <div className="mt-4 flex items-end gap-3">
              <p className="text-[26px] font-semibold leading-none text-ink">₹{product.price}</p>
              <p className="text-[13px] text-ink-soft line-through">₹{product.mrp}</p>
              <p className="text-[12px] font-medium text-chart-2">You save ₹{product.mrp - product.price}</p>
            </div>

            {/* Delivery promise */}
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg bg-brand-soft px-3 py-2 text-[12px] font-medium text-brand">
                <Timer className="h-4 w-4" /> Delivery in 22 minutes
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-[12px] text-ink">
                <Truck className="h-4 w-4 text-brand" /> Free delivery above ₹499
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-[12px] text-ink">
                <ShieldCheck className="h-4 w-4 text-chart-2" /> 100% genuine
              </span>
            </div>

            <button
              onClick={() =>
                addItem({
                  name: product.name,
                  pack: product.pack,
                  price: product.price,
                  mrp: product.mrp,
                  img: product.image,
                })
              }
              className="mt-5 w-full rounded-lg gradient-brand px-5 py-3 text-[14px] font-medium text-brand-foreground shadow-pill sm:w-auto"
            >
              Add to Cart
            </button>

            {/* Description */}
            <div className="mt-6 border-t border-border pt-4">
              <h2 className="text-[13px] font-semibold text-ink">Product Details</h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                {product.description}
              </p>
              <p className="mt-3 text-[12px] text-ink-soft">
                <span className="font-medium text-ink">Manufacturer:</span>{" "}
                {product.manufacturer}
              </p>
              <p className="mt-1 text-[12px] text-ink-soft">
                <span className="font-medium text-ink">Country of Origin:</span> India
              </p>
            </div>
          </div>
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div className="mt-4 rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
            <h2 className="text-[16px] font-semibold text-ink">Similar Products</h2>
            <div className="mt-4">
              <ProductGrid items={similar} />
            </div>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
