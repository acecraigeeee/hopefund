import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ChevronDown,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Home,
  Lightbulb,
  Search,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { fetchCampaigns, fetchStats, fetchStories, fetchTestimonials } from "../lib/api";
import { peso } from "../lib/utils";
import CampaignCard from "../components/CampaignCard";
import Reveal from "../components/Reveal";
import StatCounter from "../components/StatCounter";
import data from "../../../shared/data.json";

const storyIcons: Record<string, LucideIcon> = {
  home: Home,
  "graduation-cap": GraduationCap,
  lightbulb: Lightbulb,
};

const faqs = [
  {
    q: "How do I know my donation reaches the beneficiaries?",
    a: "Every campaign publishes a transparency ledger showing fund allocation, receipts, and milestone photos. Verified organizations undergo document review, and funds are released in tranches tied to progress updates.",
  },
  {
    q: "What payment methods are supported?",
    a: "GCash, Maya, credit/debit cards via Stripe, and PayPal. You can give once or set up a monthly recurring donation, and cancel anytime from your dashboard.",
  },
  {
    q: "Can I donate anonymously?",
    a: "Yes — tick 'Give anonymously' at checkout. Your name is hidden from the public donor wall, but you still receive an official receipt for tax purposes.",
  },
  {
    q: "How are campaigns verified?",
    a: "Organizers submit registration documents (SEC/DSWD), beneficiary details, and a budget plan. Our review team and AI fraud-detection screen every campaign before it goes live, and verified charities earn a blue badge.",
  },
  {
    q: "How do I start volunteering?",
    a: "Create a free account, add your skills and interests, and register for events. You'll earn tracked volunteer hours, digital certificates, and achievements along the way.",
  },
];

export default function Landing() {
  const { data: stats } = useQuery({ queryKey: ["stats"], queryFn: fetchStats });
  const { data: campaigns } = useQuery({
    queryKey: ["campaigns", "featured"],
    queryFn: () => fetchCampaigns({}),
  });
  const { data: stories } = useQuery({ queryKey: ["stories"], queryFn: fetchStories });
  const { data: testimonials } = useQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featured = (campaigns ?? []).filter((c) => c.featured).slice(0, 3);

  return (
    <div className="overflow-x-clip">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative px-6 pb-20 pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60rem 32rem at 70% -10%, rgba(56,189,248,0.18), transparent), radial-gradient(50rem 30rem at 10% 20%, rgba(43,161,104,0.16), transparent)",
          }}
        />
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-brand-800 dark:text-brand-200"
            >
              <Sparkles size={15} className="text-brand-600 dark:text-brand-300" />
              {stats ? `${peso(stats.totalRaised, true)} raised for communities` : "Trusted giving"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl"
            >
              Give hope.
              <br />
              <span className="bg-gradient-to-r from-brand-600 via-teal-500 to-sky-500 bg-clip-text text-transparent">
                See the impact.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-600 dark:text-neutral-300"
            >
              HopeFund connects you with verified campaigns, tracks every peso in a public
              transparency ledger, and shows you exactly whose life you changed — with photos,
              milestones, and stories.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/campaigns" className="btn-primary">
                <HandHeart size={18} /> Donate now
              </Link>
              <Link to="/volunteer" className="btn-secondary">
                Become a volunteer <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400"
            >
              <ShieldCheck size={16} className="text-brand-600" />
              Bank-grade security · DSWD-registered · 100% transparency ledger
            </motion.div>
          </div>

          {/* Hero visual: floating glass stack */}
          <div className="relative hidden h-[460px] lg:block" aria-hidden>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="absolute inset-x-8 top-4 h-72 overflow-hidden rounded-[2rem]"
              style={{ background: "linear-gradient(135deg, #2ba168, #0ea5e9)" }}
            >
              <img
                src={featured[0]?.cover.image ?? data.campaigns[0].cover.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-transparent" />
              <div className="relative flex h-full flex-col justify-start p-8 text-white">
                <p className="text-sm/relaxed opacity-80">Featured campaign</p>
                <p className="mt-1 max-w-sm text-2xl font-bold">
                  Rebuild Homes After Typhoon Odette
                </p>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="glass-strong absolute -left-2 top-52 w-64 rounded-3xl p-5 shadow-xl"
            >
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Raised so far
              </p>
              <p className="mt-1 text-2xl font-extrabold text-brand-700 dark:text-brand-300">
                ₱1,875,000
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-brand-500"
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 1.4, delay: 0.8 }}
                />
              </div>
              <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                75% of ₱2.5M goal · 3,421 donors
              </p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.6 }}
              className="glass-strong absolute right-0 top-72 w-56 rounded-3xl p-5 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                  <HandHeart size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold">Maria donated ₱500</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">2 minutes ago</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Live stats strip */}
        <Reveal className="mx-auto mt-20 max-w-5xl">
          <div className="card grid grid-cols-2 gap-6 !rounded-[2rem] p-8 md:grid-cols-4">
            {[
              { label: "Total raised", value: stats?.totalRaised ?? 0, fmt: (n: number) => peso(n, true) },
              { label: "Generous donors", value: stats?.totalDonors ?? 0 },
              { label: "Campaigns funded", value: stats?.campaignsFunded ?? 0 },
              { label: "Active volunteers", value: stats?.volunteers ?? 0 },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <StatCounter
                  to={s.value}
                  format={s.fmt}
                  className="text-3xl font-extrabold tracking-tight text-brand-700 dark:text-brand-300"
                />
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Featured campaigns ───────────────────────────── */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-400">
                Make a difference
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                Featured campaigns
              </h2>
              <p className="mt-2 text-neutral-500 dark:text-neutral-400">
                Hand-verified causes that need you right now.
              </p>
            </div>
            <Link
              to="/campaigns"
              className="hidden items-center gap-1 font-semibold text-brand-700 hover:underline md:flex dark:text-brand-300"
            >
              View all <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.08}>
                <CampaignCard campaign={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────── */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-400">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
              Giving, made trustworthy
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Search className="text-sky-500" size={26} />,
                title: "1 · Discover",
                body: "Browse verified campaigns by category, urgency, or location. Every organizer passes document review and AI fraud screening.",
              },
              {
                icon: <HandHeart className="text-brand-600" size={26} />,
                title: "2 · Give securely",
                body: "Donate once or monthly via GCash, Maya, card, or PayPal. Guest and anonymous giving supported — receipts are instant.",
              },
              {
                icon: <HeartHandshake className="text-amber-500" size={26} />,
                title: "3 · See your impact",
                body: "Follow milestone updates, photos, and the public transparency ledger. Watch your generosity become homes, meals, and futures.",
              },
            ].map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="card h-full p-7">
                  <span className="glass inline-grid h-14 w-14 place-items-center rounded-2xl">
                    {step.icon}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-500 dark:text-neutral-400">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Success stories ──────────────────────────────── */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-400">
              Proof of impact
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Success stories</h2>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              Real outcomes from campaigns like the ones you can join today.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {(stories ?? data.stories).map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <article className="card flex h-full flex-col p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                    {(() => {
                      const Icon = storyIcons[s.icon] ?? Lightbulb;
                      return <Icon size={24} />;
                    })()}
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                    {s.excerpt}
                  </p>
                  <p className="mt-4 inline-flex w-fit rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
                    {s.impact}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">
              Loved by donors, organizers & volunteers
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {(testimonials ?? data.testimonials).map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="card h-full p-7">
                  <blockquote className="leading-relaxed text-neutral-700 dark:text-neutral-200">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-sky-500 font-bold text-white">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          {/* Partners */}
          <Reveal className="mt-14">
            <p className="text-center text-sm font-medium uppercase tracking-widest text-neutral-400">
              Trusted by partners
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
              {data.partners.map((p) => (
                <span
                  key={p}
                  className="text-lg font-bold tracking-tight text-neutral-300 dark:text-neutral-600"
                >
                  {p}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section id="faq" className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className="card overflow-hidden !rounded-2xl">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
                  >
                    {f.q}
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-neutral-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === i ? "auto" : 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {f.a}
                    </p>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────── */}
      <section className="px-6 py-16">
        <Reveal className="mx-auto max-w-5xl">
          <div
            className="relative overflow-hidden rounded-[2.5rem] p-12 text-center text-white md:p-16"
            style={{ background: "linear-gradient(120deg, #196845, #2ba168 55%, #0ea5e9)" }}
          >
            <div
              aria-hidden
              className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl"
            />
            <h2 className="relative text-3xl font-extrabold tracking-tight md:text-5xl">
              Your ₱15 can feed a child today.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
              Join 126,000+ donors turning small acts of kindness into life-changing impact.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/campaigns"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-brand-800 shadow-xl transition hover:scale-[1.03] active:scale-[0.98]"
              >
                <HandHeart size={18} /> Start giving
              </Link>
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Create free account
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
