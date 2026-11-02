import * as React from "react";
import logo from "@/assets/logo-horizontal.png.asset.json";
import { Lock, Mail, ShieldCheck, User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/** Official brand marks rendered inline so we don't depend on an icon pack. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

function AppleMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

type Mode = "login" | "signup";

/**
 * Login / Sign up modal shown from the header link.
 * Supports Google and Apple sign-in for both modes; the email form is
 * a placeholder until authentication is wired to the backend.
 */
export function AuthModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [mode, setMode] = React.useState<Mode>("login");

  const isSignup = mode === "signup";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[400px] bg-card">
        <DialogHeader>
          <div className="flex justify-center">
            <img
              src={logo.url}
              alt="MediSwift — Where Healthcare Meets Technology"
              className="h-11 w-auto object-contain"
              width={320}
              height={120}
            />
          </div>
          <DialogTitle className="text-center text-[16px] font-semibold text-ink">
            {isSignup ? "Create your account" : "Welcome back"}
          </DialogTitle>
          <DialogDescription className="text-center text-[12px] text-ink-soft">
            {isSignup
              ? "Sign up to order medicines and track deliveries in seconds."
              : "Sign in to continue your healthcare journey."}
          </DialogDescription>
        </DialogHeader>

        {/* Login / Sign up switch */}
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-page p-1">
          {(["login", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-md py-2 text-[12.5px] font-medium transition-all ${
                mode === m
                  ? "gradient-brand text-brand-foreground shadow-pill"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {m === "login" ? "Login" : "Sign up"}
            </button>
          ))}
        </div>

        {/* Social sign-in */}
        <div className="space-y-2">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-border bg-card px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-brand-soft"
          >
            <GoogleMark />
            Continue with Google
          </button>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-ink px-4 py-2.5 text-[13px] font-medium text-card transition-opacity hover:opacity-90"
          >
            <AppleMark className="h-[18px] w-[18px]" />
            Continue with Apple
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-[10.5px] uppercase tracking-wide text-ink-soft">or with email</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* Email form (placeholder until the backend is connected) */}
        <form
          className="space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            onOpenChange(false);
          }}
        >
          {isSignup && (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-page px-3 py-2 focus-within:border-brand">
              <User className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
              <input
                required
                type="text"
                placeholder="Full name"
                className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-soft/70"
              />
            </div>
          )}
          <div className="flex items-center gap-2 rounded-lg border border-border bg-page px-3 py-2 focus-within:border-brand">
            <Mail className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
            <input
              required
              type="email"
              placeholder="Email address"
              className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-soft/70"
            />
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-page px-3 py-2 focus-within:border-brand">
            <Lock className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
            <input
              required
              type="password"
              placeholder="Password"
              className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-soft/70"
            />
          </div>

          {!isSignup && (
            <div className="flex justify-end">
              <button
                type="button"
                className="text-[11px] font-medium text-brand hover:underline"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg gradient-brand px-4 py-2.5 text-[13px] font-medium text-brand-foreground shadow-pill"
          >
            {isSignup ? "Create account" : "Login"}
          </button>
        </form>

        <p className="flex items-start gap-1.5 text-[10.5px] leading-relaxed text-ink-soft">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-chart-2" />
          By continuing you agree to our Terms of Use and Privacy Policy.
        </p>
      </DialogContent>
    </Dialog>
  );
}
