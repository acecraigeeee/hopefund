export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function peso(amount: number, compact = false) {
  if (compact && amount >= 1_000_000)
    return `₱${(amount / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (compact && amount >= 1_000)
    return `₱${(amount / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return `₱${amount.toLocaleString("en-PH")}`;
}

export function pct(raised: number, goal: number) {
  return Math.min(100, Math.round((raised / goal) * 100));
}

export function daysLeft(deadline: string) {
  const diff = new Date(deadline).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86_400_000));
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
