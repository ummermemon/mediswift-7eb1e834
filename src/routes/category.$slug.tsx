import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ChevronRight, Pill } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductGrid } from "@/components/site/ProductCard";
import { getCategory, products } from "@/data/catalog";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    // Strip the icon component: only plain data may cross the
    // server/client boundary in loader results.
    const { Icon: _icon, ...categoryData } = category;
    return { category: categoryData };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.category.name ?? "Category"} — MediSwift`,
      },
      {
        name: "description",
        content:
          loaderData?.category.tagline ??
          "Browse healthcare products by category on MediSwift.",
      },
      {
        property: "og:title",
        content: `${loaderData?.category.name ?? "Category"} — MediSwift`,
      },
      {
        property: "og:description",
        content: loaderData?.category.tagline ?? "Browse healthcare products by category.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const categoryProducts = products.filter((p) => p.category === category.slug);
  // The icon component is not part of the serialized loader data,
  // so we re-read it from the catalog on the client.
  const Icon = getCategory(category.slug)?.Icon ?? Pill;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1536px] px-4 py-4 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[11.5px] text-ink-soft">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-ink">{category.name}</span>
        </nav>

        {/* Category banner */}
        <div className="relative mt-3 overflow-hidden rounded-xl gradient-hero shadow-card">
          <img
            src={category.image}
            alt=""
            width={600}
            height={600}
            className="pointer-events-none absolute bottom-0 right-2 hidden h-[140px] w-[140px] object-contain sm:block"
          />
          <div className="flex items-center gap-4 px-5 py-6 sm:px-8">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-card shadow-soft">
              <Icon className="h-6 w-6 text-brand" />
            </span>
            <div className="min-w-0">
              <h1 className="text-[24px] font-semibold tracking-tight text-ink">
                {category.name}
              </h1>
              <p className="mt-1 text-[13px] text-ink-soft">{category.tagline}</p>
              <p className="mt-0.5 text-[11px] text-ink-soft">
                {categoryProducts.length} products available
              </p>
            </div>
          </div>
        </div>

        {/* Subcategory quick links */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-medium text-ink-soft">Subcategories:</span>
          {category.subcategories.map((sub) => (
            <Link
              key={sub.slug}
              to="/subcategory/$slug"
              params={{ slug: sub.slug }}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-[11.5px] text-ink transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand"
            >
              {sub.name}
            </Link>
          ))}
        </div>

        {/* Products */}
        <div className="mt-5 rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
          <h2 className="text-[16px] font-semibold text-ink">
            All {category.name}
          </h2>
          <div className="mt-4">
            <ProductGrid items={categoryProducts} />
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
