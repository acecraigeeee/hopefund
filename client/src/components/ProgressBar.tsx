import { motion } from "framer-motion";

export default function ProgressBar({
  value,
  className = "",
}: {
  value: number; // 0–100
  className?: string;
}) {
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`h-2.5 overflow-hidden rounded-full bg-neutral-200/70 dark:bg-white/10 ${className}`}
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-brand-600 via-brand-400 to-teal-400 shadow-[0_0_10px_rgba(43,161,104,0.5)]"
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
}
