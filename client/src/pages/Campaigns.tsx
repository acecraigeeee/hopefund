import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal } from "lucide-react";
import { fetchCampaigns } from "../lib/api";
import CampaignCard from "../components/CampaignCard";
import Reveal from "../components/Reveal";
import { cx } from "../lib/utils";

const categories = [
  "All",
  "Medical",
  "Education",
  "Disaster Relief",
  "Environment",
  "Animals",
  "Community",
  "Children",
  "Food Security",
];

const sorts = [
  { value: "trending", label: "Trending" },
  { value: "ending", label: "Ending soon" },
  { value: "funded", label: "Most funded" },
  { value: "newest", label: "Recently added" },
];

export default function Campaigns() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("trending");

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ["campaigns", { q, category, sort }],
    queryFn: () => fetchCampaigns({ q, category, sort }),
  });

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            Discover campaigns
          </h1>
          <p className="mt-3 max-w-xl text-neutral-500 dark:text-neutral-400">
            Every campaign is screened and tracked in a public transparency ledger. Find a
            cause that speaks to you.
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <div className="card flex flex-col gap-4 !rounded-[1.75rem] p-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
              />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search campaigns, causes, or locations…"
                aria-label="Search campaigns"
                className="input !pl-11"
              />
            </div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} className="hidden text-neutral-400 md:block" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort campaigns"
                className="input !w-auto cursor-pointer"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cx("chip", category === c && "chip-active")}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        {isLoading ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card h-96 animate-pulse" />
            ))}
          </div>
        ) : campaigns && campaigns.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c, i) => (
              <Reveal key={c.id} delay={Math.min(i, 5) * 0.05}>
                <CampaignCard campaign={c} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="card mt-10 p-16 text-center">
            <Search size={36} className="mx-auto text-neutral-400" />
            <h2 className="mt-4 text-xl font-bold">No campaigns found</h2>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              Try a different search term or category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
