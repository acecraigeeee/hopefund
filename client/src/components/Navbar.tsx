import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X, LogOut, LayoutDashboard } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import { cx } from "../lib/utils";

const links = [
  { to: "/campaigns", label: "Campaigns" },
  { to: "/volunteer", label: "Volunteer" },
  { to: "/events", label: "Events" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="glass-strong mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pl-5 pr-2 shadow-lg shadow-black/5">
        <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          <Logo size={34} className="rounded-[11px] shadow-md shadow-brand-600/30" />
          <span className="text-lg">HopeFund</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cx(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-200"
                    : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-10 w-10 place-items-center rounded-full text-neutral-600 transition hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <div className="hidden items-center gap-1 md:flex">
              <Link
                to={user.role === "admin" ? "/admin" : "/dashboard"}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-sky-500 text-xs font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <LayoutDashboard size={15} />
              </Link>
              <button
                onClick={() => {
                  signOut();
                  navigate("/");
                }}
                aria-label="Sign out"
                className="grid h-10 w-10 place-items-center rounded-full text-neutral-500 transition hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/10"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-black/5 md:block dark:text-neutral-200 dark:hover:bg-white/10"
            >
              Sign in
            </Link>
          )}

          <Link to="/campaigns" className="btn-primary hidden !px-5 !py-2.5 text-sm md:inline-flex">
            Donate
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-full text-neutral-700 md:hidden dark:text-neutral-200"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="glass-strong mx-auto mt-2 max-w-5xl rounded-3xl p-4 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 font-medium text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
                >
                  {l.label}
                </NavLink>
              ))}
              <hr className="my-2 border-neutral-200 dark:border-white/10" />
              {user ? (
                <>
                  <Link
                    to={user.role === "admin" ? "/admin" : "/dashboard"}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 font-medium text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setOpen(false);
                    }}
                    className="rounded-2xl px-4 py-3 text-left font-medium text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 font-medium text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
                >
                  Sign in
                </Link>
              )}
              <Link to="/campaigns" onClick={() => setOpen(false)} className="btn-primary mt-2">
                Donate now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
