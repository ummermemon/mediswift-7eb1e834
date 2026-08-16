import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/logo-horizontal.png.asset.json";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Boxes,
  Building2,
  CheckCircle2,
  Clock,
  IndianRupee,
  LayoutDashboard,
  Package,
  Pencil,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Truck,
  X,
  XCircle,
} from "lucide-react";

export const Route = createFileRoute("/pharmacist")({
  component: PharmacistDashboard,
  head: () => ({
    meta: [
      { title: "Pharmacist Dashboard — MediSwift Partner Console" },
      {
        name: "description",
        content:
          "Manage medicine inventory, verify prescriptions, update order status and edit your pharmacy details from the MediSwift pharmacist dashboard.",
      },
      { property: "og:title", content: "Pharmacist Dashboard — MediSwift" },
      {
        property: "og:description",
        content:
          "Inventory, prescriptions, orders and pharmacy settings in one partner console.",
      },
    ],
  }),
});

type TabKey = "overview" | "inventory" | "orders" | "pharmacy";

const tabs: { key: TabKey; label: string; Icon: typeof Boxes }[] = [
  { key: "overview", label: "Overview", Icon: LayoutDashboard },
  { key: "inventory", label: "Medicine Inventory", Icon: Boxes },
  { key: "orders", label: "Orders", Icon: ShoppingBag },
  { key: "pharmacy", label: "Pharmacy Details", Icon: Building2 },
];

const initialInventory = [
  { name: "Dolo 650 Tablet", brand: "Micro Labs", batch: "DL2291", stock: 240, price: 32, expiry: "Mar 2027", rx: false },
  { name: "Azithral 500 Tablet", brand: "Alembic", batch: "AZ1188", stock: 18, price: 118, expiry: "Nov 2026", rx: true },
  { name: "Pan D Capsule", brand: "Alkem", batch: "PD7741", stock: 96, price: 205, expiry: "Aug 2027", rx: true },
  { name: "Volini Pain Relief Gel", brand: "Sun Pharma", batch: "VL5510", stock: 0, price: 165, expiry: "Jan 2027", rx: false },
  { name: "Accu-Chek Test Strips", brand: "Roche", batch: "AC3320", stock: 42, price: 940, expiry: "Jun 2027", rx: false },
  { name: "Shelcal 500 Tablet", brand: "Torrent", batch: "SC9021", stock: 7, price: 148, expiry: "Feb 2027", rx: false },
];

const orderStages = ["Placed", "Packed", "Out for delivery", "Delivered"] as const;

const initialOrders = [
  { id: "MS-90341", customer: "Rhea Shah", area: "Thaltej", items: 4, amount: 612, stage: 0, eta: "22 min", status: "pending" as const },
  { id: "MS-90338", customer: "Kunal Patel", area: "Bodakdev", items: 2, amount: 348, stage: 0, eta: "18 min", status: "pending" as const },
  { id: "MS-90335", customer: "Meera Joshi", area: "Vastrapur", items: 6, amount: 1240, stage: 2, eta: "9 min", status: "approved" as const },
  { id: "MS-90329", customer: "Aditya Nair", area: "Makarba", items: 1, amount: 165, stage: 3, eta: "Delivered", status: "approved" as const },
  { id: "MS-90324", customer: "Priya Verma", area: "Satellite", items: 3, amount: 520, stage: 0, eta: "—", status: "rejected" as const },
];

function PharmacistDashboard() {
  const [tab, setTab] = React.useState<TabKey>("overview");

  return (
    <div className="min-h-screen bg-page">
      <header className="sticky top-0 z-30 border-b border-border bg-card">
        <div className="mx-auto flex max-w-[1536px] items-center gap-3 px-4 py-2.5 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src={logo.url}
              alt="MediSwift"
              className="h-11 w-auto max-w-[190px] object-contain sm:h-12"
              width={320}
              height={120}
            />
          </Link>
          <span className="hidden rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand sm:inline">
            Pharmacist Console
          </span>
          <div className="ml-auto flex items-center gap-2">
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-[12px] font-medium text-ink-soft hover:text-brand sm:flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Storefront
            </Link>
            <div className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand">
                NP
              </span>
              <div className="hidden leading-tight sm:block">
                <p className="text-[12px] font-medium text-ink">Nishit Patel</p>
                <p className="text-[10px] text-ink-soft">MediSwift — Thaltej</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1536px] gap-5 px-4 py-5 lg:px-8">
        {/* Sidebar */}
        <aside className="hidden w-[210px] shrink-0 lg:block">
          <nav className="sticky top-[76px] space-y-1 rounded-xl bg-card p-2 shadow-card">
            {tabs.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[12.5px] font-medium transition-colors ${
                  tab === key
                    ? "gradient-brand text-brand-foreground shadow-pill"
                    : "text-ink-soft hover:bg-brand-soft hover:text-brand"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          {/* Mobile tabs */}
          <div className="mb-4 flex gap-1.5 overflow-x-auto lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-medium ${
                  tab === key
                    ? "gradient-brand text-brand-foreground shadow-pill"
                    : "bg-card text-ink-soft shadow-soft"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </button>
            ))}
          </div>

          {tab === "overview" && <Overview onNavigate={setTab} />}
          {tab === "inventory" && <Inventory />}
          {tab === "orders" && <Orders />}
          {tab === "pharmacy" && <PharmacyDetails />}
        </main>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl bg-card p-4 shadow-card sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[16px] font-semibold tracking-tight text-ink">{title}</h2>
          {subtitle && <p className="mt-0.5 text-[12px] text-ink-soft">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Stat({
  label,
  value,
  hint,
  Icon,
  tone = "brand",
}: {
  label: string;
  value: string;
  hint: string;
  Icon: typeof Boxes;
  tone?: "brand" | "good" | "warn" | "bad";
}) {
  const tones = {
    brand: "bg-brand-soft text-brand",
    good: "bg-chart-2/15 text-chart-2",
    warn: "bg-chart-4/20 text-chart-5",
    bad: "bg-destructive/10 text-destructive",
  }[tone];

  return (
    <div className="rounded-xl bg-card p-4 shadow-card">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[12px] text-ink-soft">{label}</p>
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tones}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-2 text-[24px] font-semibold leading-none tracking-tight text-ink">{value}</p>
      <p className="mt-1.5 text-[11px] text-ink-soft">{hint}</p>
    </div>
  );
}

function Overview({ onNavigate }: { onNavigate: (t: TabKey) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Today's orders" value="38" hint="12 awaiting packing" Icon={ShoppingBag} />
        <Stat label="Pending approvals" value="2" hint="Approve or reject to release" Icon={Package} tone="warn" />
        <Stat label="Low / out of stock" value="3" hint="Reorder soon" Icon={AlertTriangle} tone="bad" />
        <Stat label="Today's revenue" value="₹42,180" hint="+12% vs yesterday" Icon={IndianRupee} tone="good" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <SectionCard
          title="Live order queue"
          subtitle="Orders currently in your fulfilment pipeline"
          action={
            <button
              onClick={() => onNavigate("orders")}
              className="rounded-lg border border-border px-3 py-1.5 text-[12px] font-medium text-brand"
            >
              Manage orders
            </button>
          }
        >
          <ul className="space-y-2">
            {initialOrders.map((o) => (
              <li
                key={o.id}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-border px-3 py-2.5"
              >
                <span className="text-[12.5px] font-medium text-ink">{o.id}</span>
                <span className="text-[12px] text-ink-soft">{o.customer} · {o.area}</span>
                <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-ink-soft">
                  <Clock className="h-3 w-3 text-brand" /> {o.eta}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
                    o.status === "pending"
                      ? "bg-chart-4/20 text-chart-5"
                      : o.status === "rejected"
                        ? "bg-destructive/10 text-destructive"
                        : "bg-chart-2/15 text-chart-2"
                  }`}
                >
                  {o.status === "pending" ? "Pending approval" : o.status === "rejected" ? "Rejected" : orderStages[o.stage]}
                </span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Pharmacy status" subtitle="MediSwift Pharmacy — Thaltej">
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
              <span className="inline-flex items-center gap-2 text-[12.5px] text-ink">
                <Activity className="h-4 w-4 text-chart-2" /> Accepting orders
              </span>
              <span className="rounded-full bg-chart-2/15 px-2 py-0.5 text-[11px] font-medium text-chart-2">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
              <span className="inline-flex items-center gap-2 text-[12.5px] text-ink">
                <BadgeCheck className="h-4 w-4 text-brand" /> Drug licence
              </span>
              <span className="text-[11px] text-ink-soft">Valid till Dec 2027</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
              <span className="inline-flex items-center gap-2 text-[12.5px] text-ink">
                <Truck className="h-4 w-4 text-brand" /> Avg. delivery time
              </span>
              <span className="text-[11px] text-ink-soft">22 min</span>
            </div>
            <button
              onClick={() => onNavigate("pharmacy")}
              className="w-full rounded-lg gradient-brand px-4 py-2.5 text-[12.5px] font-medium text-brand-foreground shadow-pill"
            >
              Edit pharmacy details
            </button>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function stockTone(stock: number) {
  if (stock === 0) return { label: "Out of stock", cls: "bg-destructive/10 text-destructive" };
  if (stock <= 20) return { label: "Low stock", cls: "bg-chart-4/20 text-chart-5" };
  return { label: "In stock", cls: "bg-chart-2/15 text-chart-2" };
}

function Inventory() {
  const [rows, setRows] = React.useState(initialInventory);
  const [q, setQ] = React.useState("");

  const filtered = rows.filter(
    (r) =>
      r.name.toLowerCase().includes(q.toLowerCase()) ||
      r.brand.toLowerCase().includes(q.toLowerCase()),
  );

  const adjust = (name: string, delta: number) =>
    setRows((prev) =>
      prev.map((r) => (r.name === name ? { ...r, stock: Math.max(0, r.stock + delta) } : r)),
    );

  return (
    <SectionCard
      title="Medicine Inventory"
      subtitle={`${rows.length} SKUs · ${rows.filter((r) => r.stock <= 20).length} need attention`}
      action={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5">
            <Search className="h-3.5 w-3.5 text-ink-soft" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search medicine"
              className="w-[150px] bg-transparent text-[12px] text-ink outline-none placeholder:text-ink-soft/70"
            />
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-lg gradient-brand px-3 py-2 text-[12px] font-medium text-brand-foreground shadow-pill">
            <Plus className="h-3.5 w-3.5" /> Add medicine
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-medium">Medicine</th>
              <th className="pb-2 pr-3 font-medium">Batch</th>
              <th className="pb-2 pr-3 font-medium">Expiry</th>
              <th className="pb-2 pr-3 font-medium">Price</th>
              <th className="pb-2 pr-3 font-medium">Stock</th>
              <th className="pb-2 pr-3 font-medium">Status</th>
              <th className="pb-2 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const tone = stockTone(r.stock);
              return (
                <tr key={r.name} className="border-t border-border">
                  <td className="py-3 pr-3">
                    <p className="text-[12.5px] font-medium text-ink">{r.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ink-soft">
                      {r.brand}
                      {r.rx && (
                        <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[10px] font-medium text-brand">
                          Rx
                        </span>
                      )}
                    </p>
                  </td>
                  <td className="py-3 pr-3 text-[12px] text-ink-soft">{r.batch}</td>
                  <td className="py-3 pr-3 text-[12px] text-ink-soft">{r.expiry}</td>
                  <td className="py-3 pr-3 text-[12px] text-ink">₹{r.price}</td>
                  <td className="py-3 pr-3">
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-border px-1.5 py-1">
                      <button
                        aria-label={`Decrease stock of ${r.name}`}
                        onClick={() => adjust(r.name, -1)}
                        className="grid h-5 w-5 place-items-center rounded text-ink-soft hover:bg-brand-soft hover:text-brand"
                      >
                        −
                      </button>
                      <span className="min-w-[28px] text-center text-[12px] font-medium text-ink">
                        {r.stock}
                      </span>
                      <button
                        aria-label={`Increase stock of ${r.name}`}
                        onClick={() => adjust(r.name, 1)}
                        className="grid h-5 w-5 place-items-center rounded text-ink-soft hover:bg-brand-soft hover:text-brand"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <span className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium ${tone.cls}`}>
                      {tone.label}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="inline-flex items-center gap-1 text-[12px] font-medium text-brand">
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[12px] text-ink-soft">
                  No medicines match “{q}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

function Orders() {
  const [rows, setRows] = React.useState(initialOrders);
  const [filter, setFilter] = React.useState<OrderStatus>("pending");

  const decide = (id: string, status: "approved" | "rejected") =>
    setRows((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  const advance = (id: string) =>
    setRows((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              stage: Math.min(orderStages.length - 1, o.stage + 1),
              eta: o.stage + 1 === orderStages.length - 1 ? "Delivered" : o.eta,
            }
          : o,
      ),
    );

  const statusBadge = {
    pending: { label: "Pending approval", cls: "bg-chart-4/20 text-chart-5" },
    placed: { label: "Placed", cls: "bg-brand-soft text-brand" },
    packed: { label: "Packed", cls: "bg-chart-2/15 text-chart-2" },
    out_for_delivery: { label: "Out for delivery", cls: "bg-chart-2/15 text-chart-2" },
    delivered: { label: "Delivered", cls: "bg-chart-2/15 text-chart-2" },
    rejected: { label: "Rejected", cls: "bg-destructive/10 text-destructive" },
  };

  const tabs: { key: OrderStatus; label: string }[] = [
    { key: "pending", label: "Pending approval" },
    { key: "placed", label: "Placed" },
    { key: "packed", label: "Packed" },
    { key: "out_for_delivery", label: "Out for delivery" },
    { key: "delivered", label: "Delivered" },
    { key: "rejected", label: "Rejected" },
  ];

  const counts = React.useMemo(() => {
    const c: Record<OrderStatus, number> = {
      pending: 0,
      placed: 0,
      packed: 0,
      out_for_delivery: 0,
      delivered: 0,
      rejected: 0,
    };
    rows.forEach((o) => {
      c[getOrderStatus(o)] += 1;
    });
    return c;
  }, [rows]);

  const filtered = rows.filter((o) => getOrderStatus(o) === filter);

  return (
    <SectionCard
      title="Orders"
      subtitle={`${rows.filter((o) => o.status === "pending").length} pending approval · manage orders by status`}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map(({ key, label }) => {
          const active = filter === key;
          return (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] font-medium transition-colors ${
                active
                  ? "gradient-brand text-brand-foreground shadow-pill"
                  : "bg-card text-ink-soft shadow-soft hover:text-brand"
              }`}
            >
              {label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold ${
                  active ? "bg-white/20 text-white" : "bg-brand-soft text-brand"
                }`}
              >
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-lg border border-border py-8 text-center text-[12px] text-ink-soft">
            No {tabs.find((t) => t.key === filter)?.label.toLowerCase()} orders right now.
          </div>
        )}
        {filtered.map((o) => (
          <OrderCard
            key={o.id}
            order={o}
            status={getOrderStatus(o)}
            onDecide={decide}
            onAdvance={advance}
          />
        ))}
      </div>
    </SectionCard>
  );
}

type OrderStatus = "pending" | "placed" | "packed" | "out_for_delivery" | "delivered" | "rejected";

function getOrderStatus(o: (typeof initialOrders)[number]): OrderStatus {
  if (o.status === "pending") return "pending";
  if (o.status === "rejected") return "rejected";
  if (o.stage === 0) return "placed";
  if (o.stage === 1) return "packed";
  if (o.stage === 2) return "out_for_delivery";
  return "delivered";
}

function OrderCard({
  order,
  status,
  onDecide,
  onAdvance,
}: {
  order: (typeof initialOrders)[number];
  status: OrderStatus;
  onDecide: (id: string, status: "approved" | "rejected") => void;
  onAdvance: (id: string) => void;
}) {
  const statusBadge = {
    pending: { label: "Pending approval", cls: "bg-chart-4/20 text-chart-5" },
    placed: { label: "Placed", cls: "bg-brand-soft text-brand" },
    packed: { label: "Packed", cls: "bg-chart-2/15 text-chart-2" },
    out_for_delivery: { label: "Out for delivery", cls: "bg-chart-2/15 text-chart-2" },
    delivered: { label: "Delivered", cls: "bg-chart-2/15 text-chart-2" },
    rejected: { label: "Rejected", cls: "bg-destructive/10 text-destructive" },
  };

  return (
    <article className="rounded-lg border border-border p-3.5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="grid h-9 w-9 place-items-center rounded-md bg-brand-soft">
          <Package className="h-4 w-4 text-brand" />
        </span>
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-ink">{order.id}</h3>
          <p className="text-[11.5px] text-ink-soft">
            {order.customer} · {order.area} · {order.items} items
          </p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-[13px] font-semibold text-ink">₹{order.amount}</span>
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${statusBadge[status].cls}`}>
            {statusBadge[status].label}
          </span>
        </div>
      </div>

      {status === "pending" ? (
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
          <p className="text-[11.5px] text-ink-soft">Review the order before accepting it for fulfilment.</p>
          <div className="flex gap-2">
            <button
              onClick={() => onDecide(order.id, "approved")}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg gradient-brand px-3 py-2 text-[12px] font-medium text-brand-foreground shadow-pill sm:flex-initial"
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> Approve
            </button>
            <button
              onClick={() => onDecide(order.id, "rejected")}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-destructive/30 px-3 py-2 text-[12px] font-medium text-destructive sm:flex-initial"
            >
              <XCircle className="h-3.5 w-3.5" /> Reject
            </button>
          </div>
        </div>
      ) : status === "rejected" ? (
        <p className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] text-ink-soft">
          <X className="h-3.5 w-3.5 text-destructive" />
          Order rejected — customer has been notified.
        </p>
      ) : (
        <>
          <ol className="mt-3 grid grid-cols-4 gap-1.5">
            {orderStages.map((s, i) => (
              <li key={s} className="min-w-0">
                <span className={`block h-1.5 rounded-full ${i <= order.stage ? "bg-brand" : "bg-border"}`} />
                <span
                  className={`mt-1.5 block truncate text-[10.5px] ${
                    i <= order.stage ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {s}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11.5px] text-ink-soft">
              <Clock className="h-3.5 w-3.5 text-brand" /> ETA {order.eta}
            </span>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[11.5px] font-medium text-ink-soft">
              <Phone className="h-3.5 w-3.5" /> Call customer
            </button>
            <button
              disabled={order.stage === orderStages.length - 1}
              onClick={() => onAdvance(order.id)}
              className="ml-auto rounded-lg gradient-brand px-3.5 py-2 text-[12px] font-medium text-brand-foreground shadow-pill disabled:opacity-50"
            >
              {order.stage === orderStages.length - 1 ? "Completed" : `Mark as ${orderStages[order.stage + 1]}`}
            </button>
          </div>
        </>
      )}
    </article>
  );
}



function Field({
  label,
  defaultValue,
  type = "text",
}: {
  label: string;
  defaultValue: string;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="block text-[11px] text-ink-soft">
        {label}
      </label>
      <input
        id={id}
        type={type}
        defaultValue={defaultValue}
        className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-[12.5px] text-ink outline-none focus:border-brand"
      />
    </div>
  );
}

function PharmacyDetails() {
  const [online, setOnline] = React.useState(true);

  return (
    <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
      <SectionCard title="Pharmacy Details" subtitle="Shown to customers on the storefront">
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <Field label="Pharmacy name" defaultValue="MediSwift Pharmacy — Thaltej" />
          <Field label="Owner / pharmacist" defaultValue="Nishit Patel" />
          <Field label="Phone" defaultValue="+91 98250 41200" type="tel" />
          <Field label="Email" defaultValue="thaltej@mediswift.in" type="email" />
          <Field label="Drug licence no." defaultValue="GJ-AHM-20B-114872" />
          <Field label="GSTIN" defaultValue="24ABCDE1234F1Z5" />
          <div className="sm:col-span-2">
            <Field label="Address" defaultValue="Shop 4, Sunrise Complex, Thaltej, Ahmedabad 380059" />
          </div>
          <Field label="Opens at" defaultValue="08:00" type="time" />
          <Field label="Closes at" defaultValue="23:00" type="time" />
          <div className="sm:col-span-2">
            <button className="rounded-lg gradient-brand px-4 py-2.5 text-[12.5px] font-medium text-brand-foreground shadow-pill">
              Save changes
            </button>
          </div>
        </form>
      </SectionCard>

      <SectionCard title="Availability" subtitle="Control whether you receive new orders">
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-3">
            <div>
              <p className="text-[12.5px] font-medium text-ink">Accepting orders</p>
              <p className="text-[11px] text-ink-soft">
                {online ? "Customers can order from you now" : "You are hidden from the storefront"}
              </p>
            </div>
            <button
              role="switch"
              aria-checked={online}
              aria-label="Toggle accepting orders"
              onClick={() => setOnline((v) => !v)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                online ? "bg-brand" : "bg-border"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-soft transition-all ${
                  online ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>

          <div className="rounded-lg border border-border px-3 py-3">
            <p className="text-[12.5px] font-medium text-ink">Delivery radius</p>
            <p className="mt-0.5 text-[11px] text-ink-soft">6 km around Thaltej · avg. 22 min</p>
          </div>

          <div className="rounded-lg border border-border px-3 py-3">
            <p className="text-[12.5px] font-medium text-ink">Services offered</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Rx medicines", "OTC", "Devices", "Cold chain", "24x7 helpline"].map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
