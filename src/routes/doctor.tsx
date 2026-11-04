import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/logo-horizontal.png.asset.json";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  MessageSquare,
  Users,
  XCircle,
} from "lucide-react";

export const Route = createFileRoute("/doctor")({
  component: DoctorDashboard,
  head: () => ({
    meta: [
      { title: "Doctor Dashboard — MediSwift" },
      {
        name: "description",
        content:
          "Doctor console for appointments, prescription reviews and patient messages on MediSwift.",
      },
      { property: "og:title", content: "Doctor Dashboard — MediSwift" },
      {
        property: "og:description",
        content: "Manage appointments and patient consultations on MediSwift.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

// -------------------------------------------------------------- dummy data

const stats = [
  { label: "Today's Appointments", value: "14", delta: "3 pending confirmation", Icon: CalendarDays },
  { label: "Total Patients", value: "1,862", delta: "+24 this month", Icon: Users },
  { label: "Pending Reviews", value: "6", delta: "Prescriptions to verify", Icon: ClipboardList },
  { label: "Unread Messages", value: "9", delta: "From 7 patients", Icon: MessageSquare },
];

const appointments = [
  { time: "09:30 AM", patient: "Rhea Shah", mode: "Video call", reason: "Follow-up — thyroid", status: "Confirmed" },
  { time: "10:00 AM", patient: "Kunal Patel", mode: "In clinic", reason: "Back pain consultation", status: "Confirmed" },
  { time: "10:30 AM", patient: "Meera Joshi", mode: "Video call", reason: "Skin allergy", status: "Pending" },
  { time: "11:00 AM", patient: "Aditya Nair", mode: "In clinic", reason: "Annual check-up", status: "Confirmed" },
  { time: "11:30 AM", patient: "Priya Verma", mode: "Video call", reason: "Migraine review", status: "Pending" },
];

const reviews = [
  { patient: "Rhea Shah", medicine: "Thyronorm 50mcg", uploaded: "12 min ago" },
  { patient: "Sohil Khan", medicine: "Montelukast 10mg", uploaded: "35 min ago" },
  { patient: "Nidhi Soni", medicine: "Metformin 500mg", uploaded: "1 hr ago" },
];

// ------------------------------------------------------------------ page

function DoctorDashboard() {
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
            Doctor Console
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
                DR
              </span>
              <div className="hidden leading-tight sm:block">
                <p className="text-[12px] font-medium text-ink">Dr. Aarav Mehta</p>
                <p className="text-[10px] text-ink-soft">General Physician</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1536px] px-4 py-5 lg:px-8">
        <h1 className="text-[20px] font-semibold tracking-tight text-ink">
          Good afternoon, Dr. Mehta
        </h1>
        <p className="mt-0.5 text-[12px] text-ink-soft">
          Here is your practice at a glance for today.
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
          {/* Appointments */}
          <section className="rounded-xl bg-card p-4 shadow-card sm:p-5">
            <h2 className="text-[15px] font-semibold text-ink">Today's Appointments</h2>
            <ul className="mt-3 space-y-2.5">
              {appointments.map((a) => (
                <li
                  key={a.time + a.patient}
                  className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-3"
                >
                  <span className="shrink-0 rounded-md bg-brand-soft px-2.5 py-1.5 text-[11.5px] font-semibold text-brand">
                    {a.time}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-ink">{a.patient}</p>
                    <p className="text-[11px] text-ink-soft">
                      {a.reason} · {a.mode}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      a.status === "Confirmed"
                        ? "bg-chart-2/15 text-chart-2"
                        : "bg-chart-4/15 text-ink"
                    }`}
                  >
                    {a.status}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Prescription review queue */}
          <section className="rounded-xl bg-card p-4 shadow-card sm:p-5">
            <h2 className="text-[15px] font-semibold text-ink">Prescription Reviews</h2>
            <p className="mt-0.5 text-[11px] text-ink-soft">
              Uploaded by patients for verification
            </p>
            <ul className="mt-3 space-y-2.5">
              {reviews.map((r) => {
                const decision = reviewed[r.patient];
                return (
                  <li key={r.patient} className="rounded-lg border border-border p-3">
                    <p className="text-[13px] font-medium text-ink">{r.patient}</p>
                    <p className="mt-0.5 text-[11px] text-ink-soft">
                      {r.medicine} · uploaded {r.uploaded}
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
                        {decision === "approved" ? "Verified" : "Sent back"}
                      </p>
                    ) : (
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() =>
                            setReviewed((prev) => ({ ...prev, [r.patient]: "approved" }))
                          }
                          className="rounded-md bg-chart-2/15 px-3 py-1.5 text-[11px] font-medium text-chart-2"
                        >
                          Verify
                        </button>
                        <button
                          onClick={() =>
                            setReviewed((prev) => ({ ...prev, [r.patient]: "rejected" }))
                          }
                          className="rounded-md bg-destructive/10 px-3 py-1.5 text-[11px] font-medium text-destructive"
                        >
                          Send back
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
