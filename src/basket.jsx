import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Basket() {
  const { cart, removeFromCart, setCart, designConfig, user, addOrder } = useContext(AppContext);
  const isLight = designConfig?.theme === "light";
  const navigate = useNavigate();

  const [purchased, setPurchased] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);

  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      removeFromCart(id);
      setRemovingId(null);
    }, 300);
  };

  const handlePurchase = async () => {
    setPurchasing(true);
    await new Promise((r) => setTimeout(r, 1800));
    addOrder([...cart]); // save order before clearing
    setPurchasing(false);
    setPurchased(true);
    setTimeout(() => {
      setCart([]);
      setPurchased(false);
    }, 3000);
  };

  const textTheme = "text-[var(--color-theme-text)] font-bold";
  const bgCardTheme = "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] text-[var(--color-theme-text)]";

  // ─── Empty State ───────────────────────────────────────────
  if (cart.length === 0 && !purchased) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center relative px-4 bg-[var(--color-theme-bg)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-6 text-center px-6 z-10"
        >
          <div className="w-20 h-20 rounded border flex items-center justify-center bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]">
            <svg
              className="w-10 h-10 text-[var(--color-theme-text-muted)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>

          <div>
            <h1 className={`text-2xl font-black uppercase tracking-tight mb-2 ${textTheme}`}>
              Your Basket is Empty
            </h1>
            <p className="text-xs text-[var(--color-theme-text-muted)] max-w-sm mx-auto leading-relaxed">
              You haven't added any templates to your cart yet. Head back to the customizer or catalog to discover our premium designs!
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-3 rounded bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Explore Templates
          </button>
        </motion.div>
      </div>
    );
  }

  // ─── Purchase Success ──────────────────────────────────────
  if (purchased) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center relative px-4 bg-[var(--color-theme-bg)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-5 text-center px-6 z-10"
        >
          <div className="w-16 h-16 rounded bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 flex items-center justify-center">
            <span className="text-xl">🎉</span>
          </div>
          <h2 className={`text-xl font-black ${textTheme}`}>
            Purchase Successful!
          </h2>
          <p className="text-xs text-[var(--color-theme-text-muted)] max-w-xs leading-relaxed">
            Thank you for your order! Your templates are now permanently available in your dashboard account profile.
          </p>
        </motion.div>
      </div>
    );
  }

  // ─── Basket with items ─────────────────────────────────────
  return (
    <div className="min-h-screen py-12 px-4 md:px-8 transition-colors duration-505 bg-[var(--color-theme-bg)] text-[var(--color-theme-text)]">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header */}
        <div className="text-left space-y-2 border-b border-[var(--color-theme-border)] pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded border flex items-center justify-center shrink-0 bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)]">
              🛒
            </div>
            <div>
              <h1 className={`text-2xl font-black tracking-tight ${textTheme}`}>
                Your Basket
              </h1>
              <p className="text-xs text-[var(--color-theme-text-muted)] mt-0.5">
                {cart.length} item{cart.length !== 1 ? "s" : ""} currently in your cart
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Item List (left 2/3) */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: removingId === item.id ? 0 : 1, x: removingId === item.id ? 40 : 0, y: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  className={`flex items-center gap-4 p-4 rounded border ${bgCardTheme}`}
                >
                  {/* Template thumbnail */}
                  <div className="w-20 h-14 rounded overflow-hidden shrink-0 bg-[var(--color-theme-bg)] border border-[var(--color-theme-border)]/50">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[var(--color-theme-text-muted)] text-xs">
                        No image
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 text-left">
                    <h3 className="text-xs font-bold truncate text-[var(--color-theme-text)]">
                      {item.name}
                    </h3>
                    <p className="text-[10px] mt-0.5 truncate text-[var(--color-theme-text-muted)]">
                      {item.category} · {item.tier === "premium" ? "Pro" : "Free"}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      {item.tags?.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[8.5px] font-bold px-1.5 py-0.2 rounded border bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price + Remove */}
                  <div className="flex flex-col items-end gap-2 shrink-0 text-right">
                    <span className="text-sm font-black text-[var(--color-theme-text)]">
                      ${item.price}
                    </span>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-[9px] font-bold text-red-500 hover:text-red-650 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Clear all */}
            <div className="pt-2 text-left">
              <button
                onClick={() => setCart([])}
                className="text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-[var(--color-theme-text-muted)] hover:text-red-500"
              >
                🗑 Clear entire basket
              </button>
            </div>
          </div>

          {/* Order Summary (right 1/3) */}
          <div className={`p-6 rounded border sticky top-24 ${bgCardTheme} text-left`}>
            <h2 className="text-xs font-bold uppercase tracking-wider mb-5 text-[var(--color-theme-text-muted)]">
              Order Summary
            </h2>

            <div className="space-y-3.5 mb-5 border-b border-[var(--color-theme-border)] pb-5">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-xs">
                  <span className="truncate max-w-[130px] text-[var(--color-theme-text-muted)]">
                    {item.name}
                  </span>
                  <span className="font-bold shrink-0 text-[var(--color-theme-text)]">
                    ${item.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)]">Total</span>
                <span className={`text-lg font-black ${textTheme}`}>
                  ${total.toFixed(2)}
                </span>
              </div>
              {user?.isPremium && (
                <p className="text-[10px] text-emerald-500 font-semibold mt-1 text-right">
                  ✓ Premium discount applied
                </p>
              )}
            </div>

            <button
              onClick={handlePurchase}
              disabled={purchasing}
              className="w-full py-3.5 rounded bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-bold text-xs uppercase tracking-wider disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {purchasing ? (
                "Processing..."
              ) : (
                `Purchase · $${total.toFixed(2)}`
              )}
            </button>

            <p className="text-center text-[9px] mt-4 text-[var(--color-theme-text-muted)]">
              🔒 Secure checkout · No hidden fees
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
