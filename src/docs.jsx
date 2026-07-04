import React, { useState, useContext } from "react";
import { AppContext } from "./context/AppContext";
import { GLOBAL_TRANSLATIONS } from "./translations";
import HeroImg from "./images/web_design_hero.png";
import UIImg from "./images/ui_components.png";
import WireImg from "./images/wireframe_to_ui.png";

// ── Boilerplate codes to splits ──────────────────────────────────────
const visibleCode = `import React, { useState } from "react";

// ── Redesigned Colorlib Template structure ───────────────────────
export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* 1. Header Navbar */}
      <nav className="sticky top-0 z-30 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <span className="font-black text-base text-slate-950">ColorlibPro</span>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-700">
          Menu
        </button>
        <div className="hidden md:flex gap-6 text-xs uppercase font-bold text-slate-600">
          <a href="#features" className="hover:text-[#563d7c]">Features</a>
          <a href="#templates" className="hover:text-[#563d7c] text-[#563d7c]">Showcase</a>
          <a href="#docs" className="hover:text-[#563d7c]">Pricing</a>
        </div>
      </nav>`;

const hiddenCode = `      {/* 2. Full-Width Hero */}
      <section className="py-20 text-center px-4 bg-slate-50 border-b border-slate-200">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 max-w-2xl mx-auto">
          Beautiful templates & themes trusted by millions of builders worldwide.
        </h1>
        <p className="mt-4 text-slate-600 text-xs md:text-sm max-w-lg mx-auto">
          Simplifying web design since 2026. Custom layout assets ready to deploy.
        </p>
        <button className="mt-8 px-6 py-3 bg-[#563d7c] hover:bg-[#453063] text-white font-bold text-xs uppercase tracking-wider rounded">
          Browse Themes
        </button>
      </section>

      {/* 3. Responsive Showcase Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border border-slate-200 rounded overflow-hidden bg-white">
          <div className="aspect-video bg-slate-100" />
          <div className="p-5 space-y-2">
            <h4 className="font-bold text-sm">Corporate layout</h4>
            <p className="text-slate-500 text-xs">Elegant responsive bootstrap template showcase.</p>
          </div>
        </div>
        <div className="border border-slate-200 rounded overflow-hidden bg-white">
          <div className="aspect-video bg-slate-100" />
          <div className="p-5 space-y-2">
            <h4 className="font-bold text-sm">SaaS components</h4>
            <p className="text-slate-500 text-xs">Beautiful landing grids for modern tech products.</p>
          </div>
        </div>
        <div className="border border-slate-200 rounded overflow-hidden bg-white">
          <div className="aspect-video bg-slate-100" />
          <div className="p-5 space-y-2">
            <h4 className="font-bold text-sm">eCommerce designs</h4>
            <p className="text-slate-500 text-xs">Complete checkout shop visual structures.</p>
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="bg-slate-950 py-12 px-6 text-center text-slate-500 text-xs border-t border-slate-900">
        <p>&copy; 2026 ColorlibPro. All rights reserved.</p>
      </footer>
    </div>
  );
}`;

export default function Docs() {
  const { designConfig, lang, user, togglePremium } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("preview");
  const [copied, setCopied] = useState(false);

  const isLight = designConfig?.theme === "light";
  const isPremium = user?.isPremium || false;

  // Global translation dict
  const t = GLOBAL_TRANSLATIONS[lang]?.docs || GLOBAL_TRANSLATIONS.en.docs;

  const handleCopy = () => {
    if (!isPremium) return;
    const fullCode = visibleCode + hiddenCode;
    navigator.clipboard.writeText(fullCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerClass = "min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] transition-colors duration-500";

  const bgCardTheme = "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] text-[var(--color-theme-text)]";

  const textTheme = "text-[var(--color-theme-text)]";

  return (
    <div className={containerClass}>
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Dashboard Simulator & Banner */}
        <div className="p-5 rounded border flex flex-col md:flex-row items-center justify-between gap-6 bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]">
          <div className="flex items-center gap-4 text-left">
            <div className={`p-3 rounded ${isPremium ? "bg-amber-500/10 border-amber-500/20 text-amber-505" : "bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 text-[var(--color-theme-primary)]"} border`}>
              {isPremium ? "👑" : "🔒"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className={`font-bold text-sm ${textTheme}`}>Simulated User Account</h4>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  isPremium ? "bg-amber-500/20 text-amber-500 border border-amber-500/30" : "bg-[var(--color-theme-primary)]/15 text-[var(--color-theme-primary)] border border-[var(--color-theme-primary)]/20"
                }`}>
                  {isPremium ? t.premiumUser : t.normalUser}
                </span>
              </div>
              <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-slate-400"} mt-0.5`}>
                {isPremium 
                  ? "You have full access to templates, layout code structures, and copy actions." 
                  : "You are currently viewing a 15% code preview. Upgrade below or login with a premium account."}
              </p>
            </div>
          </div>
          <button
            onClick={togglePremium}
            className={`font-bold px-4 py-2.5 rounded text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
              isPremium 
                ? "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700" 
                : "bg-amber-500 hover:bg-amber-600 text-slate-950"
            }`}
          >
            {isPremium ? "Simulate Free Tier" : t.unlockBtn}
          </button>
        </div>

        {/* Page Header */}
        <div className="text-center space-y-2">
          <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded ${
            isLight ? "bg-slate-100 text-slate-700 border" : "bg-slate-900 border border-slate-850 text-slate-450"
          }`}>
            Premium Templates
          </span>
          <h1 className={`text-3xl font-black tracking-tight ${textTheme}`}>
            {t.title}
          </h1>
          <p className={`text-xs ${isLight ? "text-slate-655" : "text-slate-405"} max-w-xl mx-auto leading-relaxed`}>
            {t.subtitle}
          </p>
        </div>

        {/* Workspace Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Visual Display (Preview + Code Tab Box) */}
          <div className="lg:col-span-8 space-y-6">
            <div className={`rounded border overflow-hidden ${bgCardTheme}`}>
              
              {/* Tab Header Controls */}
              <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--color-theme-border)] bg-[var(--color-theme-surface)]">
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("preview")}
                    className={`px-3.5 py-2 rounded text-xs font-bold transition-colors cursor-pointer ${
                      activeTab === "preview" 
                        ? "bg-[var(--color-theme-primary)] text-white shadow border border-[var(--color-theme-primary)]" 
                        : "text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)]"
                    }`}
                  >
                    Live Preview
                  </button>
                  <button
                    onClick={() => setActiveTab("code")}
                    className={`px-3.5 py-2 rounded text-xs font-bold transition-colors cursor-pointer ${
                      activeTab === "code" 
                        ? "bg-[var(--color-theme-primary)] text-white shadow border border-[var(--color-theme-primary)]" 
                        : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    Structure Code
                  </button>
                </div>
                
                {activeTab === "code" && (
                  <button
                    onClick={handleCopy}
                    disabled={!isPremium}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      !isPremium 
                        ? "bg-slate-800/30 text-slate-550 cursor-not-allowed border border-slate-850" 
                        : copied 
                          ? "bg-green-500/10 text-green-400 border border-green-500/30" 
                          : "bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20"
                    }`}
                  >
                    {copied ? "Copied!" : "Copy Full Code"}
                  </button>
                )}
              </div>

              {/* Display Area */}
              <div className="p-6">
                {activeTab === "preview" ? (
                  /* LIVE PREVIEW CONTAINER */
                  <div className="border border-slate-850 rounded overflow-hidden bg-slate-955 text-white font-sans flex flex-col relative aspect-[4/3] sm:aspect-[16/10]">
                    
                    {/* Fake Browser Topbar */}
                    <div className="bg-slate-900 border-b border-slate-850 px-4 py-2.5 flex items-center gap-4 shrink-0">
                      <div className="flex space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 block" />
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 block" />
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 block" />
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded px-3 py-1 flex items-center justify-between text-[10px] text-slate-400 grow max-w-sm mx-auto">
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="text-[#563d7c]">🔒</span>
                          <span className="truncate">colorlib.com/preview</span>
                        </div>
                      </div>
                    </div>

                    {/* Simulated Browser Webpage Content */}
                    <div className="flex-1 overflow-y-auto bg-white select-none text-[12px] relative scrollbar-thin text-slate-900">
                      
                      {/* 1. Navbar */}
                      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 py-3 flex items-center justify-between">
                        <span className="font-black text-[12px] text-slate-900">
                          Colorlib<span className="text-[#563d7c]">Pro</span>
                        </span>
                        <div className="hidden sm:flex items-center gap-4 text-[9px] font-bold text-slate-605 uppercase tracking-wider">
                          <span>Features</span>
                          <span className="text-[#563d7c]">Showcase</span>
                          <span>Pricing</span>
                        </div>
                        <button className="px-2.5 py-1 rounded bg-[#563d7c] text-white text-[9px] font-bold uppercase tracking-wider">
                          Join
                        </button>
                      </nav>

                      {/* 2. Hero */}
                      <section className="relative py-8 text-center px-4 bg-slate-50 border-b border-slate-200">
                        <span className="inline-block px-2 py-0.5 rounded bg-[#563d7c]/10 text-[#563d7c] text-[8px] font-bold uppercase tracking-wider mb-2">
                          ✦ Unleash Aesthetics
                        </span>
                        <h2 className="text-[16px] sm:text-[20px] font-black tracking-tight text-slate-900 leading-tight max-w-lg mx-auto">
                          Crafting Premium Interfaces with <span className="text-[#563d7c]">Creative Speed</span>
                        </h2>
                        <p className="mt-2 text-slate-600 text-[9px] max-w-sm mx-auto leading-relaxed">
                          Our structures give you a robust foundation. Fully responsive layouts with dark slate aesthetics.
                        </p>
                      </section>

                      {/* 3. Grid Showcase */}
                      <section className="py-6 px-4 bg-white">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="border border-slate-200 rounded p-3 bg-white">
                            <div className="aspect-video rounded bg-slate-100 overflow-hidden mb-2">
                              <img src={HeroImg} alt="Hero mockup" className="w-full h-full object-cover" />
                            </div>
                            <h4 className="font-bold text-[10px] text-slate-900">Advanced Layouts</h4>
                            <p className="text-slate-500 text-[8px] mt-1 leading-snug">Futuristic dark web visuals and styled gradients.</p>
                          </div>
                          <div className="border border-slate-200 rounded p-3 bg-white">
                            <div className="aspect-video rounded bg-slate-100 overflow-hidden mb-2">
                              <img src={UIImg} alt="UI mockup" className="w-full h-full object-cover" />
                            </div>
                            <h4 className="font-bold text-[10px] text-slate-900">Dynamic Cards</h4>
                            <p className="text-slate-500 text-[8px] mt-1 leading-snug">Dozens of premium card items and widgets.</p>
                          </div>
                          <div className="border border-slate-200 rounded p-3 bg-white">
                            <div className="aspect-video rounded bg-slate-100 overflow-hidden mb-2">
                              <img src={WireImg} alt="Wire mockup" className="w-full h-full object-cover" />
                            </div>
                            <h4 className="font-bold text-[10px] text-slate-900">Interactive Models</h4>
                            <p className="text-slate-500 text-[8px] mt-1 leading-snug">Layout blueprints transitioning to styled code.</p>
                          </div>
                        </div>
                      </section>

                      {/* 4. Footer */}
                      <footer className="border-t border-slate-200 bg-slate-50 py-6 px-4">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-550 text-[8px] font-bold">
                          <span>&copy; 2026 ColorlibPro. All rights reserved.</span>
                          <div className="flex gap-3">
                            <span>Twitter</span>
                            <span>Github</span>
                          </div>
                        </div>
                      </footer>

                    </div>
                  </div>
                ) : (
                  /* CODE CONTAINER WITH PREMIUM BLUR MASK */
                  <div className="relative font-mono text-xs rounded bg-slate-950 border border-slate-850 p-4 max-h-[350px] sm:max-h-[450px] overflow-y-auto text-left scrollbar-thin text-white">
                    <pre className="whitespace-pre overflow-x-auto text-[10px] sm:text-xs">
                      <code className="text-emerald-450">{visibleCode}</code>
                      {isPremium ? (
                        <code className="text-slate-300">{`\n` + hiddenCode}</code>
                      ) : (
                        <div className="relative mt-1">
                          <code className="text-slate-700 blur-[5px] select-none pointer-events-none block whitespace-pre">
                            {`\n` + hiddenCode}
                          </code>
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent p-6 text-center select-none z-20">
                            <div className="mb-3 p-3.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500">
                              🔒
                            </div>
                            <h5 className="text-white font-extrabold text-sm tracking-tight mb-1">
                              Unlock 85% Rest of Code Structure
                            </h5>
                            <p className="text-slate-400 text-[10px] max-w-xs mx-auto mb-4">
                              Upgrade your workspace dashboard subscription to unlock this premium ready-to-use boilerplate.
                            </p>
                            <button
                              onClick={togglePremium}
                              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded text-[10px] uppercase tracking-wider cursor-pointer"
                            >
                              Get Instant Premium Access
                            </button>
                          </div>
                        </div>
                      )}
                    </pre>
                  </div>
                )}
              </div>
            </div>

            {/* Simulated Subscription Benefits */}
            <div className={`p-6 rounded border ${bgCardTheme}`}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-theme-text)] mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-theme-primary)] inline-block" />
                {t.benefitsTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="p-4 border rounded bg-[var(--color-theme-bg)] border-[var(--color-theme-border)]">
                  <h4 className="text-xs font-bold text-[var(--color-theme-primary)]">{t.b1Title}</h4>
                  <p className="text-[10px] text-[var(--color-theme-text-muted)] mt-1.5 leading-relaxed">
                    {t.b1Desc}
                  </p>
                </div>
                <div className="p-4 border rounded bg-[var(--color-theme-bg)] border-[var(--color-theme-border)]">
                  <h4 className="text-xs font-bold text-[var(--color-theme-primary)]">{t.b2Title}</h4>
                  <p className="text-[10px] text-[var(--color-theme-text-muted)] mt-1.5 leading-relaxed">
                    {t.b2Desc}
                  </p>
                </div>
                <div className="p-4 border rounded bg-[var(--color-theme-bg)] border-[var(--color-theme-border)]">
                  <h4 className="text-xs font-bold text-[var(--color-theme-primary)]">{t.b3Title}</h4>
                  <p className="text-[10px] text-[var(--color-theme-text-muted)] mt-1.5 leading-relaxed">
                    {t.b3Desc}
                  </p>
                </div>
                <div className="p-4 border rounded bg-[var(--color-theme-bg)] border-[var(--color-theme-border)]">
                  <h4 className="text-xs font-bold text-[var(--color-theme-primary)]">{t.b4Title}</h4>
                  <p className="text-[10px] text-[var(--color-theme-text-muted)] mt-1.5 leading-relaxed">
                    {t.b4Desc}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Explanation sidebar */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className={`p-6 rounded border ${bgCardTheme}`}>
              <h3 className={`text-base font-bold tracking-tight ${textTheme} mb-2`}>{t.guideTitle}</h3>
              <p className={`text-xs ${isLight ? "text-slate-550" : "text-slate-400"} mb-6`}>
                {t.guideDesc}
              </p>

              {/* Explanations listing */}
              <div className="space-y-4">
                
                {/* 1. Navbar section */}
                <div className={`border-b ${isLight ? "border-slate-100" : "border-slate-850"} pb-4`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-bold text-[#563d7c] uppercase tracking-wider bg-[#563d7c]/10 border border-[#563d7c]/20 px-2 py-0.5 rounded">
                      Section 1
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Lines 9-41</span>
                  </div>
                  <h4 className={`text-xs font-bold ${isLight ? "text-slate-900" : "text-white"}`}>{t.sec1Title}</h4>
                  <p className={`text-[10px] ${isLight ? "text-slate-550" : "text-slate-450"} mt-1 leading-relaxed`}>
                    {t.sec1Desc}
                  </p>
                </div>

                {/* 2. Hero Section */}
                <div className={`border-b ${isLight ? "border-slate-100" : "border-slate-850"} pb-4`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-bold text-purple-400 uppercase tracking-wider bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                      Section 2
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Lines 43-62</span>
                  </div>
                  <h4 className={`text-xs font-bold ${isLight ? "text-slate-900" : "text-white"}`}>{t.sec2Title}</h4>
                  <p className={`text-[10px] ${isLight ? "text-slate-550" : "text-slate-455"} mt-1 leading-relaxed`}>
                    {t.sec2Desc}
                  </p>
                </div>

                {/* 3. Grid Showcase */}
                <div className={`border-b ${isLight ? "border-slate-100" : "border-slate-850"} pb-4`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-bold text-amber-500 uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                      Section 3
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Lines 64-98</span>
                  </div>
                  <h4 className={`text-xs font-bold ${isLight ? "text-slate-900" : "text-white"}`}>{t.sec3Title}</h4>
                  <p className={`text-[10px] ${isLight ? "text-slate-550" : "text-slate-455"} mt-1 leading-relaxed`}>
                    {t.sec3Desc}
                  </p>
                </div>

                {/* 4. Footer structure */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      Section 4
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Lines 100-117</span>
                  </div>
                  <h4 className={`text-xs font-bold ${isLight ? "text-slate-900" : "text-white"}`}>{t.sec4Title}</h4>
                  <p className={`text-[10px] ${isLight ? "text-slate-550" : "text-slate-455"} mt-1 leading-relaxed`}>
                    {t.sec4Desc}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
