import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Search } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductGrid } from "@/components/site/ProductCard";
import { bestSellers, categories, searchProducts } from "@/data/catalog";

/** Reads ?q= from the URL, keeping it always a string. */
const validateSearch = (search: Record<string, unknown>) => ({
  q: typeof search["q"] === "string" ? search["q"] : "",
});

export const Route = createFileRoute("/search")({
  validateSearch,
  head: () => ({
    meta: [
      { title: "Search Products — MediSwift" },
      {
        name: "description",
        content: "Search medicines, healthcare devices, wellness and personal care products on MediSwift.",
      },
      { property: "og:title", content: "Search Products — MediSwift" },
      {
        property: "og:description",
        content: "Search medicines, devices and wellness products on MediSwift.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [input, setInput] = React.useState(q);

  // Keep the input in sync when the user lands with a ?q= link
  React.useEffect(() => setInput(q), [q]);

  const results = searchProducts(q);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/search", search: { q: input }, replace: true });
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1536px] px-4 py-4 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[11.5px] text-ink-soft">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-ink">Search</span>
        </nav>

        {/* Search bar */}
        <form
          onSubmit={submit}
          className="mt-3 flex items-center gap-2 rounded-xl bg-card px-4 py-3 shadow-card"
        >
          <Search className="h-4 w-4 shrink-0 text-brand" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Search products"
            autoFocus
            placeholder="Search for medicines, wellness, devices…"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-ink-soft/70"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg gradient-brand px-4 py-2 text-[12px] font-medium text-brand-foreground shadow-pill"
          >
            Search
          </button>
        </form>

        {/* No query yet: show popular categories + best sellers */}
        {!q.trim() ? (
          <>
            <div className="mt-4 rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
              <h2 className="text-[14px] font-semibold text-ink">Popular Categories</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    to="/category/$slug"
                    params={{ slug: c.slug }}
                    className="rounded-full border border-border px-3 py-1.5 text-[11.5px] text-ink transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
              <h2 className="text-[14px] font-semibold text-ink">Best Sellers</h2>
              <div className="mt-4">
                <ProductGrid items={bestSellers()} />
              </div>
            </div>
          </>
        ) : results.length > 0 ? (
          <div className="mt-4 rounded-xl bg-card px-4 py-5 shadow-card sm:px-6">
            <h2 className="text-[14px] font-semibold text-ink">
              Results for “{q}”{" "}
              <span className="font-normal text-ink-soft">({results.length})</span>
            </h2>
            <div className="mt-4">
              <ProductGrid items={results} />
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-xl bg-card px-4 py-12 text-center shadow-card sm:px-6">
            <p className="text-[14px] font-medium text-ink">No products found for “{q}”</p>
            <p className="mt-1 text-[12px] text-ink-soft">
              Try a different spelling or browse the categories above.
            </p>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
