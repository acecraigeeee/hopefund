import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  Eye,
  Globe2,
  HeartHandshake,
  Lock,
  PiggyBank,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { fetchStats } from "../lib/api";
import Reveal from "../components/Reveal";
import StatCounter from "../components/StatCounter";
import { peso } from "../lib/utils";

const values = [
  {
    icon: Eye,
    title: "Radical transparency",
    body: "Every peso is tracked in a public ledger. Campaigns publish receipts, photos, and fund allocation breakdowns you can audit any time.",
  },
  {
    icon: ShieldCheck,
    title: "Verified campaigns",
    body: "Organizers pass identity checks and document review before going live. Look for the verification badge on every trusted campaign.",
  },
  {
    icon: HeartHandshake,
    title: "Community first",
    body: "Beneficiaries, volunteers, and donors are all part of the story. Updates flow both ways — you see the impact you funded.",
  },
  {
    icon: Lock,
    title: "Secure by design",
    body: "Payments run through PCI-compliant gateways (Stripe, PayPal, GCash, Maya). We never store card numbers on our servers.",
  },
];

const allocation = [
  { label: "Directly to beneficiaries", pct: 92, color: "from-brand-500 to-brand-400" },
  { label: "Payment processing", pct: 5, color: "from-sky-500 to-sky-400" },
  { label: "Platform operations", pct: 3, color: "from-amber-500 to-amber-400" },
];

const milestones = [
  { year: "2023", text: "HopeFund launches in Manila with 12 pilot campaigns." },
  { year: "2024", text: "First typhoon rapid-response fund raises ₱8M in 72 hours." },
  { year: "2025", text: "Volunteer network passes 5,000 members; QR check-in ships." },
  { year: "2026", text: "Over ₱48M raised across 14 countries — and counting." },
];

export default function About() {
  const { data: stats } = useQuery({ queryKey: ["stats"], queryFn: fetchStats });

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        {/* Mission */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
              <Sprout size={15} /> Our mission
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
              Generosity should be{" "}
              <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">
                easy to give and easy to trust
              </span>
            </h1>
            <p className="mt-5 text-lg text-neutral-500 dark:text-neutral-400">
              HopeFund connects donors, nonprofits, volunteers, and beneficiaries in one secure
              ecosystem — so help moves fast, and every peso is accounted for in the open.
            </p>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal className="mt-14">
          <div className="card grid grid-cols-2 gap-8 p-8 text-center md:grid-cols-4">
            {[
              {
                label: "Raised for good",
                value: stats?.totalRaised ?? 0,
                format: (n: number) => peso(n, true),
              },
              { label: "Generous donors", value: stats?.totalDonors ?? 0 },
              { label: "Campaigns funded", value: stats?.campaignsFunded ?? 0 },
              {
                label: "Success rate",
                value: Math.round((stats?.successRate ?? 0) * 100),
                format: (n: number) => `${n}%`,
              },
            ].map((s) => (
              <div key={s.label}>
                <StatCounter
                  to={s.value}
                  format={s.format}
                  className="text-3xl font-extrabold tracking-tight text-brand-700 dark:text-brand-300"
                />
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Values */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="card h-full p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-300">
                  <v.icon size={22} />
                </span>
                <h2 className="mt-4 text-xl font-bold">{v.title}</h2>
                <p className="mt-2 text-neutral-500 dark:text-neutral-400">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Fund allocation */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-8">
              <div className="flex items-center gap-2">
                <PiggyBank size={20} className="text-brand-600 dark:text-brand-400" />
                <h2 className="text-xl font-bold tracking-tight">Where donations go</h2>
              </div>
              <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                Averaged across all completed campaigns in the last 12 months.
              </p>
              <div className="mt-6 space-y-5">
                {allocation.map((a) => (
                  <div key={a.label}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{a.label}</span>
                      <span className="font-bold text-brand-700 dark:text-brand-300">{a.pct}%</span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-neutral-200/70 dark:bg-white/10">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${a.color}`}
                        style={{ width: `${a.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 flex items-start gap-2 rounded-2xl bg-brand-50 p-4 text-sm text-brand-900 dark:bg-brand-900/40 dark:text-brand-100">
                <BadgeCheck size={18} className="mt-0.5 shrink-0" />
                Annual financial reports are independently audited and downloadable from every
                campaign's transparency tab.
              </p>
            </div>
          </Reveal>

          {/* Timeline */}
          <Reveal delay={0.1}>
            <div className="card h-full p-8">
              <div className="flex items-center gap-2">
                <Globe2 size={20} className="text-brand-600 dark:text-brand-400" />
                <h2 className="text-xl font-bold tracking-tight">Our journey</h2>
              </div>
              <ol className="mt-6 space-y-0">
                {milestones.map((m, i) => (
                  <li key={m.year} className="relative flex gap-4 pb-8 last:pb-0">
                    {i < milestones.length - 1 && (
                      <span className="absolute left-[15px] top-8 h-full w-px bg-brand-200 dark:bg-brand-800" />
                    )}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-[11px] font-bold text-white shadow-md shadow-brand-600/30">
                      {m.year.slice(2)}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-brand-700 dark:text-brand-300">
                        {m.year}
                      </p>
                      <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-300">
                        {m.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal className="mt-16">
          <div className="card relative overflow-hidden p-10 text-center">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" />
            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              Ready to be part of the story?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-neutral-500 dark:text-neutral-400">
              Back a campaign in under a minute, or roll up your sleeves at the next event.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/campaigns" className="btn-primary">
                Browse campaigns
              </Link>
              <Link to="/volunteer" className="btn-secondary">
                Become a volunteer
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
