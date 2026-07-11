import { useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BadgeCheck, Check, ShieldAlert, Users, Wallet, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { peso, cx } from "../lib/utils";
import { useChartTheme } from "../lib/chartTheme";
import Reveal from "../components/Reveal";

const monthlyDonations = [
  { month: "Feb", amount: 3.1 },
  { month: "Mar", amount: 4.2 },
  { month: "Apr", amount: 3.8 },
  { month: "May", amount: 5.6 },
  { month: "Jun", amount: 6.4 },
  { month: "Jul", amount: 7.9 },
];

const initialPending = [
  { id: "p-1", title: "Clean Water Wells for Samar", organizer: "AguaVida PH", goal: 1400000, risk: "Low", docs: true },
  { id: "p-2", title: "Laptops for Rural Teachers", organizer: "EdTech Alliance", goal: 650000, risk: "Low", docs: true },
  { id: "p-3", title: "Emergency Flood Response Fund", organizer: "Unregistered Individual", goal: 5000000, risk: "High", docs: false },
];

const recentUsers = [
  { name: "Camille Vergara", email: "camille@example.com", role: "Donor", joined: "Jul 10" },
  { name: "Fr. Dominic Abad", email: "dominic@parish.ph", role: "Organizer", joined: "Jul 9" },
  { name: "Andrea Reyes", email: "andrea.r@example.com", role: "Volunteer", joined: "Jul 9" },
  { name: "Miguel Tan", email: "miguel.t@example.com", role: "Donor", joined: "Jul 8" },
];

export default function Admin() {
  const { user } = useAuth();
  const chart = useChartTheme();
  const [pending, setPending] = useState(initialPending);
  const [decided, setDecided] = useState<Record<string, "approved" | "rejected">>({});

  if (!user) return <Navigate to="/auth" replace />;

  const decide = (id: string, verdict: "approved" | "rejected") => {
    setDecided((d) => ({ ...d, [id]: verdict }));
    setTimeout(() => setPending((p) => p.filter((c) => c.id !== id)), 700);
  };

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
            Admin dashboard
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight md:text-4xl">
            Platform overview
          </h1>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Wallet size={20} />, label: "Raised this month", value: "₱7.9M", sub: "+23% vs June" },
            { icon: <BadgeCheck size={20} />, label: "Active campaigns", value: "148", sub: "12 featured" },
            { icon: <ShieldAlert size={20} />, label: "Pending approvals", value: String(pending.length), sub: "1 flagged by AI" },
            { icon: <Users size={20} />, label: "Total users", value: "126,540", sub: "+1,204 this week" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
                  {s.icon}
                </span>
                <p className="mt-4 text-2xl font-extrabold tracking-tight">{s.value}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{s.label}</p>
                <p className="mt-1 text-xs font-medium text-brand-700 dark:text-brand-300">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          {/* Approvals queue */}
          <Reveal>
            <div className="card p-6">
              <h2 className="font-bold">Campaign approval queue</h2>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                AI fraud screening + document review before campaigns go live.
              </p>
              <ul className="mt-4 space-y-3">
                {pending.length === 0 && (
                  <li className="rounded-2xl bg-black/[0.03] p-8 text-center text-sm text-neutral-500 dark:bg-white/5 dark:text-neutral-400">
                    Queue clear — all campaigns reviewed.
                  </li>
                )}
                {pending.map((c) => (
                  <li
                    key={c.id}
                    className={cx(
                      "rounded-2xl border p-4 transition",
                      decided[c.id] === "approved" && "border-brand-500 bg-brand-50 opacity-60 dark:bg-brand-900/30",
                      decided[c.id] === "rejected" && "border-red-400 bg-red-50 opacity-60 dark:bg-red-900/20",
                      !decided[c.id] && "border-neutral-200 dark:border-white/10"
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{c.title}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          {c.organizer} · Goal {peso(c.goal, true)} ·{" "}
                          {c.docs ? "Docs complete" : "Missing documents"}
                        </p>
                      </div>
                      <span
                        className={cx(
                          "rounded-full px-3 py-1 text-xs font-bold",
                          c.risk === "High"
                            ? "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
                            : "bg-brand-100 text-brand-800 dark:bg-brand-900/50 dark:text-brand-200"
                        )}
                      >
                        {c.risk === "High" ? "High risk" : "Low risk"}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => decide(c.id, "approved")}
                          aria-label={`Approve ${c.title}`}
                          className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-white transition hover:bg-brand-700"
                        >
                          <Check size={16} />
                        </button>
                        <button
                          onClick={() => decide(c.id, "rejected")}
                          aria-label={`Reject ${c.title}`}
                          className="grid h-9 w-9 place-items-center rounded-full bg-neutral-200 text-neutral-600 transition hover:bg-red-500 hover:text-white dark:bg-white/10 dark:text-neutral-300"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Donations chart */}
          <Reveal delay={0.08}>
            <div className="card p-6">
              <h2 className="font-bold">Donations per month (₱M)</h2>
              <div className="mt-4 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyDonations} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke={chart.grid} vertical={false} />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: chart.axis, fontSize: 12 }}
                      axisLine={{ stroke: chart.grid }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: chart.axis, fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={32}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(137,135,129,0.08)" }}
                      formatter={(v) => [`₱${v}M`, "Donations"]}
                      contentStyle={{
                        background: chart.tooltipBg,
                        border: `1px solid ${chart.tooltipBorder}`,
                        borderRadius: 14,
                        color: chart.ink,
                        fontSize: 13,
                      }}
                    />
                    <Bar
                      dataKey="amount"
                      fill={chart.series[1]}
                      radius={[4, 4, 0, 0]}
                      maxBarSize={34}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Users */}
        <Reveal className="mt-6">
          <div className="card p-6">
            <h2 className="font-bold">Recent signups</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 text-left text-xs uppercase tracking-wide text-neutral-400 dark:border-white/10">
                    <th className="pb-3 font-semibold">User</th>
                    <th className="pb-3 font-semibold">Email</th>
                    <th className="pb-3 font-semibold">Role</th>
                    <th className="pb-3 font-semibold">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((u) => (
                    <tr key={u.email} className="border-b border-neutral-100 last:border-0 dark:border-white/5">
                      <td className="flex items-center gap-2.5 py-3.5 font-medium">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-sky-500 text-xs font-bold text-white">
                          {u.name.charAt(0)}
                        </span>
                        {u.name}
                      </td>
                      <td className="py-3.5 text-neutral-500 dark:text-neutral-400">{u.email}</td>
                      <td className="py-3.5">
                        <span className="rounded-full bg-black/[0.05] px-2.5 py-1 text-xs font-semibold dark:bg-white/10">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3.5 text-neutral-500 dark:text-neutral-400">{u.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
