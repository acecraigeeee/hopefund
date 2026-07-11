import fallback from "../../../shared/data.json";
import type {
  Campaign,
  CharityEvent,
  DonationReceipt,
  LeaderboardEntry,
  PlatformStats,
  Story,
  Testimonial,
} from "../types";

// Every fetch falls back to the bundled dataset so the client
// remains fully browsable even when the API server is offline.
async function get<T>(url: string, fallbackValue: T): Promise<T> {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status}`);
    return (await res.json()) as T;
  } catch {
    return fallbackValue;
  }
}

export function fetchStats() {
  return get<PlatformStats>("/api/stats", fallback.stats as PlatformStats);
}

export async function fetchCampaigns(params: {
  category?: string;
  q?: string;
  sort?: string;
}): Promise<Campaign[]> {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v) as [string, string][]
  );
  const local = applyFilters(fallback.campaigns as unknown as Campaign[], params);
  return get<Campaign[]>(`/api/campaigns?${qs}`, local);
}

export function fetchCampaign(id: string) {
  const local = (fallback.campaigns as unknown as Campaign[]).find((c) => c.id === id);
  return get<Campaign | undefined>(`/api/campaigns/${id}`, local);
}

export function fetchEvents() {
  return get<CharityEvent[]>("/api/events", fallback.events as CharityEvent[]);
}

export function fetchLeaderboard() {
  return get<LeaderboardEntry[]>("/api/leaderboard", fallback.leaderboard);
}

export function fetchTestimonials() {
  return get<Testimonial[]>("/api/testimonials", fallback.testimonials);
}

export function fetchStories() {
  return get<Story[]>("/api/stories", fallback.stories);
}

export async function postDonation(body: {
  campaignId: string;
  amount: number;
  name?: string;
  email?: string;
  anonymous?: boolean;
  recurring?: boolean;
  method?: string;
}): Promise<DonationReceipt> {
  try {
    const res = await fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`${res.status}`);
    return await res.json();
  } catch {
    // Offline fallback: mint a local receipt
    const campaign = (fallback.campaigns as unknown as Campaign[]).find(
      (c) => c.id === body.campaignId
    );
    return {
      id: `HF-${Date.now().toString(36).toUpperCase()}`,
      campaignId: body.campaignId,
      campaignTitle: campaign?.title ?? "Campaign",
      amount: body.amount,
      name: body.anonymous ? "Anonymous" : body.name || "Guest",
      recurring: Boolean(body.recurring),
      method: body.method ?? "card",
      date: new Date().toISOString(),
    };
  }
}

function applyFilters(
  list: Campaign[],
  { category, q, sort }: { category?: string; q?: string; sort?: string }
) {
  let out = [...list];
  if (category && category !== "All") out = out.filter((c) => c.category === category);
  if (q) {
    const needle = q.toLowerCase();
    out = out.filter(
      (c) =>
        c.title.toLowerCase().includes(needle) ||
        c.tagline.toLowerCase().includes(needle) ||
        c.tags.some((t) => t.includes(needle))
    );
  }
  if (sort === "ending") out.sort((a, b) => a.deadline.localeCompare(b.deadline));
  else if (sort === "funded") out.sort((a, b) => b.raised / b.goal - a.raised / a.goal);
  else if (sort === "newest") out.reverse();
  else out.sort((a, b) => Number(b.featured) - Number(a.featured) || b.donors - a.donors);
  return out;
}
