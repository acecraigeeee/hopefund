import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  HandHeart,
  Medal,
  Sparkles,
  Trophy,
} from "lucide-react";
import { fetchLeaderboard, fetchStats } from "../lib/api";
import Reveal from "../components/Reveal";
import StatCounter from "../components/StatCounter";
import { cx } from "../lib/utils";

const skills = [
  "Teaching",
  "Medical",
  "Construction",
  "Logistics",
  "Cooking",
  "Photography",
  "Translation",
  "Counseling",
  "Tech Support",
  "Fundraising",
];

const perks = [
  {
    icon: Clock,
    title: "Track your hours",
    body: "Every shift is logged at QR check-in. Watch your lifetime impact grow.",
  },
  {
    icon: Award,
    title: "Digital certificates",
    body: "Earn verifiable certificates for every event — great for school and work portfolios.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible scheduling",
    body: "Pick shifts that fit your life: weekend brigades, weekday tutoring, or remote support.",
  },
  {
    icon: Trophy,
    title: "Achievements & badges",
    body: "Climb from Bronze Heart to Platinum Heart as your hours and events stack up.",
  },
];

const badgeStyles: Record<string, string> = {
  "Platinum Heart": "bg-gradient-to-r from-slate-300 to-slate-100 text-slate-700",
  "Gold Heart": "bg-gradient-to-r from-amber-300 to-yellow-200 text-amber-800",
  "Silver Heart": "bg-gradient-to-r from-neutral-300 to-neutral-200 text-neutral-700",
};

export default function Volunteer() {
  const { data: leaderboard } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: fetchLeaderboard,
  });
  const { data: stats } = useQuery({ queryKey: ["stats"], queryFn: fetchStats });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (s: string) =>
    setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        {/* Hero */}
        <Reveal>
          <div className="flex flex-col items-start gap-10 md:flex-row md:items-center">
            <div className="flex-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
                <HandHeart size={15} /> Volunteer with HopeFund
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
                Give your time.
                <br />
                <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">
                  Change a life.
                </span>
              </h1>
              <p className="mt-4 max-w-lg text-lg text-neutral-500 dark:text-neutral-400">
                Join{" "}
                {stats ? (
                  <StatCounter
                    to={stats.volunteers}
                    className="font-semibold text-brand-700 dark:text-brand-300"
                  />
                ) : (
                  "thousands of"
                )}{" "}
                volunteers building homes, teaching kids, and responding to disasters across the
                Philippines.
              </p>
            </div>
            <div className="grid w-full grid-cols-2 gap-4 md:w-auto">
              {[
                { label: "Active volunteers", value: stats?.volunteers ?? 0 },
                { label: "Hours logged this year", value: 214_780 },
              ].map((s) => (
                <div key={s.label} className="card p-6 text-center md:w-44">
                  <StatCounter to={s.value} className="text-2xl font-extrabold tracking-tight" />
                  <p className="mt-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Perks */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-300">
                  <p.icon size={20} />
                </span>
                <h3 className="mt-4 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Registration */}
          <Reveal className="lg:col-span-3">
            <div className="card p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-600 dark:bg-brand-900/60 dark:text-brand-300">
                    <CheckCircle2 size={32} />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold">
                    Welcome aboard, {name.split(" ")[0]}!
                  </h2>
                  <p className="mx-auto mt-3 max-w-sm text-neutral-500 dark:text-neutral-400">
                    Your volunteer profile is ready. We'll email you at{" "}
                    <span className="font-medium text-neutral-700 dark:text-neutral-200">
                      {email}
                    </span>{" "}
                    when events matching your skills open up.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link to="/events" className="btn-primary text-sm">
                      Browse events
                    </Link>
                    <button onClick={() => setSubmitted(false)} className="btn-secondary text-sm">
                      Edit my profile
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={submit}>
                  <h2 className="text-2xl font-bold tracking-tight">
                    Create your volunteer profile
                  </h2>
                  <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                    Tell us your skills and we'll match you with events where you'll make the most
                    impact.
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="v-name" className="mb-1.5 block text-sm font-medium">
                        Full name
                      </label>
                      <input
                        id="v-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Juan Dela Cruz"
                        required
                        className="input"
                      />
                    </div>
                    <div>
                      <label htmlFor="v-email" className="mb-1.5 block text-sm font-medium">
                        Email
                      </label>
                      <input
                        id="v-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="input"
                      />
                    </div>
                  </div>
                  <fieldset className="mt-6">
                    <legend className="mb-2 text-sm font-medium">
                      Skills & interests{" "}
                      <span className="font-normal text-neutral-400">(pick any)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => toggleSkill(s)}
                          aria-pressed={picked.includes(s)}
                          className={cx("chip", picked.includes(s) && "chip-active")}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
                    <Sparkles size={16} /> Join as a volunteer
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Leaderboard */}
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="card h-full p-8">
              <div className="flex items-center gap-2">
                <Medal size={20} className="text-brand-600 dark:text-brand-400" />
                <h2 className="text-xl font-bold tracking-tight">Volunteer leaderboard</h2>
              </div>
              <ol className="mt-6 space-y-3">
                {(leaderboard ?? []).map((v, i) => (
                  <li
                    key={v.name}
                    className="flex items-center gap-4 rounded-2xl border border-neutral-100 bg-white/50 p-3 dark:border-white/5 dark:bg-white/5"
                  >
                    <span
                      className={cx(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold",
                        i === 0
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                          : "bg-neutral-100 text-neutral-500 dark:bg-white/10 dark:text-neutral-400"
                      )}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{v.name}</p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        {v.hours} hrs · {v.events} events
                      </p>
                    </div>
                    <span
                      className={cx(
                        "rounded-full px-2.5 py-1 text-[11px] font-bold",
                        badgeStyles[v.badge] ??
                          "bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-300"
                      )}
                    >
                      {v.badge}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
