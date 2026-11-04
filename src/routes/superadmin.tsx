import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/logo-horizontal.png.asset.json";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  IndianRupee,
  ShoppingBag,
  Users,
  XCircle,
} from "lucide-react";

export const Route = createFileRoute("/superadmin")({
  component: SuperAdminDashboard,
  head: () => ({
    meta: [
      { title: "Superadmin Dashboard — MediSwift" },
      {
        name: "description",
        content:
          "Platform-wide overview of users, pharmacies, orders and revenue on the MediSwift superadmin dashboard.",
      },
      { property: "og:title", content: "Superadmin Dashboard — MediSwift" },
      {
        property: "og:description",
        content: "Manage pharmacies, users and orders across the MediSwift platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

// -------------------------------------------------------------- dummy data

const stats = [
  { label: "Total Users", value: "12,480", delta: "+312 this week", Icon: Users },
  { label: "Active Pharmacies", value: "86", delta: "4 pending approval", Icon: Building2 },
  { label: "Orders Today", value: "1,204", delta: "+18% vs yesterday", Icon: ShoppingBag },
  { label: "Revenue (MTD)", value: "₹42.6L", delta: "+12% vs last month", Icon: IndianRupee },
];

const recentOrders = [
  { id: "MS-90341", customer: "Rhea Shah", pharmacy: "MediSwift — Thaltej", amount: 612, status: "Delivered" },
  { id: "MS-90340", customer: "Kunal Patel", pharmacy: "LifeCare Chemist", amount: 348, status: "Out for delivery" },
  { id: "MS-90339", customer: "Meera Joshi", pharmacy: "Wellness Medico", amount: 1240, status: "Packed" },
  { id: "MS-90338", customer: "Aditya Nair", pharmacy: "MediSwift — Thaltej", amount: 165, status: "Placed" },
  { id: "MS-90337", customer: "Priya Verma", pharmacy: "Shree Medical", amount: 520, status: "Rejected" },
];

const pendingPharmacies = [
  { name: "Star Health Chemist", area: "Satellite, Ahmedabad", owner: "Rajesh Mehta", license: "GJ-PH-88213" },
  { name: "CarePoint Pharmacy", area: "Bopal, Ahmedabad", owner: "Sneha Trivedi", license: "GJ-PH-88347" },
  { name: "Sanjivani Medicals", area: "Navrangpura, Ahmedabad", owner: "Amit Bhatt", license: "GJ-PH-88412" },
];

// ------------------------------------------------------------------ page

function SuperAdminDashboard() {
  const [reviewed, setReviewed] = React.useState<Record<string, "approved" | "rejected">>({});

  return (
    <div className="min-h-screen bg-page">
      {/* Top bar */}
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
            Superadmin Console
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
                SA
              </span>
              <p className="hidden text-[12px] font-medium text-ink sm:block">Super Admin</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1536px] px-4 py-5 lg:px-8">
        <h1 className="text-[20px] font-semibold tracking-tight text-ink">Platform Overview</h1>
        <p className="mt-0.5 text-[12px] text-ink-soft">
          Everything happening across MediSwift at a glance.
        </p>

        {/* Stats */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, delta, Icon }) => (
            <div key={label} className="rounded-xl bg-card p-4 shadow-card">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium text-ink-soft">{label}</p>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft">
                  <Icon className="h-4 w-4 text-brand" />
                </span>
              </div>
              <p className="mt-2 text-[24px] font-semibold tracking-tight text-ink">{value}</p>
              <p className="mt-1 text-[11px] text-ink-soft">{delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]">
          {/* Recent orders */}
          <section className="rounded-xl bg-card p-4 shadow-card sm:p-5">
            <h2 className="text-[15px] font-semibold text-ink">Recent Orders</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="text-[11px] uppercase tracking-wide text-ink-soft">
                    <th className="pb-2 font-medium">Order</th>
                    <th className="pb-2 font-medium">Customer</th>
                    <th className="pb-2 font-medium">Pharmacy</th>
                    <th className="pb-2 font-medium">Amount</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((o) => (
                    <tr key={o.id} className="border-t border-border text-[12px]">
                      <td className="py-2.5 font-medium text-ink">{o.id}</td>
                      <td className="py-2.5 text-ink-soft">{o.customer}</td>
                      <td className="py-2.5 text-ink-soft">{o.pharmacy}</td>
                      <td className="py-2.5 font-medium text-ink">₹{o.amount}</td>
                      <td className="py-2.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            o.status === "Rejected"
                              ? "bg-destructive/10 text-destructive"
                              : o.status === "Delivered"
                                ? "bg-chart-2/15 text-chart-2"
                                : "bg-brand-soft text-brand"
                          }`}
                        >
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Pharmacy onboarding approvals */}
          <section className="rounded-xl bg-card p-4 shadow-card sm:p-5">
            <h2 className="text-[15px] font-semibold text-ink">Pending Pharmacy Approvals</h2>
            <ul className="mt-3 space-y-2.5">
              {pendingPharmacies.map((p) => {
                const decision = reviewed[p.name];
                return (
                  <li key={p.name} className="rounded-lg border border-border p-3">
                    <p className="text-[13px] font-medium text-ink">{p.name}</p>
                    <p className="mt-0.5 text-[11px] text-ink-soft">
                      {p.owner} · {p.area} · License {p.license}
                    </p>
                    {decision ? (
                      <p
                        className={`mt-2 inline-flex items-center gap-1 text-[11.5px] font-medium ${
                          decision === "approved" ? "text-chart-2" : "text-destructive"
                        }`}
                      >
                        {decision === "approved" ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" />
                        )}
                        {decision === "approved" ? "Approved" : "Rejected"}
                      </p>
                    ) : (
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() =>
                            setReviewed((prev) => ({ ...prev, [p.name]: "approved" }))
                          }
                          className="rounded-md bg-chart-2/15 px-3 py-1.5 text-[11px] font-medium text-chart-2"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            setReviewed((prev) => ({ ...prev, [p.name]: "rejected" }))
                          }
                          className="rounded-md bg-destructive/10 px-3 py-1.5 text-[11px] font-medium text-destructive"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
