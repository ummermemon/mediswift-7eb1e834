import {
  ChevronDown,
  Gift,
  HeadphonesIcon,
  Menu,
  Package,
  Pill,
  MapPin,
  ShoppingCart,
  Stethoscope,
  SprayCan,
  Baby,
  CupSoda,
  Heart,
  Leaf,
  Accessibility,
  User,
} from "lucide-react";

const navCategories = [
  { label: "Medicines", Icon: Pill },
  { label: "Healthcare Devices", Icon: Stethoscope },
  { label: "Personal Care", Icon: SprayCan },
  { label: "Baby Care", Icon: Baby },
  { label: "Health Drinks", Icon: CupSoda },
  { label: "Wellness", Icon: Heart },
  { label: "Ayurveda", Icon: Leaf },
  { label: "Elderly Care", Icon: Accessibility },
];

function Logo() {
  return (
    <div className="flex shrink-0 items-center gap-2.5">
      <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-[14px] gradient-brand shadow-pill">
        <span className="text-2xl font-bold leading-none text-brand-foreground">+</span>
        <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-brand-light ring-2 ring-card">
          <Pill className="h-2.5 w-2.5 text-brand-foreground" />
        </span>
      </div>
      <div className="leading-none">
        <p className="text-[26px] font-extrabold tracking-tight text-brand-dark">
          Medi<span className="italic text-brand-light">Swift</span>
          <span className="ml-1 inline-block align-middle text-brand-light">≈</span>
        </p>
        <p className="mt-0.5 text-[9px] font-medium tracking-wide text-ink-soft">
          Where Healthcare Meets Technology.
        </p>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="bg-card">
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center gap-4 px-4 py-3 lg:flex-nowrap lg:gap-6 lg:px-9 lg:py-4">
        <Logo />

        {/* Delivery / pincode */}
        <div className="order-3 flex w-full min-w-0 flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 shadow-soft sm:gap-5 lg:order-none lg:w-auto lg:flex-1 lg:max-w-[520px]">
          <div className="flex min-w-0 items-center gap-2 border-border pr-4 sm:border-r">
            <MapPin className="h-5 w-5 shrink-0 text-brand" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[13px] font-semibold text-ink">Makarba, Ahmedabad</p>
              <p className="text-[13px] text-ink-soft">Deliver to</p>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <label className="block text-[11px] text-ink-soft" htmlFor="pincode">
              Enter your pincode
            </label>
            <div className="mt-1 flex items-center gap-2">
              <input
                id="pincode"
                placeholder="e.g. 380055"
                className="min-w-0 flex-1 rounded-lg border border-border bg-card px-3 py-2 text-[13px] text-ink outline-none placeholder:text-ink-soft/70 focus:border-brand"
              />
              <button className="shrink-0 rounded-lg bg-brand px-4 py-2 text-[13px] font-semibold text-brand-foreground transition-colors hover:bg-brand-dark">
                Update
              </button>
            </div>
          </div>
        </div>

        {/* Utility links */}
        <nav className="ml-auto flex items-center gap-5 text-[13px] font-medium text-ink lg:gap-7">
          <a className="hidden items-center gap-2 hover:text-brand sm:flex" href="#">
            <Gift className="h-[18px] w-[18px] text-ink-soft" /> Offers
          </a>
          <a className="hidden items-center gap-2 hover:text-brand sm:flex" href="#">
            <Package className="h-[18px] w-[18px] text-ink-soft" /> Track Order
          </a>
          <a className="hidden items-center gap-2 hover:text-brand md:flex" href="#">
            <HeadphonesIcon className="h-[18px] w-[18px] text-ink-soft" /> Help
          </a>
          <a className="flex items-center gap-2 hover:text-brand" href="#">
            <User className="h-[18px] w-[18px] text-ink-soft" /> Login / Sign up
          </a>
          <button className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft">
            <ShoppingCart className="h-[18px] w-[18px] text-brand" />
            <span className="absolute -right-1 -top-1 grid h-[18px] w-[18px] place-items-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground">
              0
            </span>
          </button>
        </nav>
      </div>

      {/* Category bar */}
      <div className="mx-auto max-w-[1536px] px-4 pb-4 lg:px-9">
        <div className="flex items-stretch gap-3">
          <button className="flex shrink-0 items-center gap-3 rounded-xl gradient-brand px-5 py-4 text-[15px] font-semibold text-brand-foreground shadow-pill">
            <Menu className="h-5 w-5" />
            All Categories
          </button>
          <div className="flex min-w-0 flex-1 items-center rounded-xl bg-card shadow-soft">
            <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {navCategories.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  className="flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-[14px] font-medium text-ink transition-colors hover:bg-brand-soft hover:text-brand"
                >
                  <Icon className="h-[18px] w-[18px] text-brand" />
                  {label}
                </a>
              ))}
            </div>
            <button className="flex shrink-0 items-center gap-1.5 border-border px-5 text-[14px] font-medium text-ink sm:border-l">
              More <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
