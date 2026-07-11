import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Download,
  Heart,
  Loader2,
  Lock,
  RefreshCcw,
  Smartphone,
  Wallet,
} from "lucide-react";
import { fetchCampaign, postDonation } from "../lib/api";
import { peso, cx } from "../lib/utils";
import { useAuth } from "../context/AuthContext";
import type { DonationReceipt } from "../types";

const suggested = [100, 250, 500, 1000, 2500, 5000];

const methods = [
  { id: "gcash", label: "GCash", icon: <Smartphone size={20} />, note: "Instant via QR or app" },
  { id: "maya", label: "Maya", icon: <Wallet size={20} />, note: "Instant via app" },
  { id: "card", label: "Card (Stripe)", icon: <CreditCard size={20} />, note: "Visa · Mastercard · JCB" },
  { id: "paypal", label: "PayPal", icon: <Heart size={20} />, note: "Balance or linked card" },
];

type Step = 1 | 2 | 3 | 4;

export default function Donate() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { data: campaign } = useQuery({
    queryKey: ["campaign", id],
    queryFn: () => fetchCampaign(id!),
    enabled: Boolean(id),
  });

  const [step, setStep] = useState<Step>(1);
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState("");
  const [recurring, setRecurring] = useState(false);
  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [method, setMethod] = useState("gcash");
  const [receipt, setReceipt] = useState<DonationReceipt | null>(null);

  const donate = useMutation({
    mutationFn: postDonation,
    onSuccess: (r) => {
      // brief "processing" beat so the payment step feels real
      setTimeout(() => {
        setReceipt(r);
        setStep(4);
      }, 1200);
    },
  });

  if (!campaign)
    return (
      <div className="px-6 pt-32">
        <div className="card mx-auto h-96 max-w-2xl animate-pulse" />
      </div>
    );

  const finalAmount = custom ? Number(custom) || 0 : amount;

  const submit = () =>
    donate.mutate({
      campaignId: campaign.id,
      amount: finalAmount,
      name,
      email,
      anonymous,
      recurring,
      method,
    });

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-2xl">
        {step < 4 && (
          <>
            <Link
              to={`/campaigns/${campaign.id}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-neutral-500 hover:text-brand-700 dark:text-neutral-400"
            >
              <ArrowLeft size={15} /> Back to campaign
            </Link>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
              Donate to <span className="text-brand-700 dark:text-brand-300">{campaign.title}</span>
            </h1>

            {/* Step indicator */}
            <div className="mt-6 flex items-center gap-2" aria-label={`Step ${step} of 3`}>
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={cx(
                    "h-1.5 flex-1 rounded-full transition-colors",
                    s <= step ? "bg-brand-600" : "bg-neutral-200 dark:bg-white/10"
                  )}
                />
              ))}
            </div>
          </>
        )}

        <AnimatePresence mode="wait">
          {/* ── Step 1: amount ── */}
          {step === 1 && (
            <motion.div
              key="amount"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="card mt-6 p-7"
            >
              <div className="glass flex rounded-full p-1">
                {[
                  { v: false, label: "One-time" },
                  { v: true, label: "Monthly" },
                ].map((o) => (
                  <button
                    key={o.label}
                    onClick={() => setRecurring(o.v)}
                    className={cx(
                      "flex-1 rounded-full py-2.5 text-sm font-semibold transition",
                      recurring === o.v
                        ? "bg-brand-600 text-white shadow"
                        : "text-neutral-600 dark:text-neutral-300"
                    )}
                  >
                    {o.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {suggested.map((a) => (
                  <button
                    key={a}
                    onClick={() => {
                      setAmount(a);
                      setCustom("");
                    }}
                    className={cx(
                      "rounded-2xl border py-3.5 font-bold transition",
                      !custom && amount === a
                        ? "border-brand-600 bg-brand-600 text-white shadow-lg shadow-brand-600/25"
                        : "border-neutral-200 bg-white/60 hover:border-brand-400 dark:border-white/10 dark:bg-white/5"
                    )}
                  >
                    {peso(a)}
                  </button>
                ))}
              </div>

              <div className="relative mt-4">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-neutral-400">
                  ₱
                </span>
                <input
                  type="number"
                  min={1}
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  placeholder="Custom amount"
                  aria-label="Custom donation amount"
                  className="input !pl-9"
                />
              </div>

              {recurring && (
                <p className="mt-4 flex items-center gap-2 rounded-2xl bg-brand-50 p-3 text-sm text-brand-800 dark:bg-brand-900/40 dark:text-brand-200">
                  <RefreshCcw size={15} className="shrink-0" />
                  {peso(finalAmount)} will be given monthly. Cancel anytime from your dashboard.
                </p>
              )}

              <button
                disabled={finalAmount < 1}
                onClick={() => setStep(2)}
                className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue <ArrowRight size={17} />
              </button>
            </motion.div>
          )}

          {/* ── Step 2: details ── */}
          {step === 2 && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="card mt-6 p-7"
            >
              <h2 className="font-bold">Your details</h2>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                {user ? "Pre-filled from your account." : "Or donate as a guest — no account needed."}
              </p>
              <div className="mt-5 space-y-4">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name (optional for guests)"
                  aria-label="Full name"
                  className="input"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email for your receipt"
                  aria-label="Email"
                  className="input"
                />
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-black/[0.03] p-4 dark:bg-white/5">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="h-4 w-4 accent-brand-600"
                  />
                  <span className="text-sm">
                    <span className="font-semibold">Give anonymously</span> — hide my name from the
                    public donor wall
                  </span>
                </label>
              </div>
              <div className="mt-6 flex gap-3">
                <button onClick={() => setStep(1)} className="btn-secondary flex-1">
                  <ArrowLeft size={16} /> Back
                </button>
                <button onClick={() => setStep(3)} className="btn-primary flex-1">
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* ── Step 3: payment ── */}
          {step === 3 && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="card mt-6 p-7"
            >
              <h2 className="font-bold">Payment method</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {methods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={cx(
                      "flex items-center gap-3 rounded-2xl border p-4 text-left transition",
                      method === m.id
                        ? "border-brand-600 bg-brand-50 ring-2 ring-brand-600/20 dark:bg-brand-900/40"
                        : "border-neutral-200 bg-white/60 hover:border-brand-400 dark:border-white/10 dark:bg-white/5"
                    )}
                  >
                    <span
                      className={cx(
                        "grid h-10 w-10 place-items-center rounded-xl",
                        method === m.id
                          ? "bg-brand-600 text-white"
                          : "bg-neutral-100 text-neutral-500 dark:bg-white/10"
                      )}
                    >
                      {m.icon}
                    </span>
                    <span>
                      <span className="block font-semibold">{m.label}</span>
                      <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                        {m.note}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-black/[0.03] p-4 text-sm dark:bg-white/5">
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">
                    {recurring ? "Monthly donation" : "One-time donation"}
                  </span>
                  <span className="font-bold">{peso(finalAmount)}</span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Platform fee</span>
                  <span className="font-bold text-brand-700 dark:text-brand-300">₱0 — 100% goes to the cause</span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button onClick={() => setStep(2)} className="btn-secondary flex-1" disabled={donate.isPending}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button onClick={submit} disabled={donate.isPending} className="btn-primary flex-1">
                  {donate.isPending ? (
                    <>
                      <Loader2 size={17} className="animate-spin" /> Processing…
                    </>
                  ) : (
                    <>
                      <Lock size={15} /> Donate {peso(finalAmount)}
                    </>
                  )}
                </button>
              </div>
              <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-neutral-400">
                <Lock size={11} /> 256-bit encrypted · PCI-DSS compliant · Demo mode: no real charge
              </p>
            </motion.div>
          )}

          {/* ── Step 4: success ── */}
          {step === 4 && receipt && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.35 }}
              className="card mt-10 p-10 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", bounce: 0.5 }}
                className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-100 dark:bg-brand-900/50"
              >
                <CheckCircle2 size={44} className="text-brand-600 dark:text-brand-300" />
              </motion.div>
              <h1 className="mt-6 text-3xl font-extrabold tracking-tight">
                Salamat, {receipt.name.split(" ")[0]}!
              </h1>
              <p className="mx-auto mt-3 max-w-md text-neutral-500 dark:text-neutral-400">
                Your {receipt.recurring ? "monthly " : ""}donation of{" "}
                <span className="font-bold text-brand-700 dark:text-brand-300">
                  {peso(receipt.amount)}
                </span>{" "}
                to <span className="font-semibold">{receipt.campaignTitle}</span> is confirmed.
                {email && " A receipt is on its way to your inbox."}
              </p>

              <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-dashed border-neutral-300 p-4 text-sm dark:border-white/15">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Receipt no.</span>
                  <span className="font-mono font-bold">{receipt.id}</span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span className="text-neutral-400">Method</span>
                  <span className="font-semibold capitalize">{receipt.method}</span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span className="text-neutral-400">Date</span>
                  <span className="font-semibold">
                    {new Date(receipt.date).toLocaleDateString("en-PH")}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button className="btn-secondary text-sm">
                  <Download size={15} /> Download receipt
                </button>
                <Link to="/campaigns" className="btn-primary text-sm">
                  Support another cause
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
