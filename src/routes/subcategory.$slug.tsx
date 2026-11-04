import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductGrid } from "@/components/site/ProductCard";
import { getSubcategory, products } from "@/data/catalog";

export const Route = createFileRoute("/subcategory/$slug")({
  loader: ({ params }) => {
    const match = getSubcategory(params.slug);
    if (!match) throw notFound();
    // Strip icon components: only plain data may cross the
    // server/client boundary in loader results.
    const { category, subcategory } = match;
    const { Icon: _icon, ...categoryData } = category;
    return { subcategory, category: categoryData };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.subcategory.name ?? "Subcategory"} — MediSwift`,
      },
      {
        name: "description",
        content: `Shop ${loaderData?.subcategory.name.toLowerCase() ?? "products"} on MediSwift with fast delivery.`,
      },
      {
        property: "og:title",
        content: `${loaderData?.subcategory.name ?? "Subcategory"} — MediSwift`,
      },
      {
        property: "og:description",
        content: `Shop ${loaderData?.subcategory.name.toLowerCase() ?? "products"} on MediSwift.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubcategoryPage,
});

function SubcategoryPage() {
  const { subcategory, category } = Route.useLoaderData();
  const subProducts = products.filter((p) => p.subcategory === subcategory.slug);

  // Sibling subcategories within the same parent category
  const siblings = category.subcategories.filter((s) => s.slug !== subcategory.slug);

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
            params={{ slug: category.slug }}
            className="hover:text-brand"
          >
            {category.name}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-ink">{subcategory.name}</span>
        </nav>

        {/* Page heading */}
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3 rounded-xl bg-card px-5 py-5 shadow-card sm:px-8">
          <div>
            <h1 className="text-[24px] font-semibold tracking-tight text-ink">
              {subcategory.name}
            </h1>
            <p className="mt-1 text-[12px] text-ink-soft">
              {subcategory.name} in {category.name} · {subProducts.length} products
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11.5px] text-ink-soft">Related:</span>
            {siblings.map((s) => (
              <Link
                key={s.slug}
                to="/subcategory/$slug"
                params={{ slug: s.slug }}
                className="rounded-full border border-border px-3 py-1 text-[11px] text-ink transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="mt-4 rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
          <div className="mt-4 first:mt-0">
            <ProductGrid items={subProducts} />
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
