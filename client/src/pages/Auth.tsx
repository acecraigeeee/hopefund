import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Apple, Chrome, Heart, KeyRound, MailCheck, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Reveal from "../components/Reveal";
import { cx } from "../lib/utils";
import type { Role } from "../types";

type Mode = "signin" | "signup" | "forgot";

const roles: { value: Role; label: string; hint: string }[] = [
  { value: "donor", label: "Donor", hint: "Give & track impact" },
  { value: "organizer", label: "Organizer", hint: "Run campaigns" },
  { value: "volunteer", label: "Volunteer", hint: "Join events" },
  { value: "admin", label: "Admin", hint: "Manage platform" },
];

export default function Auth() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("donor");
  const [resetSent, setResetSent] = useState(false);

  const finish = (userEmail: string, userName?: string, userRole: Role = role) => {
    signIn(userEmail, userName, userRole);
    navigate(userRole === "admin" ? "/admin" : "/dashboard");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === "forgot") {
      setResetSent(true);
      return;
    }
    finish(email, mode === "signup" ? name : undefined);
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setResetSent(false);
  };

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-md">
        <Reveal>
          <div className="mb-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
              <Heart size={26} fill="currentColor" />
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight">
              {mode === "signin" && "Welcome back"}
              {mode === "signup" && "Create your account"}
              {mode === "forgot" && "Reset your password"}
            </h1>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              {mode === "forgot"
                ? "We'll email you a secure reset link."
                : "One account for donating, volunteering, and organizing."}
            </p>
          </div>

          <div className="card p-8">
            {mode !== "forgot" && (
              <>
                <div className="grid gap-3">
                  <button
                    onClick={() => finish("demo.google@hopefund.ph", "Google User")}
                    className="btn-secondary w-full text-sm"
                  >
                    <Chrome size={17} /> Continue with Google
                  </button>
                  <button
                    onClick={() => finish("demo.apple@hopefund.ph", "Apple User")}
                    className="btn-secondary w-full text-sm"
                  >
                    <Apple size={17} /> Continue with Apple
                  </button>
                </div>
                <div className="my-6 flex items-center gap-4">
                  <hr className="flex-1 border-neutral-200 dark:border-white/10" />
                  <span className="text-xs font-medium uppercase tracking-wide text-neutral-400">
                    or with email
                  </span>
                  <hr className="flex-1 border-neutral-200 dark:border-white/10" />
                </div>
              </>
            )}

            <AnimatePresence mode="wait">
              {mode === "forgot" && resetSent ? (
                <motion.div
                  key="reset-sent"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-4 text-center"
                >
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-brand-600 dark:bg-brand-900/60 dark:text-brand-300">
                    <MailCheck size={26} />
                  </span>
                  <h2 className="mt-4 text-lg font-bold">Check your inbox</h2>
                  <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                    If an account exists for{" "}
                    <span className="font-medium text-neutral-700 dark:text-neutral-200">
                      {email}
                    </span>
                    , a reset link is on its way.
                  </p>
                  <button
                    onClick={() => switchMode("signin")}
                    className="btn-secondary mt-6 text-sm"
                  >
                    Back to sign in
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key={mode}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={submit}
                  className="grid gap-4"
                >
                  {mode === "signup" && (
                    <div>
                      <label htmlFor="auth-name" className="mb-1.5 block text-sm font-medium">
                        Full name
                      </label>
                      <input
                        id="auth-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Juan Dela Cruz"
                        required
                        className="input"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="auth-email" className="mb-1.5 block text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="input"
                    />
                  </div>

                  {mode !== "forgot" && (
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="auth-password" className="text-sm font-medium">
                          Password
                        </label>
                        {mode === "signin" && (
                          <button
                            type="button"
                            onClick={() => switchMode("forgot")}
                            className="text-xs font-semibold text-brand-700 hover:underline dark:text-brand-300"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <input
                        id="auth-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        minLength={8}
                        autoComplete={mode === "signup" ? "new-password" : "current-password"}
                        className="input"
                      />
                    </div>
                  )}

                  {mode === "signup" && (
                    <fieldset>
                      <legend className="mb-2 text-sm font-medium">I'm joining as a…</legend>
                      <div className="grid grid-cols-2 gap-2">
                        {roles.map((r) => (
                          <button
                            type="button"
                            key={r.value}
                            onClick={() => setRole(r.value)}
                            aria-pressed={role === r.value}
                            className={cx(
                              "rounded-2xl border p-3 text-left transition",
                              role === r.value
                                ? "border-brand-600 bg-brand-50 dark:border-brand-500 dark:bg-brand-900/40"
                                : "border-neutral-200 hover:border-brand-300 dark:border-white/10 dark:hover:border-brand-700"
                            )}
                          >
                            <span className="block text-sm font-bold">{r.label}</span>
                            <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                              {r.hint}
                            </span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  <button type="submit" className="btn-primary mt-2 w-full">
                    {mode === "signin" && (
                      <>
                        <KeyRound size={16} /> Sign in
                      </>
                    )}
                    {mode === "signup" && "Create account"}
                    {mode === "forgot" && "Send reset link"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            <p className="mt-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
              {mode === "signin" ? (
                <>
                  New to HopeFund?{" "}
                  <button
                    onClick={() => switchMode("signup")}
                    className="font-semibold text-brand-700 hover:underline dark:text-brand-300"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    onClick={() => switchMode("signin")}
                    className="font-semibold text-brand-700 hover:underline dark:text-brand-300"
                  >
                    Sign in
                  </button>
                </>
              )}
            </p>
          </div>

          <p className="mt-6 flex items-start justify-center gap-2 text-center text-xs text-neutral-400 dark:text-neutral-500">
            <ShieldCheck size={14} className="mt-0.5 shrink-0" />
            Demo build: authentication is mocked locally. Production swaps this screen for Firebase
            Auth or Clerk with email verification and 2FA.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
