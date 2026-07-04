import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import { motion } from "framer-motion";

export default function NotFound() {
  const { designConfig } = useContext(AppContext);
  const isLight = designConfig?.theme === "light";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[var(--color-theme-bg)] text-[var(--color-theme-text)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        className="flex flex-col items-center gap-6 text-center max-w-md"
      >
        {/* Large 404 number */}
        <h1 className="text-[120px] md:text-[160px] font-black leading-none tracking-tighter text-[var(--color-theme-primary)] opacity-20 select-none">
          404
        </h1>

        {/* Icon */}
        <div className="-mt-16 w-16 h-16 rounded-xl border flex items-center justify-center bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]">
          <svg
            className="w-8 h-8 text-[var(--color-theme-text-muted)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            />
          </svg>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h2 className="text-2xl font-black tracking-tight text-[var(--color-theme-text)]">
            Page Not Found
          </h2>
          <p className="text-xs text-[var(--color-theme-text-muted)] leading-relaxed max-w-sm mx-auto">
            The page you're looking for doesn't exist or has been moved.
            Check the URL or head back to the homepage.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-6 py-3 bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:scale-[1.03] active:scale-[0.98] transition-all"
          >
            Go Home
          </Link>
          <Link
            to="/docs"
            className="px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider border bg-transparent hover:bg-[var(--color-theme-surface)] text-[var(--color-theme-text)] border-[var(--color-theme-border)] hover:border-[var(--color-theme-primary)]/40 hover:scale-[1.03] transition-all"
          >
            View Docs
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
