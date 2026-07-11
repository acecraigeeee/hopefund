import express from "express";
import cors from "cors";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(
  readFileSync(path.join(__dirname, "../../shared/data.json"), "utf-8")
);

const app = express();
app.use(cors());
app.use(express.json());

// In-memory state (swap for PostgreSQL/MySQL in production)
const campaigns: any[] = structuredClone(data.campaigns);
const donations: any[] = [];

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "hopefund-api" }));

app.get("/api/stats", (_req, res) => {
  const donated = donations.reduce((s, d) => s + d.amount, 0);
  res.json({ ...data.stats, totalRaised: data.stats.totalRaised + donated });
});

app.get("/api/campaigns", (req, res) => {
  let list = [...campaigns];
  const { category, q, sort } = req.query as Record<string, string>;
  if (category && category !== "All") list = list.filter((c) => c.category === category);
  if (q) {
    const needle = q.toLowerCase();
    list = list.filter(
      (c) =>
        c.title.toLowerCase().includes(needle) ||
        c.tagline.toLowerCase().includes(needle) ||
        c.tags.some((t: string) => t.includes(needle))
    );
  }
  if (sort === "ending") list.sort((a, b) => a.deadline.localeCompare(b.deadline));
  else if (sort === "funded") list.sort((a, b) => b.raised / b.goal - a.raised / a.goal);
  else if (sort === "newest") list.reverse();
  else list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.donors - a.donors);
  res.json(list);
});

app.get("/api/campaigns/:id", (req, res) => {
  const campaign = campaigns.find((c) => c.id === req.params.id);
  if (!campaign) return res.status(404).json({ error: "Campaign not found" });
  res.json(campaign);
});

app.post("/api/donations", (req, res) => {
  const { campaignId, amount, name, email, anonymous, recurring, method } = req.body ?? {};
  const campaign = campaigns.find((c) => c.id === campaignId);
  if (!campaign) return res.status(404).json({ error: "Campaign not found" });
  if (!amount || amount < 1) return res.status(400).json({ error: "Invalid amount" });

  const receipt = {
    id: `HF-${Date.now().toString(36).toUpperCase()}`,
    campaignId,
    campaignTitle: campaign.title,
    amount,
    name: anonymous ? "Anonymous" : name || "Guest",
    email: email ?? null,
    recurring: Boolean(recurring),
    method: method ?? "card",
    date: new Date().toISOString(),
  };
  donations.push(receipt);
  campaign.raised += amount;
  campaign.donors += 1;
  campaign.recentDonations.unshift({
    name: receipt.name,
    amount,
    time: "just now",
    anonymous: Boolean(anonymous),
  });
  campaign.recentDonations = campaign.recentDonations.slice(0, 8);
  res.status(201).json(receipt);
});

app.get("/api/events", (_req, res) => res.json(data.events));
app.get("/api/leaderboard", (_req, res) => res.json(data.leaderboard));
app.get("/api/testimonials", (_req, res) => res.json(data.testimonials));
app.get("/api/stories", (_req, res) => res.json(data.stories));

const PORT = Number(process.env.PORT) || 5174;
app.listen(PORT, () => console.log(`HopeFund API running on http://localhost:${PORT}`));
