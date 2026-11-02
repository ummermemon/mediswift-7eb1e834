import { Link } from "@tanstack/react-router";
import { Plus, Star } from "lucide-react";
import { discountPercent, type Product } from "@/data/catalog";
import { useCart } from "./CartProvider";

/**
 * Reusable product tile shown in grids across category, subcategory,
 * search and pharmacy pages. Tapping the card opens the product page;
 * the Add button puts the item straight into the cart.
 */
export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card p-3 transition-shadow hover:shadow-card">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="block"
      >
        <div className="relative grid h-[120px] place-items-center rounded-md bg-brand-soft/60">
          <img
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            loading="lazy"
            className="h-[96px] w-[96px] object-contain transition-transform group-hover:scale-105"
          />
          <span className="absolute left-2 top-2 rounded-full bg-chart-2/15 px-2 py-0.5 text-[10px] font-medium text-chart-2">
            {discountPercent(product)}% off
          </span>
          {product.requiresRx && (
            <span className="absolute right-2 top-2 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand">
              Rx
            </span>
          )}
        </div>

        <h3 className="mt-3 line-clamp-2 text-[13px] font-medium leading-snug text-ink">
          {product.name}
        </h3>
        <p className="mt-1 text-[11px] text-ink-soft">{product.pack}</p>

        <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-ink-soft">
          <Star className="h-3 w-3 fill-chart-4 text-chart-4" />
          {product.rating}
        </span>
      </Link>

      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
        <div className="leading-tight">
          <p className="text-[14px] font-semibold text-ink">₹{product.price}</p>
          <p className="text-[11px] text-ink-soft line-through">₹{product.mrp}</p>
        </div>
        <button
          aria-label={`Add ${product.name} to cart`}
          onClick={() =>
            addItem({
              name: product.name,
              pack: product.pack,
              price: product.price,
              mrp: product.mrp,
              img: product.image,
            })
          }
          className="inline-flex items-center gap-1 rounded-lg gradient-brand px-2.5 py-1.5 text-[11px] font-medium text-brand-foreground shadow-pill"
        >
          <Plus className="h-3 w-3" /> Add
        </button>
      </div>
    </article>
  );
}

/** Responsive grid of product tiles. */
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
