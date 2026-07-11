import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  GraduationCap,
  Hammer,
  MapPin,
  Medal,
  PawPrint,
  QrCode,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";

const eventIcons: Record<string, LucideIcon> = {
  waves: Waves,
  medal: Medal,
  hammer: Hammer,
  "graduation-cap": GraduationCap,
  "paw-print": PawPrint,
};
import { fetchEvents } from "../lib/api";
import Reveal from "../components/Reveal";
import ProgressBar from "../components/ProgressBar";
import { cx, formatDate } from "../lib/utils";

export default function Events() {
  const { data: events = [], isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
  });

  const [category, setCategory] = useState("All");
  const [joined, setJoined] = useState<Record<string, boolean>>({});

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(events.map((e) => e.category)))],
    [events]
  );
  const visible =
    category === "All" ? events : events.filter((e) => e.category === category);

  return (
    <div className="px-6 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-1.5 text-sm font-semibold text-sky-800 dark:bg-sky-900/50 dark:text-sky-200">
            <CalendarDays size={15} /> Charity events
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
            Show up. Pitch in.
          </h1>
          <p className="mt-3 max-w-xl text-neutral-500 dark:text-neutral-400">
            Reserve a spot, check in with a QR code on the day, and your volunteer hours and
            certificate are logged automatically.
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <div className="flex flex-wrap gap-2">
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
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card h-64 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visible.map((e, i) => {
              const isJoined = Boolean(joined[e.id]);
              const registered = e.registered + (isJoined ? 1 : 0);
              const full = registered >= e.spots;
              const Icon = eventIcons[e.icon] ?? CalendarDays;
              return (
                <Reveal key={e.id} delay={Math.min(i, 3) * 0.06}>
                  <article className="card flex h-full flex-col p-6">
                    <div className="flex items-start gap-4">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-100 to-sky-100 text-brand-700 dark:from-brand-900/60 dark:to-sky-900/40 dark:text-brand-300">
                        <Icon size={26} />
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                          {e.category}
                        </span>
                        <h2 className="mt-0.5 text-lg font-bold leading-snug">{e.title}</h2>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
                      {e.description}
                    </p>

                    <div className="mt-4 grid gap-2 text-sm text-neutral-600 dark:text-neutral-300">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={15} className="text-neutral-400" />
                        {formatDate(e.date)}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock size={15} className="text-neutral-400" /> {e.time}
                      </span>
                      <span className="flex items-center gap-2">
                        <MapPin size={15} className="text-neutral-400" /> {e.location}
                      </span>
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Users size={15} className="text-neutral-400" />
                          {registered}/{e.spots} volunteers
                        </span>
                        <span className="text-neutral-500 dark:text-neutral-400">
                          {Math.max(0, e.spots - registered)} spots left
                        </span>
                      </div>
                      <ProgressBar
                        value={Math.min(100, Math.round((registered / e.spots) * 100))}
                        className="mt-2"
                      />
                      <button
                        onClick={() => setJoined((j) => ({ ...j, [e.id]: !j[e.id] }))}
                        disabled={full && !isJoined}
                        className={cx(
                          "mt-4 w-full",
                          isJoined ? "btn-secondary" : "btn-primary",
                          full && !isJoined && "cursor-not-allowed opacity-50"
                        )}
                      >
                        {isJoined ? (
                          <>
                            <CheckCircle2 size={16} className="text-brand-600 dark:text-brand-400" />
                            Registered — tap to cancel
                          </>
                        ) : full ? (
                          "Event full"
                        ) : (
                          <>
                            <QrCode size={16} /> Reserve my spot
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <Reveal className="mt-12">
          <div className="card flex flex-col items-center gap-4 p-8 text-center md:flex-row md:text-left">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-300">
              <QrCode size={26} />
            </span>
            <div className="flex-1">
              <h2 className="text-lg font-bold">Paperless check-in</h2>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                Registered volunteers get a personal QR code by email. Scan it at the venue to log
                attendance, hours, and unlock your digital certificate — no sign-up sheets.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
