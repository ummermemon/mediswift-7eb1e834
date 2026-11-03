import * as React from "react";
import logo from "@/assets/logo-horizontal.png.asset.json";
import { useCart } from "@/components/site/CartProvider";
import { useCategoriesDrawer } from "@/components/site/CategoriesDrawer";
import { AuthModal } from "@/components/site/AuthModal";
import { Link } from "@tanstack/react-router";
import { categories } from "@/data/catalog";
import {
  Gift,
  Stethoscope as ConsultIcon,
  Menu,
  Package,
  MapPin,
  ShoppingCart,
  User,
} from "lucide-react";

export function SiteHeader() {
  const { count, setOpen } = useCart();
  const { setOpen: setDrawerOpen } = useCategoriesDrawer();
  const [authOpen, setAuthOpen] = React.useState(false);

  return (
    <header className="bg-card">
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center gap-3 px-4 py-2.5 lg:flex-nowrap lg:gap-5 lg:px-8 lg:py-3">
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={logo.url}
            alt="MediSwift — Where Healthcare Meets Technology"
            className="h-14 w-auto max-w-[260px] object-contain sm:h-16 lg:h-20"
            width={320}
            height={120}
          />
        </Link>

        {/* Delivery / pincode */}
        <div className="order-3 flex w-full min-w-0 flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-2 shadow-soft sm:gap-4 lg:order-none lg:w-auto lg:flex-1 lg:max-w-[420px]">
          <div className="flex min-w-0 items-center gap-1.5 border-border pr-3 sm:border-r">
            <MapPin className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0 leading-tight">
              <p className="text-[11px] text-ink-soft">Deliver to</p>
              <p className="truncate text-[12px] font-medium text-ink">Thaltej, Ahmedabad</p>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <label className="block text-[10px] text-ink-soft" htmlFor="pincode">
              Enter your pincode
            </label>
            <div className="mt-1 flex items-center gap-2">
              <input
                id="pincode"
                placeholder="e.g. 380055"
                className="min-w-0 flex-1 rounded-md border border-border bg-card px-2.5 py-1.5 text-[12px] text-ink outline-none placeholder:text-ink-soft/70 focus:border-brand"
              />
              <button className="shrink-0 rounded-md bg-brand px-3 py-1.5 text-[12px] font-medium text-brand-foreground transition-colors hover:bg-brand-dark">
                Update
              </button>
            </div>
          </div>
        </div>

        {/* Utility links */}
        <nav className="ml-auto flex items-center gap-4 text-[12px] font-medium text-ink lg:gap-6">
          <a className="hidden items-center gap-1.5 hover:text-brand sm:flex" href="#">
            <Gift className="h-4 w-4 text-ink-soft" /> Offers
          </a>
          <a className="hidden items-center gap-1.5 hover:text-brand sm:flex" href="#">
            <Package className="h-4 w-4 text-ink-soft" /> Track Order
          </a>
          <a className="hidden items-center gap-1.5 hover:text-brand md:flex" href="#">
            <ConsultIcon className="h-4 w-4 text-ink-soft" /> Consult with Doctor
          </a>
          <button
            onClick={() => setAuthOpen(true)}
            className="flex items-center gap-1.5 hover:text-brand"
          >
            <User className="h-4 w-4 text-ink-soft" /> Login / Sign up
          </button>
          <button
            aria-label="Open cart"
            onClick={() => setOpen(true)}
            className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft"
          >
            <ShoppingCart className="h-4 w-4 text-brand" />
            <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground">
              {count}
            </span>
          </button>
        </nav>
      </div>

      {/* Category bar */}
      <div className="mx-auto max-w-[1536px] px-4 pb-3 lg:px-8">
        <div className="flex items-stretch gap-2">
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-lg gradient-brand px-4 py-3 text-[13px] font-medium text-brand-foreground shadow-pill"
          >
            <Menu className="h-4 w-4" />
            All Categories
          </button>
          <div className="flex min-w-0 flex-1 items-center rounded-lg bg-card shadow-soft">
            <div className="flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto px-2 py-2 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {categories.map(({ slug, name, Icon }) => (
                <Link
                  key={slug}
                  to="/category/$slug"
                  params={{ slug }}
                  className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1.5 text-[12px] font-medium text-ink transition-colors hover:bg-brand-soft hover:text-brand lg:min-w-0 lg:shrink"
                >
                  <Icon className="h-4 w-4 text-brand" />
                  <span className="truncate">{name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </header>
  );
}
