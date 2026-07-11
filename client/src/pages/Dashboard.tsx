import { Link, Navigate } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Award,
  Download,
  Flame,
  Gem,
  HandHeart,
  Heart,
  Home,
  RefreshCcw,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { peso } from "../lib/utils";
import { useChartTheme } from "../lib/chartTheme";
import Reveal from "../components/Reveal";

const monthly = [
  { month: "Jan", amount: 1200 },
  { month: "Feb", amount: 800 },
  { month: "Mar", amount: 2500 },
  { month: "Apr", amount: 1500 },
  { month: "May", amount: 3200 },
  { month: "Jun", amount: 2100 },
  { month: "Jul", amount: 4750 },
];

const byCategory = [
  { name: "Disaster Relief", value: 6800 },
  { name: "Education", value: 4200 },
  { name: "Food Security", value: 3050 },
  { name: "Environment", value: 2000 },
];

const history = [
  { id: "HF-Q9X2K1", campaign: "Rebuild Homes After Typhoon Odette", amount: 1000, date: "Jul 8, 2026", method: "GCash", recurring: false },
  { id: "HF-P7M4T9", campaign: "Feed 1,000 Children Daily", amount: 750, date: "Jul 1, 2026", method: "Maya", recurring: true },
  { id: "HF-N3B8R2", campaign: "Scholarships for First-Gen Students", amount: 2500, date: "Jun 20, 2026", method: "Card", recurring: false },
  { id: "HF-L5C1W7", campaign: "Plant 100,000 Mangroves in Palawan", amount: 500, date: "Jun 12, 2026", method: "PayPal", recurring: false },
  { id: "HF-K2D6Y4", campaign: "Feed 1,000 Children Daily", amount: 750, date: "Jun 1, 2026", method: "Maya", recurring: true },
];

const achievements = [
  { icon: Sprout, label: "First Donation" },
  { icon: Flame, label: "3-Month Streak" },
  { icon: Gem, label: "₱10K Lifetime" },
  { icon: Home, label: "Home Builder" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const chart = useChartTheme();
  const total = byCategory.reduce((s, c) => s + c.value, 0);

  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
            Donor dashboard
          </p>
          <h1 className="mt-1 text-3xl font-extrabold capitalize tracking-tight md:text-4xl">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
        </Reveal>

        {/* Bento stat tiles */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <HandHeart size={20} />, label: "Total donated", value: peso(16050), sub: "+₱4,750 this month" },
            { icon: <Heart size={20} />, label: "Campaigns supported", value: "9", sub: "across 5 categories" },
            { icon: <RefreshCcw size={20} />, label: "Active recurring", value: "2", sub: "₱1,500 / month" },
            { icon: <Flame size={20} />, label: "Giving streak", value: "7 mo", sub: "personal best!" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                  {s.icon}
                </span>
                <p className="mt-4 text-2xl font-extrabold tracking-tight">{s.value}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{s.label}</p>
                <p className="mt-1 text-xs font-medium text-brand-700 dark:text-brand-300">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Charts row */}
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <div className="card p-6">
              <h2 className="flex items-center gap-2 font-bold">
                <TrendingUp size={17} className="text-brand-600" />
                Monthly giving — 2026
              </h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="giving" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={chart.series[0]} stopOpacity={0.28} />
                        <stop offset="100%" stopColor={chart.series[0]} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={chart.grid} strokeDasharray="0" vertical={false} />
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
                      tickFormatter={(v: number) => peso(v, true)}
                      width={56}
                    />
                    <Tooltip
                      cursor={{ stroke: chart.axis, strokeDasharray: "3 3" }}
                      formatter={(v) => [peso(Number(v)), "Donated"]}
                      contentStyle={{
                        background: chart.tooltipBg,
                        border: `1px solid ${chart.tooltipBorder}`,
                        borderRadius: 14,
                        color: chart.ink,
                        fontSize: 13,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke={chart.series[0]}
                      strokeWidth={2}
                      fill="url(#giving)"
                      dot={false}
                      activeDot={{ r: 4, strokeWidth: 2, stroke: chart.tooltipBg }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card p-6">
              <h2 className="font-bold">Giving by category</h2>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={byCategory}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="62%"
                      outerRadius="90%"
                      paddingAngle={3}
                      strokeWidth={0}
                    >
                      {byCategory.map((_, i) => (
                        <Cell key={i} fill={chart.series[i % chart.series.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(v) => peso(Number(v))}
                      contentStyle={{
                        background: chart.tooltipBg,
                        border: `1px solid ${chart.tooltipBorder}`,
                        borderRadius: 14,
                        color: chart.ink,
                        fontSize: 13,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Legend with explicit values (relief for sub-3:1 slot colors) */}
              <ul className="mt-3 space-y-2">
                {byCategory.map((c, i) => (
                  <li key={c.name} className="flex items-center gap-2.5 text-sm">
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: chart.series[i] }}
                    />
                    <span className="flex-1 text-neutral-600 dark:text-neutral-300">{c.name}</span>
                    <span className="font-semibold">{peso(c.value, true)}</span>
                    <span className="w-10 text-right text-xs text-neutral-400">
                      {Math.round((c.value / total) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* History + achievements */}
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-bold">Donation history</h2>
                <button className="btn-secondary !px-4 !py-2 text-xs">
                  <Download size={13} /> Tax receipts
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[540px] text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 text-left text-xs uppercase tracking-wide text-neutral-400 dark:border-white/10">
                      <th className="pb-3 font-semibold">Campaign</th>
                      <th className="pb-3 font-semibold">Date</th>
                      <th className="pb-3 font-semibold">Method</th>
                      <th className="pb-3 text-right font-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((h) => (
                      <tr
                        key={h.id}
                        className="border-b border-neutral-100 last:border-0 dark:border-white/5"
                      >
                        <td className="max-w-[220px] truncate py-3.5 font-medium">
                          {h.campaign}
                          {h.recurring && (
                            <span className="ml-2 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
                              Monthly
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 text-neutral-500 dark:text-neutral-400">{h.date}</td>
                        <td className="py-3.5 text-neutral-500 dark:text-neutral-400">{h.method}</td>
                        <td className="py-3.5 text-right font-bold tabular-nums">
                          {peso(h.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card p-6">
              <h2 className="flex items-center gap-2 font-bold">
                <Award size={17} className="text-amber-500" /> Achievements
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {achievements.map((a) => (
                  <div
                    key={a.label}
                    className="rounded-2xl bg-black/[0.03] p-4 text-center dark:bg-white/5"
                  >
                    <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                      <a.icon size={18} />
                    </span>
                    <p className="mt-2 text-xs font-semibold">{a.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-gradient-to-br from-brand-600 to-teal-600 p-5 text-white">
                <p className="text-sm font-medium opacity-85">Your lifetime impact</p>
                <p className="mt-1 text-lg font-extrabold leading-snug">
                  ≈ 1,070 meals · 2 homes · 41 mangroves
                </p>
                <Link
                  to="/campaigns"
                  className="mt-4 inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-white/25"
                >
                  Grow your impact →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
