import logo from "@/assets/logo-horizontal.png.asset.json";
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
  Timer,
  Search,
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
    <a href="/" className="flex shrink-0 items-center">
      <img
        src={logo.url}
        alt="MediSwift — Where Healthcare Meets Technology"
        className="h-14 w-auto max-w-[260px] object-contain sm:h-16 lg:h-20"
        width={320}
        height={120}
      />
    </a>
  );
}


export function SiteHeader() {
  return (
    <header className="bg-card">
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center gap-3 px-4 py-2.5 lg:flex-nowrap lg:gap-5 lg:px-8 lg:py-3">
        <Logo />

        {/* Delivery / pincode */}
        <div className="order-3 flex w-full min-w-0 flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-2 shadow-soft sm:gap-4 lg:order-none lg:w-auto lg:flex-1 lg:max-w-[520px]">
          <div className="flex min-w-0 items-center gap-1.5 border-border pr-3 sm:border-r">
            <MapPin className="h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0 leading-tight">
              <p className="text-[11px] text-ink-soft">Deliver to</p>
              <p className="truncate text-[12px] font-medium text-ink">Thaltej, Ahmedabad</p>
            </div>
          </div>
          <div className="flex min-w-0 items-center gap-1.5 border-border pr-3 sm:border-r">
            <Timer className="h-4 w-4 shrink-0 text-chart-2" />
            <div className="min-w-0 leading-tight">
              <p className="text-[11px] text-ink-soft">Delivery in</p>
              <p className="truncate text-[12px] font-semibold text-chart-2">22 minutes</p>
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
            <HeadphonesIcon className="h-4 w-4 text-ink-soft" /> Help
          </a>
          <a className="flex items-center gap-1.5 hover:text-brand" href="#">
            <User className="h-4 w-4 text-ink-soft" /> Login / Sign up
          </a>
          <button className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft">
            <ShoppingCart className="h-4 w-4 text-brand" />
            <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground">
              0
            </span>
          </button>
        </nav>
      </div>

      {/* Category bar */}
      <div className="mx-auto max-w-[1536px] px-4 pb-3 lg:px-8">
        <div className="flex items-stretch gap-2">
          <button className="flex shrink-0 items-center gap-2 rounded-lg gradient-brand px-4 py-3 text-[13px] font-medium text-brand-foreground shadow-pill">
            <Menu className="h-4 w-4" />
            All Categories
          </button>
          <div className="flex min-w-0 flex-1 items-center rounded-lg bg-card shadow-soft">
            <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {navCategories.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  className="flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:bg-brand-soft hover:text-brand"
                >
                  <Icon className="h-4 w-4 text-brand" />
                  {label}
                </a>
              ))}
            </div>
            <button className="flex shrink-0 items-center gap-1 border-border px-4 text-[13px] font-medium text-ink sm:border-l">
              More <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
