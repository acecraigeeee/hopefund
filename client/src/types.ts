export interface Milestone {
  label: string;
  amount: number;
  done: boolean;
}

export interface CampaignUpdate {
  date: string;
  title: string;
  body: string;
}

export interface RecentDonation {
  name: string;
  amount: number;
  time: string;
  anonymous?: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  tagline: string;
  category: string;
  tags: string[];
  location: string;
  goal: number;
  raised: number;
  donors: number;
  deadline: string;
  featured: boolean;
  urgent: boolean;
  verified: boolean;
  organizer: { name: string; type: string };
  cover: { from: string; to: string; image: string; alt: string };
  story: string[];
  milestones: Milestone[];
  updates: CampaignUpdate[];
  recentDonations: RecentDonation[];
}

export interface PlatformStats {
  totalRaised: number;
  totalDonors: number;
  campaignsFunded: number;
  volunteers: number;
  countries: number;
  successRate: number;
}

export interface CharityEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  spots: number;
  registered: number;
  icon: string;
  description: string;
}

export interface LeaderboardEntry {
  name: string;
  hours: number;
  events: number;
  badge: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface Story {
  title: string;
  excerpt: string;
  impact: string;
  icon: string;
}

export interface DonationReceipt {
  id: string;
  campaignId: string;
  campaignTitle: string;
  amount: number;
  name: string;
  recurring: boolean;
  method: string;
  date: string;
}

export type Role = "donor" | "organizer" | "volunteer" | "admin";

export interface User {
  name: string;
  email: string;
  role: Role;
}
