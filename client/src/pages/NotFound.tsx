import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, HeartCrack } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 pb-16 pt-32">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="card max-w-md p-10 text-center"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-600 dark:bg-brand-900/60 dark:text-brand-300">
          <HeartCrack size={30} />
        </span>
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">
          404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Page not found</h1>
        <p className="mt-3 text-neutral-500 dark:text-neutral-400">
          This page may have been moved — but there are plenty of causes that could use you right
          now.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary text-sm">
            Back to home
          </Link>
          <Link to="/campaigns" className="btn-secondary text-sm">
            <Compass size={16} /> Explore campaigns
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
