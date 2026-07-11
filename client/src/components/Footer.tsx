import { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Check } from "lucide-react";
import Logo from "./Logo";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Browse Campaigns", to: "/campaigns" },
      { label: "Volunteer", to: "/volunteer" },
      { label: "Events", to: "/events" },
      { label: "Success Stories", to: "/about" },
    ],
  },
  {
    title: "Organization",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Impact Reports", to: "/about" },
      { label: "Transparency", to: "/about" },
      { label: "Contact", to: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", to: "/about" },
      { label: "FAQ", to: "/#faq" },
      { label: "Privacy Policy", to: "/about" },
      { label: "Terms & Conditions", to: "/about" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative mt-24 bg-white/40 px-6 pb-10 pt-16 dark:bg-black/20">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"
      />
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5 font-bold">
            <Logo size={34} className="rounded-[11px]" />
            <span className="text-lg">HopeFund</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            A transparent charity platform connecting donors, nonprofits, volunteers, and
            beneficiaries — so every peso creates visible impact.
          </p>
          <form
            className="mt-6 flex max-w-sm gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setSubscribed(true);
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email for impact updates"
              aria-label="Email for newsletter"
              className="input !py-2.5 text-sm"
            />
            <button type="submit" className="btn-primary !px-4 !py-2.5 text-sm">
              {subscribed ? <Check size={16} /> : "Join"}
            </button>
          </form>
          {subscribed && (
            <p className="mt-2 text-xs font-medium text-brand-700 dark:text-brand-300">
              You're in! Watch your inbox for stories of impact.
            </p>
          )}
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-neutral-600 transition hover:text-brand-700 dark:text-neutral-300 dark:hover:text-brand-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-neutral-200/60 pt-6 text-sm text-neutral-400 md:flex-row dark:border-white/10">
        <p>© 2026 HopeFund. Registered nonprofit platform · DSWD Reg. No. XX-2024-001</p>
        <div className="flex gap-4">
          {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="Social media"
              className="text-neutral-400 transition hover:text-brand-600"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
