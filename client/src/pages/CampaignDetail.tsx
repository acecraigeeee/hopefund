import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  CalendarDays,
  Check,
  Clock,
  Facebook,
  HandHeart,
  Heart,
  Link2,
  MapPin,
  Twitter,
  Users,
} from "lucide-react";
import { fetchCampaign } from "../lib/api";
import { daysLeft, formatDate, pct, peso } from "../lib/utils";
import ProgressBar from "../components/ProgressBar";
import Reveal from "../components/Reveal";

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: campaign, isLoading } = useQuery({
    queryKey: ["campaign", id],
    queryFn: () => fetchCampaign(id!),
    enabled: Boolean(id),
  });

  if (isLoading)
    return (
      <div className="px-6 pt-32">
        <div className="card mx-auto h-96 max-w-6xl animate-pulse" />
      </div>
    );

  if (!campaign)
    return (
      <div className="px-6 pt-40 text-center">
        <h1 className="text-2xl font-bold">Campaign not found</h1>
        <Link to="/campaigns" className="btn-primary mt-6 inline-flex">
          Browse campaigns
        </Link>
      </div>
    );

  const percent = pct(campaign.raised, campaign.goal);
  const days = daysLeft(campaign.deadline);

  return (
    <div className="px-6 pb-16 pt-28">
      <div className="mx-auto max-w-6xl">
        {/* Cover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative h-64 overflow-hidden rounded-[2rem] md:h-80"
          style={{
            background: `linear-gradient(135deg, ${campaign.cover.from}, ${campaign.cover.to})`,
          }}
        >
          <img
            src={campaign.cover.image}
            alt={campaign.cover.alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute left-5 top-5 flex gap-2">
            <span className="rounded-full bg-white/85 px-3.5 py-1.5 text-sm font-semibold text-neutral-800 backdrop-blur">
              {campaign.category}
            </span>
            {campaign.urgent && (
              <span className="rounded-full bg-red-500/95 px-3.5 py-1.5 text-sm font-semibold text-white">
                Urgent
              </span>
            )}
          </div>
        </motion.div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* Left: story */}
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center gap-1">
                  <MapPin size={14} /> {campaign.location}
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays size={14} /> Ends {formatDate(campaign.deadline)}
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                {campaign.title}
              </h1>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-sky-500 font-bold text-white">
                  {campaign.organizer.name.charAt(0)}
                </span>
                <div>
                  <p className="flex items-center gap-1.5 font-semibold">
                    {campaign.organizer.name}
                    {campaign.verified && (
                      <BadgeCheck size={16} className="text-sky-500" aria-label="Verified charity" />
                    )}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {campaign.organizer.type} · Campaign organizer
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-8 space-y-5">
              {campaign.story.map((p, i) => (
                <p key={i} className="leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal className="mt-6 flex flex-wrap gap-2">
              {campaign.tags.map((t) => (
                <span key={t} className="chip !cursor-default text-xs">
                  #{t}
                </span>
              ))}
            </Reveal>

            {/* Milestones */}
            <Reveal className="mt-10">
              <h2 className="text-xl font-bold">Milestone tracker</h2>
              <ol className="mt-4 space-y-3">
                {campaign.milestones.map((m) => (
                  <li key={m.label} className="card flex items-center gap-4 !rounded-2xl p-4">
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                        m.done
                          ? "bg-brand-600 text-white"
                          : "bg-neutral-200 text-neutral-400 dark:bg-white/10"
                      }`}
                    >
                      <Check size={16} />
                    </span>
                    <div className="flex-1">
                      <p className={`font-semibold ${m.done ? "" : "text-neutral-500 dark:text-neutral-400"}`}>
                        {m.label}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        {peso(m.amount, true)} target
                      </p>
                    </div>
                    {m.done && (
                      <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
                        Reached
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Updates */}
            {campaign.updates.length > 0 && (
              <Reveal className="mt-10">
                <h2 className="text-xl font-bold">Campaign updates</h2>
                <div className="mt-4 space-y-4 border-l-2 border-brand-200 pl-6 dark:border-brand-900">
                  {campaign.updates.map((u) => (
                    <article key={u.date} className="relative">
                      <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-brand-500" />
                      <p className="text-xs font-medium text-neutral-400">{formatDate(u.date)}</p>
                      <h3 className="mt-1 font-bold">{u.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                        {u.body}
                      </p>
                    </article>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          {/* Right: sticky donate panel */}
          <aside>
            <div className="sticky top-28 space-y-5">
              <Reveal>
                <div className="card p-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold text-brand-700 dark:text-brand-300">
                      {peso(campaign.raised)}
                    </span>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      of {peso(campaign.goal)}
                    </span>
                  </div>
                  <ProgressBar value={percent} className="mt-4" />
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    {[
                      { v: `${percent}%`, l: "funded" },
                      { v: campaign.donors.toLocaleString(), l: "donors" },
                      { v: String(days), l: "days left" },
                    ].map((s) => (
                      <div key={s.l} className="rounded-2xl bg-black/[0.03] p-3 dark:bg-white/5">
                        <p className="text-lg font-bold">{s.v}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">{s.l}</p>
                      </div>
                    ))}
                  </div>
                  <Link to={`/donate/${campaign.id}`} className="btn-primary mt-5 w-full">
                    <HandHeart size={18} /> Donate now
                  </Link>
                  <div className="mt-4 flex items-center justify-center gap-4 text-neutral-400">
                    <span className="text-xs font-medium">Share:</span>
                    <button aria-label="Share on Facebook" className="transition hover:text-brand-600">
                      <Facebook size={16} />
                    </button>
                    <button aria-label="Share on Twitter" className="transition hover:text-brand-600">
                      <Twitter size={16} />
                    </button>
                    <button
                      aria-label="Copy link"
                      onClick={() => navigator.clipboard?.writeText(location.href)}
                      className="transition hover:text-brand-600"
                    >
                      <Link2 size={16} />
                    </button>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="card p-6">
                  <h2 className="flex items-center gap-2 font-bold">
                    <Users size={16} className="text-brand-600" /> Recent donations
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {campaign.recentDonations.map((d, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-100 text-sm dark:bg-brand-900/50">
                          {d.anonymous ? (
                            <Heart size={14} className="text-brand-600 dark:text-brand-300" />
                          ) : (
                            d.name.charAt(0)
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold">{d.name}</p>
                          <p className="flex items-center gap-1 text-xs text-neutral-400">
                            <Clock size={11} /> {d.time}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-brand-700 dark:text-brand-300">
                          {peso(d.amount, true)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
