import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import { GLOBAL_TRANSLATIONS } from "./translations";
import TemplatePreview from "./components/TemplatePreview";

function Dashboard() {
  const {
    user,
    templates,
    cart,
    addToCart,
    favorites,
    toggleFavorite,
    designConfig,
    lang,
  } = useContext(AppContext);

  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const isLight = designConfig?.theme === "light";
  const t = GLOBAL_TRANSLATIONS[lang]?.dashboard || GLOBAL_TRANSLATIONS.en.dashboard;

  const isGrid = designConfig.structure === "grid";
  const isSolidIcon = designConfig.iconStyle === "solid";

  const categories = ["All", "Corporate", "SaaS", "Shop", "Personal", "Web3", "Restaurant"];

  const filteredModels = templates.filter((model) => {
    const matchesSearch = model.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          model.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filter === "All" || model.category === filter;
    return matchesSearch && matchesCategory;
  });

  const pageContainerClass = "min-h-screen bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] py-12 px-4 md:px-8 transition-colors duration-500";

  const bannerClass = "flex flex-col md:flex-row justify-between items-center bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] rounded p-4 mb-10 gap-4";

  const cardStyle = "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] rounded hover:border-[var(--color-theme-primary)]/40 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.01]";

  return (
    <div className={pageContainerClass}>
      <div className="max-w-7xl mx-auto">
        
        {/* Active configuration shortcut banner */}
        <div className={bannerClass}>
          <div className="flex items-center gap-3 text-left">
            <span className="w-2 h-2 rounded-full bg-[var(--color-theme-primary)] block shrink-0" />
            <p className="text-xs font-semibold">
              {t.welcomeBack}, <span className="font-extrabold text-[var(--color-theme-text)]">{user?.name}</span>! {t.activeLayout}:{" "}
              <span className="font-black text-[var(--color-theme-primary)] capitalize">{designConfig.theme} / {designConfig.palette} ({designConfig.structure})</span>
            </p>
          </div>
          <button
            onClick={() => navigate("/design")}
            className="flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer border border-[var(--color-theme-border)] bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] hover:text-[var(--color-theme-primary)]"
          >
            {t.changeDesign}
          </button>
        </div>

        {/* Dashboard Title, Search and Category filters */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
          <div className="text-left">
            <h1 className="text-3xl font-black tracking-tight text-[var(--color-theme-text)]">{t.title}</h1>
            <p className="text-xs mt-1.5 text-[var(--color-theme-text-muted)]">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto items-style sm:items-center">
            {/* Search Input Box */}
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs rounded pl-9.5 pr-4 py-2.5 focus:outline-none transition-colors border border-[var(--color-theme-border)] bg-[var(--color-theme-surface)] text-[var(--color-theme-text)] focus:border-[var(--color-theme-primary)]"
              />
              <svg className="w-4 h-4 absolute left-3 top-3.5 text-[var(--color-theme-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                    filter === cat
                      ? "bg-[var(--color-theme-primary)] text-white font-extrabold shadow"
                      : "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)]"
                  }`}
                >
                  {t.categories?.[cat] || cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Empty Search State */}
        {filteredModels.length === 0 && (
          <div className="text-center py-20 border rounded border-[var(--color-theme-border)] bg-[var(--color-theme-surface)]/20">
            <svg className="w-10 h-10 mx-auto text-[var(--color-theme-text-muted)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-bold text-[var(--color-theme-text)]">No templates found matching your criteria</p>
            <p className="text-xs text-[var(--color-theme-text-muted)] mt-1">Try refining your search keyword or selecting another category.</p>
          </div>
        )}

        {/* Templates List/Grid */}
        {isGrid ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map((model) => {
              const inCart = cart.some((c) => c.id === model.id);
              const isFav = favorites.some((f) => f.id === model.id);

              return (
                <div key={model.id} className={cardStyle}>
                  <TemplatePreview
                    category={model.category}
                    isLight={isLight}
                    image={model.image}
                  />

                  {/* Card Content body details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-left">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[8.5px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] border border-[var(--color-theme-border)]">
                          {model.category}
                        </span>
                        
                        <span className="text-xs font-black text-[var(--color-theme-primary)]">
                          ${model.price}.00
                        </span>
                      </div>

                      <h3 className="text-sm font-bold truncate text-[var(--color-theme-text)]">{model.name}</h3>
                      <p className="text-xs leading-normal line-clamp-2 text-[var(--color-theme-text-muted)]">{model.desc}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => addToCart(model)}
                        disabled={inCart}
                        className={`flex-1 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center ${
                          inCart 
                            ? "bg-[var(--color-theme-border)] text-[var(--color-theme-text-muted)] cursor-not-allowed"
                            : "bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white"
                        }`}
                      >
                        {inCart ? t.added : t.addToCart}
                      </button>

                      {/* Favorite Button */}
                      <button
                        onClick={() => toggleFavorite(model)}
                        className={`p-2 rounded border transition-colors cursor-pointer ${
                          isFav 
                            ? "border-red-500/35 text-red-500 bg-red-500/10" 
                            : "border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)] hover:text-red-500"
                        }`}
                        aria-label="Add to favorites"
                      >
                        {isSolidIcon ? (isFav ? "❤️" : "🤍") : (isFav ? "♥" : "♡")}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* List style view */
          <div className="space-y-4">
            {filteredModels.map((model) => {
              const inCart = cart.some((c) => c.id === model.id);
              const isFav = favorites.some((f) => f.id === model.id);

              return (
                <div
                  key={model.id}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border rounded p-4.5 gap-4 transition-colors text-left bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]"
                >
                  <div className="flex items-center gap-4.5">
                    <img src={model.image} alt={model.name} className="w-16 h-12 rounded object-cover border border-[var(--color-theme-border)]/50 shrink-0 bg-[var(--color-theme-bg)]" />
                    <div>
                      <span className="text-[8.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] border border-[var(--color-theme-border)]">{model.category}</span>
                      <h3 className="text-sm font-bold mt-1.5 text-[var(--color-theme-text)]">{model.name}</h3>
                      <p className="text-xs mt-0.5 line-clamp-1 max-w-[300px] text-[var(--color-theme-text-muted)]">{model.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <span className="text-sm font-black text-[var(--color-theme-primary)]">${model.price}.00</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => addToCart(model)}
                        disabled={inCart}
                        className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          inCart 
                            ? "bg-[var(--color-theme-border)] text-[var(--color-theme-text-muted)] cursor-not-allowed"
                            : "bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white"
                        }`}
                      >
                        {inCart ? t.added : t.addToCart}
                      </button>
                      <button
                        onClick={() => toggleFavorite(model)}
                        className={`p-2 rounded border transition-colors cursor-pointer ${
                          isFav 
                            ? "border-red-500/35 text-red-500 bg-red-500/10" 
                            : "border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)] hover:text-red-500"
                        }`}
                      >
                        {isSolidIcon ? (isFav ? "❤️" : "🤍") : (isFav ? "♥" : "♡")}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;
