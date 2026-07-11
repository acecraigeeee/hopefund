import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BadgeCheck, Clock, MapPin, Users } from "lucide-react";
import type { Campaign } from "../types";
import { daysLeft, pct, peso } from "../lib/utils";
import ProgressBar from "./ProgressBar";

export default function CampaignCard({ campaign }: { campaign: Campaign }) {
  const percent = pct(campaign.raised, campaign.goal);
  const days = daysLeft(campaign.deadline);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="card group flex h-full flex-col overflow-hidden hover:border-brand-300/70 hover:shadow-[0_20px_45px_rgb(0,0,0,0.12)] dark:hover:border-brand-500/30"
    >
      <Link to={`/campaigns/${campaign.id}`} className="flex h-full flex-col">
        <div
          className="relative h-44 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${campaign.cover.from}, ${campaign.cover.to})`,
          }}
        >
          <img
            src={campaign.cover.image}
            alt={campaign.cover.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute bottom-3 right-3 rounded-full bg-black/40 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
            {percent}% funded
          </span>
          <div className="absolute left-3 top-3 flex gap-2">
            <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-neutral-800 backdrop-blur">
              {campaign.category}
            </span>
            {campaign.urgent && (
              <span className="rounded-full bg-red-500/95 px-3 py-1 text-xs font-semibold text-white">
                Urgent
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            <MapPin size={13} />
            {campaign.location}
            {campaign.verified && (
              <span className="ml-auto flex items-center gap-1 font-medium text-sky-600 dark:text-sky-400">
                <BadgeCheck size={14} /> Verified
              </span>
            )}
          </div>
          <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug tracking-tight">
            {campaign.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-neutral-500 dark:text-neutral-400">
            {campaign.tagline}
          </p>

          <div className="mt-auto pt-5">
            <ProgressBar value={percent} />
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-bold text-brand-700 dark:text-brand-300">
                {peso(campaign.raised, true)}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {percent}% of {peso(campaign.goal, true)}
              </span>
            </div>
            <div className="mt-2 flex justify-between text-xs text-neutral-500 dark:text-neutral-400">
              <span className="flex items-center gap-1">
                <Users size={13} /> {campaign.donors.toLocaleString()} donors
              </span>
              <span className="flex items-center gap-1">
                <Clock size={13} /> {days} days left
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
