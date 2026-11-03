import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ChevronRight, Clock, MapPin, Navigation, Phone, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductGrid } from "@/components/site/ProductCard";
import { getPharmacy, products } from "@/data/catalog";

export const Route = createFileRoute("/pharmacy/$slug")({
  loader: ({ params }) => {
    const pharmacy = getPharmacy(params.slug);
    if (!pharmacy) throw notFound();
    return { pharmacy };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.pharmacy.name ?? "Pharmacy"} — MediSwift`,
      },
      {
        name: "description",
        content: `${loaderData?.pharmacy.name ?? "Pharmacy"} in ${loaderData?.pharmacy.area ?? "Ahmedabad"} — order online on MediSwift with fast delivery.`,
      },
      {
        property: "og:title",
        content: `${loaderData?.pharmacy.name ?? "Pharmacy"} — MediSwift`,
      },
      {
        property: "og:description",
        content: `${loaderData?.pharmacy.name ?? "Pharmacy"} on MediSwift — order online.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PharmacyPage,
});

function PharmacyPage() {
  const { pharmacy } = Route.useLoaderData();

  // Only products this pharmacy stocks
  const stocked = pharmacy.productSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1536px] px-4 py-4 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[11.5px] text-ink-soft">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-ink">{pharmacy.name}</span>
        </nav>

        {/* Pharmacy details */}
        <div className="mt-3 rounded-xl bg-card p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[22px] font-semibold tracking-tight text-ink">
                  {pharmacy.name}
                </h1>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    pharmacy.open
                      ? "bg-chart-2/15 text-chart-2"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {pharmacy.open ? "Open now" : "Closed"}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] text-ink-soft">{pharmacy.about}</p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-ink-soft">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-brand" /> {pharmacy.area}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Navigation className="h-3.5 w-3.5 text-brand" /> {pharmacy.distance} away
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand" /> {pharmacy.eta} delivery
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand" /> {pharmacy.hours}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-chart-4 text-chart-4" /> {pharmacy.rating}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-brand" /> +91 98000 12345
                </span>
              </div>
            </div>

            <button
              className="shrink-0 rounded-lg gradient-brand px-4 py-2.5 text-[12.5px] font-medium text-brand-foreground shadow-pill"
            >
              {pharmacy.open ? `Order from ${pharmacy.area.split(",")[0]}` : "Call the store"}
            </button>
          </div>
        </div>

        {/* Products available in this pharmacy */}
        <div className="mt-4 rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
          <h2 className="text-[16px] font-semibold text-ink">
            Available at this pharmacy{" "}
            <span className="font-normal text-ink-soft">({stocked.length} products)</span>
          </h2>
          <div className="mt-4">
            <ProductGrid items={stocked} />
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
