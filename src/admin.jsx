import React, { useState, useContext } from "react";
import { AppContext } from "./context/AppContext";
import { GLOBAL_TRANSLATIONS } from "./translations";
import { motion, AnimatePresence } from "framer-motion";

export default function Admin() {
  const {
    user,
    setUser,
    templates,
    addTemplate,
    deleteTemplate,
    toggleTemplateTier,
    designConfig,
    lang,
    registeredUsers,
    setRegisteredUsers,
    removeRegisteredUser,
  } = useContext(AppContext);

  const isLight = designConfig?.theme === "light";
  const t = GLOBAL_TRANSLATIONS[lang]?.admin || GLOBAL_TRANSLATIONS.en.admin;

  // Local state for sandbox simulation logs
  const [logs, setLogs] = useState([
    { id: 1, time: "12:04:15", event: "Admin session initialized.", type: "system" },
  ]);

  // Add new template modal & form values
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Corporate");
  const [formPrice, setFormPrice] = useState("49");
  const [formTags, setFormTags] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formTier, setFormTier] = useState("free");

  const addLog = (event, type = "update") => {
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    setLogs((prev) => [
      { id: Date.now(), time: timeStr, event, type },
      ...prev
    ]);
  };

  const handleAddTemplate = (e) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const newModel = {
      id: `model-${Date.now()}`,
      name: formName,
      desc: `Custom administrator layout built for premium visual deployments.`,
      category: formCategory,
      price: Number(formPrice) || 49,
      rating: 5.0,
      tags: formTags.split(",").map((tag) => tag.trim()).filter(Boolean),
      image: formImage.trim() || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80",
      tier: formTier
    };

    addTemplate(newModel);
    addLog(`Created template card '${formName}' under category '${formCategory}'.`, "create");
    setIsModalOpen(false);

    // Reset Form
    setFormName("");
    setFormTags("");
    setFormImage("");
  };

  const handleDeleteTemplate = (id, name) => {
    deleteTemplate(id);
    addLog(`Deleted template card '${name}' from active catalog.`, "delete");
  };

  const handleToggleTier = (id, name) => {
    toggleTemplateTier(id);
    addLog(`Toggled tier for '${name}'.`, "update");
  };

  const handleToggleUserRole = (email) => {
    setRegisteredUsers((prev) =>
      prev.map((u) => {
        if (u.email === email) {
          const nextRole = u.role === "admin" ? "user" : "admin";
          const nextPremium = nextRole === "admin" ? true : u.isPremium;
          if (user && user.email === email) {
            setUser((curr) => ({ ...curr, role: nextRole, isPremium: nextPremium }));
          }
          addLog(`User '${u.name}' role set to '${nextRole.toUpperCase()}'.`, "user");
          return { ...u, role: nextRole, isPremium: nextPremium };
        }
        return u;
      })
    );
  };

  const handleToggleUserPremium = (email) => {
    setRegisteredUsers((prev) =>
      prev.map((u) => {
        if (u.email === email) {
          const nextPremium = !u.isPremium;
          if (user && user.email === email) {
            setUser((curr) => ({ ...curr, isPremium: nextPremium }));
          }
          addLog(`User '${u.name}' Premium subscription set to '${nextPremium}'.`, "user");
          return { ...u, isPremium: nextPremium };
        }
        return u;
      })
    );
  };

  const handleDeleteUser = (email) => {
    const targetUser = registeredUsers.find((u) => u.email === email);
    if (!targetUser) return;
    if (targetUser.protected) return;
    if (user && user.email === email) return;
    removeRegisteredUser(email);
    addLog(`User '${targetUser.name}' (${email}) removed from system.`, "delete");
  };

  // Stats calculation
  const totalRevenue = registeredUsers.filter((u) => u.isPremium).length * 49;

  const textTheme = "text-[var(--color-theme-text)]";
  const bgCardTheme = "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] text-[var(--color-theme-text)]";

  return (
    <div className="min-h-screen py-10 px-4 md:px-8 transition-colors duration-505 bg-[var(--color-theme-bg)] text-[var(--color-theme-text)]">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Title */}
        <div className="text-left border-b border-[var(--color-theme-border)] pb-5">
          <span className="text-[9px] font-bold uppercase tracking-wider px-3 py-1 bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] border border-[var(--color-theme-primary)]/20 rounded">
            System Control
          </span>
          <h1 className={`text-2xl font-black mt-3 tracking-tight ${textTheme}`}>
            {t.title}
          </h1>
          <p className="text-xs text-[var(--color-theme-text-muted)] mt-1 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* Stats counter grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: t.statsActiveTemplates, val: templates.length, icon: "📦", color: "text-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 border-[var(--color-theme-primary)]/20" },
            { label: t.statsTotalUsers, val: registeredUsers.length, icon: "👥", color: "text-[var(--color-theme-primary)] bg-[var(--color-theme-primary)]/10 border-[var(--color-theme-primary)]/20" },
            { label: t.statsRevenue, val: `$${totalRevenue}.00`, icon: "💵", color: "text-amber-505 bg-amber-500/10 border-amber-500/20" },
            { label: t.statsLogs, val: logs.length, icon: "📝", color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20" }
          ].map((stat, i) => (
            <div
              key={i}
              className={`p-5 rounded border flex items-center justify-between transition-colors ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-slate-900/40 border-slate-850"
              }`}
            >
              <div className="text-left">
                <span className={`text-[9px] font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-slate-400"}`}>{stat.label}</span>
                <h3 className={`text-xl font-black mt-1 ${textTheme}`}>{stat.val}</h3>
              </div>
              <div className={`w-9 h-9 rounded border flex items-center justify-center text-sm shrink-0 ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Main Work Area: Templates & Users control columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Manage Templates */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Template manager panel */}
            <div className={`p-6 rounded border text-left ${bgCardTheme}`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-slate-200 dark:border-slate-850 pb-5">
                <div>
                  <h3 className={`text-sm font-bold uppercase tracking-wider ${isLight ? "text-slate-800" : "text-slate-300"}`}>
                    {t.manageTemplates}
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">Edit model metadata, change price listings, or promote design blocks.</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 bg-[#563d7c] hover:bg-[#453063] text-white font-bold text-[10px] uppercase tracking-wider rounded transition-colors shrink-0 cursor-pointer"
                >
                  + {t.addNewTemplate}
                </button>
              </div>

              {/* Template Items Table List */}
              <div className="overflow-x-auto rounded border border-slate-205 dark:border-slate-850">
                <table className="w-full text-left border-collapse min-w-[500px]">
                  <thead>
                    <tr className={`border-b text-[9px] font-bold uppercase tracking-wider ${
                      isLight ? "bg-slate-105 border-slate-200 text-slate-600" : "bg-slate-950 border-slate-850 text-slate-400"
                    }`}>
                      <th className="py-3.5 px-4">Card Image</th>
                      <th className="py-3.5 px-4">Template info</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Price</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {templates.map((model) => (
                      <tr
                        key={model.id}
                        className={`border-b text-xs transition-colors ${
                          isLight ? "border-slate-100 hover:bg-slate-50/50" : "border-slate-850/60 hover:bg-slate-900/20"
                        }`}
                      >
                        <td className="py-3 px-4">
                          <img src={model.image} alt={model.name} className="w-14 h-9 rounded object-cover border border-slate-700/35 bg-slate-850" />
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-extrabold text-[12px] flex items-center gap-1.5">
                            <span className={isLight ? "text-slate-900" : "text-white"}>{model.name}</span>
                            <span className={`text-[8px] font-bold uppercase px-1.5 py-0.2 rounded border shrink-0 ${
                              model.tier === "free"
                                ? "bg-green-500/10 text-green-500 border-green-500/15"
                                : "bg-amber-500/10 text-amber-500 border-amber-500/15"
                            }`}>
                              {model.tier === "premium" ? "Pro" : "Free"}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 mt-0.5 line-clamp-1 max-w-[200px]">{model.desc}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                            isLight ? "bg-slate-100 border-slate-200 text-slate-700" : "bg-slate-950 border-slate-850 text-slate-350"
                          }`}>
                            {model.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-bold text-[#563d7c] dark:text-[#7d5ab0] text-[11px]">${model.price}.00</td>
                        <td className="py-3 px-4 text-right space-x-1.5 shrink-0">
                          <button
                            onClick={() => handleToggleTier(model.id, model.name)}
                            className={`px-2 py-1 text-[9px] font-bold uppercase rounded border transition-colors cursor-pointer ${
                              isLight 
                                ? "bg-slate-50 hover:bg-slate-105 border-slate-250 text-slate-700" 
                                : "bg-slate-850 hover:bg-slate-800 border-slate-750 text-slate-300"
                            }`}
                          >
                            {t.toggleTierBtn}
                          </button>
                          <button
                            onClick={() => handleDeleteTemplate(model.id, model.name)}
                            className="px-2 py-1 bg-red-500/10 text-[9px] font-bold uppercase rounded border border-red-500/20 text-red-550 hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
                          >
                            {t.deleteBtn}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

            {/* Interactive User Management list */}
            <div className={`p-6 rounded border text-left ${bgCardTheme}`}>
              <h3 className={`text-sm font-bold uppercase tracking-wider mb-2 ${isLight ? "text-slate-800" : "text-slate-300"}`}>
                {t.manageUsers}
              </h3>
              <p className="text-[10px] text-slate-500 mb-6">Manage registered accounts — toggle subscription tiers, elevate roles, or remove users.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {registeredUsers.length === 0 ? (
                  <p className="col-span-2 text-[10px] text-slate-500 italic text-center py-6">No registered users yet. Users appear here after logging in.</p>
                ) : registeredUsers.map((userObj) => {
                  const isCurrent = user?.email === userObj.email;
                  return (
                    <div
                      key={userObj.email}
                      className={`p-4 rounded border transition-colors ${
                        isCurrent
                          ? (isLight ? "bg-slate-100/60 border-[#563d7c] text-slate-900" : "bg-slate-950/60 border-[#563d7c]")
                          : (isLight ? "bg-slate-50 border-slate-205" : "bg-slate-900/20 border-slate-850")
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {userObj.avatar ? (
                          <img src={userObj.avatar} alt={userObj.name} className="w-10 h-10 rounded-full object-cover border border-slate-700/30" />
                        ) : (
                          <div className={`w-10 h-10 rounded-full border border-slate-700/30 flex items-center justify-center text-sm font-bold ${
                            userObj.role === "admin" ? "bg-red-500/20 text-red-400" : "bg-[#563d7c]/10 text-[#563d7c]"
                          }`}>
                            {userObj.name?.charAt(0)?.toUpperCase() || "?"}
                          </div>
                        )}
                        <div className="text-left flex-1 min-w-0">
                          <h4 className={`text-[11.5px] font-bold truncate ${isLight ? "text-slate-900" : "text-white"}`}>
                            {userObj.name} {isCurrent && <span className="text-[8px] uppercase tracking-wider text-[#563d7c] font-bold bg-[#563d7c]/10 border border-[#563d7c]/20 px-1.5 rounded ml-1">You</span>}
                          </h4>
                          <span className="text-[9.5px] text-slate-500 truncate block">{userObj.email}</span>
                          <div className="flex gap-1.5 mt-1.5">
                            <span className={`text-[8px] font-black uppercase px-1.5 rounded ${
                              userObj.role === "admin" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-slate-850 text-slate-500"
                            }`}>
                              {userObj.role}
                            </span>
                            <span className={`text-[8px] font-black uppercase px-1.5 rounded ${
                              userObj.isPremium ? "bg-amber-500/20 text-amber-500 border border-amber-500/30" : "bg-slate-850 text-slate-500"
                            }`}>
                              {userObj.isPremium ? "PRO" : "Free"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end flex-wrap gap-2 mt-4 pt-3 border-t border-slate-205 dark:border-slate-850">
                        <button
                          onClick={() => handleToggleUserPremium(userObj.email)}
                          className="px-2.5 py-1 text-[9px] bg-slate-950 hover:bg-slate-900 text-slate-300 font-bold rounded border border-slate-800 cursor-pointer"
                        >
                          PRO: {userObj.isPremium ? "OFF" : "ON"}
                        </button>
                        <button
                          onClick={() => handleToggleUserRole(userObj.email)}
                          className="px-2.5 py-1 text-[9px] bg-slate-955 hover:bg-slate-900 text-slate-300 font-bold rounded border border-slate-800 cursor-pointer"
                        >
                          {t.promoteBtn}
                        </button>
                        {!userObj.protected && user?.email !== userObj.email && (
                          <button
                            onClick={() => handleDeleteUser(userObj.email)}
                            className="px-2.5 py-1 text-[9px] bg-red-500/10 text-red-505 font-bold rounded border border-red-500/20 transition-colors cursor-pointer"
                          >
                            Delete
                          </button>
                        )}
                        {userObj.protected && (
                          <span className="text-[8px] text-slate-500 italic self-center">Protected</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Live Session activity logs & visual charts */}
          <div className="lg:col-span-4 space-y-6">

            {/* Audit Logs feed */}
            <div className={`p-6 rounded border text-left ${bgCardTheme}`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-350"}`}>
                  {t.statsLogs}
                </h3>
                <span className="w-1.5 h-1.5 rounded-full bg-[#563d7c] animate-pulse" />
              </div>

              <div className="space-y-3 max-h-[280px] overflow-y-auto scrollbar-thin pr-1 text-[11px] font-mono">
                {logs.length === 0 ? (
                  <p className="text-[10px] text-slate-400 text-center py-4">{t.emptyLogs}</p>
                ) : (
                  logs.map((log) => {
                    const colorClass = 
                      log.type === "create" ? "text-[#563d7c] dark:text-[#7d5ab0] font-semibold" : 
                      log.type === "delete" ? "text-red-500 font-semibold" : 
                      log.type === "checkout" ? "text-amber-500 font-semibold" : "text-slate-500";
                    return (
                      <div key={log.id} className={`text-[10px] leading-relaxed border-b pb-2 ${
                        isLight ? "border-slate-100" : "border-slate-850/50"
                      }`}>
                        <div className="flex justify-between text-slate-500 text-[9px]">
                          <span>{log.time}</span>
                          <span className="uppercase text-[8px] tracking-wider">{log.type}</span>
                        </div>
                        <p className={`mt-0.5 text-left ${colorClass}`}>{log.event}</p>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Simulation graphs */}
            <div className={`p-6 rounded border text-left ${bgCardTheme}`}>
              <h3 className={`text-xs font-bold uppercase tracking-wider mb-4 ${isLight ? "text-slate-700" : "text-slate-355"}`}>
                Visitor Growth Analytics
              </h3>
              
              <div className="h-32 flex items-end gap-3.5 pb-2 pt-4">
                {[
                  { label: "Mon", val: "h-[30%]" },
                  { label: "Tue", val: "h-[45%]" },
                  { label: "Wed", val: "h-[70%]" },
                  { label: "Thu", val: "h-[55%]" },
                  { label: "Fri", val: "h-[90%]" },
                  { label: "Sat", val: "h-[40%]" },
                  { label: "Sun", val: "h-[65%]" }
                ].map((bar, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <div className="w-full relative group h-full flex items-end bg-slate-100 dark:bg-slate-900 rounded-t">
                      <div className={`w-full rounded-t bg-[#563d7c] ${bar.val} transition-all duration-700`} />
                    </div>
                    <span className="text-[9px] text-slate-500 font-medium">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Add template modal popup */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative w-full max-w-md p-6 rounded border text-left z-10 ${
                isLight ? "bg-white border-slate-200 text-slate-800 shadow-2xl" : "bg-slate-900 border-slate-850 text-white shadow-2xl"
              }`}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>

              <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
                {t.addNewTemplate}
              </h3>

              <form onSubmit={handleAddTemplate} className="space-y-4 text-left">
                <div>
                  <label className="text-[9px] font-bold uppercase text-slate-500">{t.formName}</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Apex Web3 Landing"
                    className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded mt-1 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-bold uppercase text-slate-500">{t.formCategory}</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded mt-1 text-xs text-white focus:outline-none cursor-pointer"
                    >
                      <option value="Corporate">Corporate</option>
                      <option value="SaaS">SaaS</option>
                      <option value="Shop">Shop</option>
                      <option value="Personal">Personal</option>
                      <option value="Web3">Web3</option>
                      <option value="Restaurant">Restaurant</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] font-bold uppercase text-slate-505">{t.formPrice}</label>
                    <input
                      type="number"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      placeholder="49"
                      className="w-full bg-slate-950 border border-slate-855 px-3 py-2 rounded mt-1 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-bold uppercase text-slate-500">{t.formTags}</label>
                  <input
                    type="text"
                    value={formTags}
                    onChange={(e) => setFormTags(e.target.value)}
                    placeholder="React, Tailwind, Stripe"
                    className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded mt-1 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-bold uppercase text-slate-500">{t.formImage}</label>
                  <input
                    type="url"
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded mt-1 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-bold uppercase text-slate-500">{t.formTier}</label>
                  <div className="flex gap-4 mt-1.5">
                    <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="radio"
                        name="tier"
                        value="free"
                        checked={formTier === "free"}
                        onChange={() => setFormTier("free")}
                        className="cursor-pointer accent-[#563d7c]"
                      />
                      {t.freeTier}
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="radio"
                        name="tier"
                        value="premium"
                        checked={formTier === "premium"}
                        onChange={() => setFormTier("premium")}
                        className="cursor-pointer accent-[#563d7c]"
                      />
                      {t.premiumTier}
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#563d7c] hover:bg-[#453063] text-white font-bold text-[10.5px] uppercase tracking-wider rounded transition-colors mt-4 cursor-pointer"
                >
                  {t.addBtn}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
