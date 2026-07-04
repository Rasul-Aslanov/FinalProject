import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import { GLOBAL_TRANSLATIONS } from "./translations";

function Designs() {
  const { designConfig, updateDesignConfig, lang } = useContext(AppContext);
  const navigate = useNavigate();

  const [selectedPalette, setSelectedPalette] = useState(designConfig.palette);
  const [selectedStructure, setSelectedStructure] = useState(designConfig.structure);
  const [selectedIcon, setSelectedIcon] = useState(designConfig.iconStyle);
  const [selectedTheme, setSelectedTheme] = useState(designConfig.theme);

  const t = GLOBAL_TRANSLATIONS[lang]?.designs || GLOBAL_TRANSLATIONS.en.designs;

  // Sync local state when context changes
  useEffect(() => {
    if (designConfig) {
      setSelectedPalette(designConfig.palette);
      setSelectedStructure(designConfig.structure);
      setSelectedIcon(designConfig.iconStyle);
      setSelectedTheme(designConfig.theme);
    }
  }, [designConfig]);

  // ✅ Live apply: update global context immediately on any selection change
  useEffect(() => {
    updateDesignConfig({
      palette: selectedPalette,
      structure: selectedStructure,
      iconStyle: selectedIcon,
      theme: selectedTheme,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPalette, selectedTheme, selectedStructure, selectedIcon]);

  const palettes = {
    cyan: { name: "Cyan Spark", accent: "bg-[rgb(99,103,255)]" },
    purple: { name: "Sunset Veil", accent: "bg-[#0D1164]" },
    amber: { name: "Mint Oasis", accent: "bg-[rgb(40,57,108)]" },
    emerald: { name: "Neon Surge", accent: "bg-[rgb(116,69,119)]" },
  };

  const handleApply = () => {
    navigate("/dashboard");
  };

  const selectedBorderBg = {
    cyan: "border-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] font-bold",
    purple: "border-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] font-bold",
    amber: "border-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] font-bold",
    emerald: "border-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] font-bold",
  };
  const activeStyleClass = selectedBorderBg[selectedPalette] || selectedBorderBg.cyan;
  const inactiveClass = "border-[var(--color-theme-border)] bg-[var(--color-theme-surface)] text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)] hover:border-[var(--color-theme-primary)]/40";

  // Global Page Theme container classes
  const containerClass = "min-h-screen bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] py-12 px-4 md:px-8";

  const cardStyle = "space-y-6 bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] rounded-lg p-6 md:p-8";

  // Visual Sandbox local color variables mapping
  const localPalettes = {
    cyan: {
      light: { bg: "rgb(255, 219, 253)", surface: "rgb(201, 190, 255)", primary: "rgb(99, 103, 255)", text: "#1e1b4b", border: "rgba(99, 103, 255, 0.2)" },
      dark: { bg: "rgb(8, 6, 22)", surface: "rgb(26, 25, 83)", primary: "rgb(47, 47, 228)", text: "#f8fafc", border: "rgba(47, 47, 228, 0.3)" }
    },
    purple: {
      light: { bg: "rgb(243, 149, 57)", surface: "rgb(214, 135, 98)", primary: "rgb(133, 86, 156)", text: "#1a0a2e", border: "rgba(185, 121, 123, 0.35)" },
      dark: { bg: "#0D1164", surface: "#640D5F", primary: "#EA2264", text: "#f8fafc", border: "rgba(234, 34, 100, 0.35)" }
    },
    amber: {
      light: { bg: "rgb(240, 255, 194)", surface: "rgb(234, 230, 188)", primary: "rgb(40, 57, 108)", text: "#0f172a", border: "rgba(40, 57, 108, 0.2)" },
      dark: { bg: "rgb(48, 56, 45)", surface: "rgb(98, 129, 65)", primary: "rgb(205, 180, 138)", text: "#f8fafc", border: "rgba(205, 180, 138, 0.35)" }
    },
    emerald: {
      light: { bg: "rgb(240, 233, 182)", surface: "rgb(172, 207, 163)", primary: "rgb(116, 69, 119)", text: "#2e1f30", border: "rgba(116, 69, 119, 0.2)" },
      dark: { bg: "rgb(81, 29, 67)", surface: "rgb(144, 30, 62)", primary: "rgb(155, 192, 156)", text: "#f8fafc", border: "rgba(155, 192, 156, 0.3)" }
    }
  };

  const previewStyle = localPalettes[selectedPalette]?.[selectedTheme] || localPalettes.cyan.dark;

  return (
    <div className={containerClass}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="flex justify-center">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 text-[var(--color-theme-primary)]">
              {t.badge}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-theme-text)]">
            {t.title}
          </h1>
          <p className="mt-3 text-[var(--color-theme-text-muted)] text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Customizer Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className={`${cardStyle} lg:col-span-5 text-left`}>

            {/* 1. Display Theme */}
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)] mb-3">{t.section1}</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedTheme("dark")}
                  className={`p-3.5 rounded border text-left cursor-pointer flex items-center gap-2 ${
                    selectedTheme === "dark" ? activeStyleClass : inactiveClass
                  }`}
                >
                  <span className="text-sm">🌙</span>
                  <span className="text-xs font-bold">{t.darkTheme}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTheme("light")}
                  className={`p-3.5 rounded border text-left cursor-pointer flex items-center gap-2 ${
                    selectedTheme === "light" ? activeStyleClass : inactiveClass
                  }`}
                >
                  <span className="text-sm">☀️</span>
                  <span className="text-xs font-bold">{t.lightTheme}</span>
                </button>
              </div>
            </div>

            {/* 2. Color Palette Selector */}
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)] mb-3">{t.section2}</h2>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(palettes).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedPalette(key)}
                    className={`flex items-center gap-2.5 p-3.5 rounded border text-left cursor-pointer ${
                      selectedPalette === key ? activeStyleClass : inactiveClass
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${item.accent} block shrink-0 shadow-sm`} />
                    <span className="text-xs font-bold">{item.name}</span>
                    {selectedPalette === key && (
                      <span className="ml-auto text-[10px]">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Layout Structure Selector */}
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)] mb-3">{t.section3}</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedStructure("grid")}
                  className={`p-3.5 rounded border text-left cursor-pointer ${
                    selectedStructure === "grid" ? activeStyleClass : inactiveClass
                  }`}
                >
                  <div className="flex gap-2 items-center">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span className="text-xs font-bold">{t.gridLayout}</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedStructure("list")}
                  className={`p-3.5 rounded border text-left cursor-pointer ${
                    selectedStructure === "list" ? activeStyleClass : inactiveClass
                  }`}
                >
                  <div className="flex gap-2 items-center">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <span className="text-xs font-bold">{t.listLayout}</span>
                  </div>
                </button>
              </div>
            </div>

            {/* 4. Icon Style Selector */}
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)] mb-3">{t.section4}</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedIcon("outline")}
                  className={`p-3.5 rounded border text-left cursor-pointer ${
                    selectedIcon === "outline" ? activeStyleClass : inactiveClass
                  }`}
                >
                  <span className="text-xs font-bold">{t.outlineIcon}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIcon("solid")}
                  className={`p-3.5 rounded border text-left cursor-pointer ${
                    selectedIcon === "solid" ? activeStyleClass : inactiveClass
                  }`}
                >
                  <span className="text-xs font-bold">{t.solidIcon}</span>
                </button>
              </div>
            </div>

            {/* Save Action */}
            <button
              type="button"
              onClick={handleApply}
              className="w-full text-white font-extrabold py-3.5 rounded-lg text-xs uppercase tracking-wider mt-2 cursor-pointer bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] hover:scale-[1.01] active:scale-[0.99]"
            >
              {t.applyBtn} →
            </button>
          </div>

          {/* Real-time Visual Preview Column */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)] px-1">{t.previewHeader}</h2>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] border border-[var(--color-theme-primary)]/20 uppercase tracking-wider">
                Live Preview
              </span>
            </div>

            {/* Preview Box */}
            <div
              className="rounded-lg border overflow-hidden"
              style={{
                backgroundColor: previewStyle.bg,
                borderColor: previewStyle.border,
                color: previewStyle.text,
              }}
            >
              {/* Fake Browser Chrome */}
              <div
                className="px-4 py-2.5 flex items-center gap-3 border-b"
                style={{ backgroundColor: previewStyle.surface, borderColor: previewStyle.border }}
              >
                <div className="flex space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-400 block" />
                  <span className="w-2 h-2 rounded-full bg-yellow-400 block" />
                  <span className="w-2 h-2 rounded-full bg-green-400 block" />
                </div>
                <div className="flex-1 h-5 rounded px-2 flex items-center text-[9px] opacity-60 font-mono" style={{ backgroundColor: previewStyle.bg }}>
                  colorlib.com/workspace
                </div>
              </div>

              {/* Fake Navbar */}
              <div
                className="px-5 py-3 flex items-center justify-between border-b"
                style={{ backgroundColor: previewStyle.surface, borderColor: previewStyle.border }}
              >
                <span className="font-black text-[12px]" style={{ color: previewStyle.text }}>
                  Colorlib<span style={{ color: previewStyle.primary }}>Pro</span>
                </span>
                <div className="flex gap-4 text-[9px] font-bold opacity-60" style={{ color: previewStyle.text }}>
                  <span>Templates</span>
                  <span>Structures</span>
                  <span>Docs</span>
                </div>
                <div className="h-6 px-3 rounded text-[9px] font-bold flex items-center text-white" style={{ backgroundColor: previewStyle.primary }}>
                  Get Started
                </div>
              </div>

              {/* Fake Content */}
              <div className="p-5 space-y-4">
                {/* Hero */}
                <div className="text-center py-4 space-y-2">
                  <div className="h-2 w-20 rounded mx-auto opacity-40" style={{ backgroundColor: previewStyle.primary }} />
                  <div className="h-4 w-56 rounded mx-auto font-black" style={{ backgroundColor: previewStyle.text, opacity: 0.15 }} />
                  <div className="h-2 w-40 rounded mx-auto opacity-30" style={{ backgroundColor: previewStyle.text }} />
                  <div className="mt-3 h-7 w-24 rounded mx-auto flex items-center justify-center text-[9px] font-bold text-white" style={{ backgroundColor: previewStyle.primary }}>
                    Browse →
                  </div>
                </div>

                {/* Simulated Grid or List */}
                {selectedStructure === "grid" ? (
                  <div className="grid grid-cols-2 gap-3">
                    {[1, 2].map((i) => (
                      <div key={i} className="border rounded-lg p-3 space-y-2" style={{ backgroundColor: previewStyle.surface, borderColor: previewStyle.border }}>
                        <div className="h-16 rounded mb-2 flex items-center justify-center" style={{ backgroundColor: previewStyle.bg }}>
                          <span className="text-lg font-bold" style={{ color: previewStyle.primary }}>
                            {selectedIcon === "solid" ? "★" : "☆"}
                          </span>
                        </div>
                        <div className="h-2 w-3/4 rounded opacity-70" style={{ backgroundColor: previewStyle.text }} />
                        <div className="h-1.5 w-1/2 rounded opacity-40" style={{ backgroundColor: previewStyle.text }} />
                        <div className="mt-1 h-5 rounded text-[8px] flex items-center justify-center text-white font-bold" style={{ backgroundColor: previewStyle.primary }}>
                          View
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {[1, 2].map((i) => (
                      <div key={i} className="border rounded-lg p-3 flex gap-3 items-center" style={{ backgroundColor: previewStyle.surface, borderColor: previewStyle.border }}>
                        <div className="w-12 h-12 rounded flex items-center justify-center shrink-0 text-lg" style={{ backgroundColor: previewStyle.bg, color: previewStyle.primary }}>
                          {selectedIcon === "solid" ? "★" : "☆"}
                        </div>
                        <div className="flex-1 space-y-1.5">
                          <div className="h-2 w-1/3 rounded opacity-70" style={{ backgroundColor: previewStyle.text }} />
                          <div className="h-1.5 w-1/2 rounded opacity-40" style={{ backgroundColor: previewStyle.text }} />
                        </div>
                        <div className="h-6 px-3 rounded text-[8px] font-bold flex items-center text-white" style={{ backgroundColor: previewStyle.primary }}>
                          Add
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default Designs;
