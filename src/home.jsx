import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import { GLOBAL_TRANSLATIONS } from "./translations";
import { motion } from "framer-motion";
import TemplatePreview from "./components/TemplatePreview";

export default function Home() {
  const { templates, designConfig, lang } = useContext(AppContext);
  const isLight = designConfig?.theme === "light";
  const t = GLOBAL_TRANSLATIONS[lang]?.home || GLOBAL_TRANSLATIONS.en.home;

  // Cycling accent index for the animated dot indicators
  const [cycleIdx, setCycleIdx] = useState(0);
  const accentLabels = ["Cyan Spark", "Sunset Veil", "Mint Oasis", "Neon Surge"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCycleIdx((prev) => (prev + 1) % 4);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const primaryColors = isLight
    ? ["rgb(99, 103, 255)", "rgb(133, 86, 156)", "rgb(40, 57, 108)", "rgb(116, 69, 119)"]
    : ["rgb(47, 47, 228)", "#EA2264", "rgb(205, 180, 138)", "rgb(155, 192, 156)"];
  const keywordColor = primaryColors[cycleIdx];

  const renderHighlightedTitle = () => {
    switch (lang) {
      case "es":
        return (
          <>
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Sistema de Diseño</span>
            {" para "}
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Constructores</span>
          </>
        );
      case "fr":
        return (
          <>
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Système de Design</span>
            {" pour "}
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Bâtisseurs</span>
          </>
        );
      case "de":
        return (
          <>
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Designsystem</span>
            {" für "}
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Entwickler</span>
          </>
        );
      default:
        return (
          <>
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Design System</span>
            {" built for "}
            <span style={{ color: keywordColor }} className="transition-colors duration-500">Builders</span>
          </>
        );
    }
  };

  // Filter 3 free templates for showcase
  const showcaseTemplates = templates.filter((t) => t.tier === "free").slice(0, 3);

  // Categories list
  const categoriesList = [
    { name: "Corporate", icon: "🏢", col: "from-red-500 to-orange-500" },
    { name: "SaaS", icon: "⚡", col: "from-blue-500 to-cyan-500" },
    { name: "Shop", icon: "🛒", col: "from-pink-500 to-rose-500" },
    { name: "Personal", icon: "✍️", col: "from-purple-500 to-indigo-500" },
    { name: "Web3", icon: "🌐", col: "from-amber-500 to-yellow-500" },
    { name: "Restaurant", icon: "🍽️", col: "from-green-500 to-emerald-500" }
  ];

  // Stagger animation variants
  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <div className="min-h-screen bg-[var(--color-theme-bg)] text-[var(--color-theme-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 space-y-24">

        {/* ─── 1. HERO ─────────────────────────────────────────── */}
        <motion.div
          className="text-center max-w-3xl mx-auto space-y-7"
          initial="hidden"
          animate="show"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/25 px-4 py-1.5 rounded-full">
              ✦ Beautiful templates &amp; themes
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] text-[var(--color-theme-text)]"
            variants={itemVariants}
          >
            {renderHighlightedTitle()}
          </motion.h1>

          <motion.p
            className="text-sm md:text-base text-[var(--color-theme-text-muted)] leading-relaxed max-w-xl mx-auto"
            variants={itemVariants}
          >
            {t.desc}
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4 pt-2"
            variants={itemVariants}
          >
            <Link
              to="/dashboard"
              className="px-7 py-3 bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:scale-[1.03] active:scale-[0.98] shadow-sm"
            >
              {t.ctaStart}
            </Link>
            <Link
              to="/docs"
              className="px-7 py-3 rounded-lg font-bold text-xs uppercase tracking-wider border bg-transparent hover:bg-[var(--color-theme-surface)] text-[var(--color-theme-text)] border-[var(--color-theme-border)] hover:border-[var(--color-theme-primary)]/40 hover:scale-[1.03]"
            >
              {t.ctaDocs}
            </Link>
          </motion.div>
        </motion.div>

        {/* ─── 2. STATS ────────────────────────────────────────── */}
        <motion.section
          className="py-8 rounded-xl border bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { val: "12+", label: "Active Categories" },
              { val: "20+", label: "Free Components" },
              { val: "100+", label: "Custom Structures" },
              { val: "50K+", label: "Successful Builds" },
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-3xl font-black text-[var(--color-theme-primary)]">{stat.val}</h3>
                <p className="text-[10px] uppercase font-bold tracking-wider text-[var(--color-theme-text-muted)] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ─── 3. ABOUT & FEATURE CARDS ────────────────────────── */}
        <motion.section
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 px-3 py-1 rounded">
              Feature benefits
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight text-[var(--color-theme-text)]">
              Helping Builders Create Premium Website Layouts Since 2026
            </h2>
            <div className="space-y-4 text-xs leading-relaxed text-[var(--color-theme-text-muted)]">
              <p>
                AetherDesign started with a simple mission: make professional layout customization accessible. We provide ready-made structure components and templates to accelerate your design workflow.
              </p>
              <p>
                Explore color coordinates, layout grid adjustments, and clean code preview copies dynamically synced with our centralized workspace customizer.
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🛠️", title: "Workspace Panel", desc: "Dynamic customization builder parameters." },
                { icon: "🎨", title: "Vibrant Palettes", desc: "Curated theme accent selections." },
                { icon: "🗂️", title: "Structures List", desc: "Ready-to-use navbars & footers repository." },
                { icon: "📘", title: "Code Docs", desc: "Clean visual templates and guides." },
              ].map((card, i) => (
                <div key={i} className="p-5 rounded-lg border text-left space-y-2 bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] hover:border-[var(--color-theme-primary)]/40 hover:scale-[1.02] cursor-default">
                  <div className="text-xl">{card.icon}</div>
                  <h4 className="text-xs font-bold text-[var(--color-theme-text)]">{card.title}</h4>
                  <p className="text-[10px] text-[var(--color-theme-text-muted)] leading-normal">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ─── 4. DYNAMIC COLOR SPACE ──────────────────────────── */}
        <motion.section
          className="border border-[var(--color-theme-border)] bg-[var(--color-theme-surface)] rounded-xl p-6 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 px-2 py-0.5 rounded">
                  Interactive Sandbox
                </span>
                <h2 className="text-2xl font-black tracking-tight leading-tight mt-3 text-[var(--color-theme-text)]">Dynamic Color Spaces</h2>
                <p className="text-[var(--color-theme-text-muted)] text-xs leading-relaxed mt-2">
                  The interface transitions automatically through our signature design spaces, offering you real-time visual inspiration.
                </p>
              </div>

              {/* Animated cycling dots — uses actual theme primary */}
              <div className="flex items-center gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`rounded-full block transition-all duration-500 ${
                      cycleIdx === i
                        ? "w-4 h-4 bg-[var(--color-theme-primary)] scale-110 shadow-sm"
                        : "w-2 h-2 bg-[var(--color-theme-primary)]/25"
                    }`}
                  />
                ))}
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)] ml-1">
                  {accentLabels[cycleIdx]}
                </span>
              </div>

              <Link
                to="/design"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[var(--color-theme-primary)] text-white hover:bg-[var(--color-theme-primary-hover)] hover:scale-[1.03]"
              >
                Customize Palette →
              </Link>
            </div>

            <div className="lg:col-span-7 p-4 md:p-6 rounded-xl border relative overflow-hidden bg-[var(--color-theme-bg)] border-[var(--color-theme-border)]">
              {/* Browser chrome dots */}
              <div className="flex items-center justify-between border-b border-[var(--color-theme-border)] pb-3 mb-5">
                <div className="flex space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-400 block" />
                  <span className="w-2 h-2 rounded-full bg-yellow-400 block" />
                  <span className="w-2 h-2 rounded-full bg-green-400 block" />
                </div>
                <span className="text-[10px] text-[var(--color-theme-text-muted)] font-mono">palette_preview.jsx</span>
              </div>

              {/* Mini palette swatches using actual CSS vars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: "Cyan Spark" },
                  { name: "Sunset Veil" },
                  { name: "Mint Oasis" },
                  { name: "Neon Surge" },
                ].map((palette, i) => (
                  <div
                    key={i}
                    className={`rounded-lg p-3 border flex flex-col items-center gap-2 hover:scale-[1.04] cursor-default ${
                      cycleIdx === i
                        ? "bg-[var(--color-theme-primary)]/10 border-[var(--color-theme-primary)]/40 shadow-sm"
                        : "bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]"
                    }`}
                  >
                    {/* Swatches strip */}
                    <div className="flex -space-x-1.5">
                      {[0.9, 0.65, 0.45, 0.25].map((op, idx) => (
                        <div
                          key={idx}
                          className="w-6 h-6 rounded-full border border-[var(--color-theme-bg)] shadow-sm"
                          style={{ backgroundColor: `color-mix(in srgb, var(--color-theme-primary) ${Math.round(op * 100)}%, var(--color-theme-surface))` }}
                        />
                      ))}
                    </div>
                    <p className="text-[9px] font-bold text-[var(--color-theme-text)] text-center">{palette.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* ─── 5. FREE TEMPLATES SHOWCASE ──────────────────────── */}
        <section className="space-y-8 text-left">
          <motion.div
            className="text-center max-w-xl mx-auto space-y-2"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 px-3 py-1 rounded">
              Collections showcase
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[var(--color-theme-text)]">
              Explore Free UI Templates
            </h2>
            <p className="text-xs text-[var(--color-theme-text-muted)]">
              Launch your project instantly with our modern, pre-designed templates.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {showcaseTemplates.map((model) => (
              <motion.div
                key={model.id}
                variants={itemVariants}
                className="rounded-xl border overflow-hidden flex flex-col justify-between bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] hover:border-[var(--color-theme-primary)]/40 hover:scale-[1.015] hover:shadow-lg"
              >
                <TemplatePreview category={model.category} isLight={isLight} image={model.image} />
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[8.5px] font-bold px-2 py-0.5 rounded bg-[var(--color-theme-bg)] text-[var(--color-theme-text-muted)] border border-[var(--color-theme-border)]">
                        {model.category}
                      </span>
                      <span className="text-[10px] text-[var(--color-theme-primary)] font-bold">Free</span>
                    </div>
                    <h3 className="text-sm font-bold truncate text-[var(--color-theme-text)]">{model.name}</h3>
                    <p className="text-xs leading-relaxed line-clamp-2 text-[var(--color-theme-text-muted)]">{model.desc}</p>
                  </div>
                  <Link
                    to="/dashboard"
                    className="w-full py-2.5 bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-bold text-xs uppercase tracking-wider rounded-lg text-center block hover:scale-[1.02]"
                  >
                    View Template
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ─── 6. CATEGORIES GRID ──────────────────────────────── */}
        <section className="space-y-8 text-left">
          <motion.div
            className="text-center max-w-xl mx-auto space-y-2"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 px-3 py-1 rounded">
              Filter models
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[var(--color-theme-text)]">
              Browse by Industry Layout
            </h2>
            <p className="text-xs text-[var(--color-theme-text-muted)]">
              Select a niche to filter our complete catalog models structure database.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {categoriesList.map((cat, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Link
                  to="/dashboard"
                  className="p-5 rounded-xl border text-center flex flex-col items-center gap-3 cursor-pointer bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] hover:border-[var(--color-theme-primary)]/40 hover:scale-[1.04] hover:shadow-sm block"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg bg-gradient-to-br ${cat.col} text-white shadow-sm`}>
                    {cat.icon}
                  </div>
                  <h4 className="text-xs font-bold text-[var(--color-theme-text)]">{cat.name}</h4>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

      </div>
    </div>
  );
}