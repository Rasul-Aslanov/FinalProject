import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import TemplatePreview from "./components/TemplatePreview";

export default function Favorites() {
  const {
    favorites,
    toggleFavorite,
    cart,
    addToCart,
    removeFromCart,
    designConfig,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const isLight = designConfig?.theme === "light";
  const isGrid = designConfig?.structure === "grid";

  const textTheme = "text-[var(--color-theme-text)] font-bold";

  const pageContainerClass = "min-h-screen bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] py-12 px-4 md:px-8 transition-colors duration-500";

  const cardStyle = "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] rounded hover:border-[var(--color-theme-primary)]/40 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.01]";

  // ─── Empty State ───────────────────────────────────────────
  if (favorites.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center relative px-4 bg-[var(--color-theme-bg)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-6 text-center px-6 z-10"
        >
          <div className="w-20 h-20 rounded border flex items-center justify-center bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]">
            <span className="text-2xl text-[var(--color-theme-text-muted)]">♥</span>
          </div>

          <div>
            <h1 className={`text-2xl font-black uppercase tracking-tight mb-2 ${textTheme}`}>
              No Favorites Yet
            </h1>
            <p className="text-xs text-[var(--color-theme-text-muted)] max-w-sm mx-auto leading-relaxed">
              Save templates you love while browsing, so you can compare layouts and add them to your basket later!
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

  return (
    <div className={pageContainerClass}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left border-b border-[var(--color-theme-border)] pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded border flex items-center justify-center text-red-500 shrink-0 bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]">
              ♥
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-[var(--color-theme-text)]">Your Favorites</h1>
              <p className="text-xs text-[var(--color-theme-text-muted)] mt-0.5">
                Compare and manage your saved web design layouts ({favorites.length} saved)
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] hover:text-[var(--color-theme-primary)]"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* Templates Display Grid/List */}
        <AnimatePresence mode="popLayout">
          {isGrid ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {favorites.map((model) => {
                const inCart = cart.some((c) => c.id === model.id);
                return (
                  <motion.div
                    key={model.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={cardStyle}
                  >
                    <TemplatePreview
                      category={model.category}
                      isLight={isLight}
                      image={model.image}
                    />

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[8.5px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)]">
                            {model.category}
                          </span>
                          <div className="flex items-center gap-1 text-[10px] font-bold">
                            <span className="text-yellow-500">★</span>
                            <span className="text-[var(--color-theme-text-muted)]">{model.rating}</span>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold leading-tight truncate text-[var(--color-theme-text)]">{model.name}</h3>
                          <p className="text-xs mt-1.5 leading-relaxed line-clamp-2 text-[var(--color-theme-text-muted)]">{model.desc}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <button
                          onClick={() => {
                            if (inCart) {
                              removeFromCart(model.id);
                            } else {
                              addToCart(model);
                            }
                          }}
                          className={`flex-1 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center ${
                            inCart 
                              ? "bg-[var(--color-theme-border)] text-red-500 border border-red-500/20"
                              : "bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white"
                          }`}
                        >
                          {inCart ? "Remove from Cart" : "Add to Cart"}
                        </button>
                        <button
                          onClick={() => toggleFavorite(model)}
                          className="p-2.5 rounded border border-red-500/20 text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
                          aria-label="Remove favorite"
                        >
                          ♥
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* List style view */
            <motion.div layout className="space-y-4">
              {favorites.map((model) => {
                const inCart = cart.some((c) => c.id === model.id);
                return (
                  <motion.div
                    key={model.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border rounded p-4 gap-4 transition-all text-left bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]"
                  >
                    <div className="flex items-center gap-4">
                      <img src={model.image} alt={model.name} className="w-16 h-12 rounded object-cover border border-[var(--color-theme-border)]/50 shrink-0 bg-[var(--color-theme-bg)]" />
                      <div>
                        <span className="text-[8.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--color-theme-bg)] text-[var(--color-theme-text-muted)] border border-[var(--color-theme-border)]">{model.category}</span>
                        <h3 className="text-sm font-bold mt-1.5 text-[var(--color-theme-text)]">{model.name}</h3>
                        <p className="text-xs mt-0.5 line-clamp-1 max-w-[300px] text-[var(--color-theme-text-muted)]">{model.desc}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            if (inCart) {
                              removeFromCart(model.id);
                            } else {
                              addToCart(model);
                            }
                          }}
                          className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            inCart 
                              ? "bg-[var(--color-theme-border)] text-red-500 border border-red-500/25"
                              : "bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white"
                          }`}
                        >
                          {inCart ? "Remove from Cart" : "Add to Cart"}
                        </button>
                        <button
                          onClick={() => toggleFavorite(model)}
                          className="p-2 rounded border border-red-500/20 text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
                        >
                          ♥
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
