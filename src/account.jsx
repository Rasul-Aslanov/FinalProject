import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import { GLOBAL_TRANSLATIONS } from "./translations";

// ── Countdown helper ─────────────────────────────────────────────
function useCountdown(targetIso) {
  const [remaining, setRemaining] = useState(() => {
    const diff = new Date(targetIso) - Date.now();
    return diff > 0 ? diff : 0;
  });

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => {
      const diff = new Date(targetIso) - Date.now();
      setRemaining(diff > 0 ? diff : 0);
    }, 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  return { minutes, seconds, done: remaining <= 0 };
}

// ── Single order row ─────────────────────────────────────────────
function OrderRow({ order, isLight }) {
  const { minutes, seconds, done } = useCountdown(order.deliveryAt);

  return (
    <div className="rounded border p-4 space-y-4 text-left bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text)]">
      {/* Order header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)]">
            Order · {new Date(order.purchasedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
          </p>
          <p className="text-xs font-black mt-1 text-[var(--color-theme-primary)]">
            ${order.total.toFixed(2)} · {order.items.length} template{order.items.length !== 1 ? "s" : ""}
          </p>
          {order.userEmail && (
            <p className="text-[9px] text-[var(--color-theme-text-muted)] mt-0.5">Owner: {order.userEmail}</p>
          )}
        </div>
        {/* Delivery status badge */}
        {done ? (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-650 dark:text-emerald-400 text-[10px] font-bold">
            Delivered
          </span>
        ) : (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-605 dark:text-amber-400 text-[10px] font-bold">
            Pending: {minutes}m {seconds}s
          </span>
        )}
      </div>

      {/* Item list */}
      <div className="border-t border-[var(--color-theme-border)] pt-3 space-y-2">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-6 rounded overflow-hidden bg-[var(--color-theme-bg)] border border-[var(--color-theme-border)]/50 shrink-0">
                {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
              </div>
              <span className="text-xs font-semibold truncate max-w-[180px] text-[var(--color-theme-text)]">{item.name}</span>
            </div>
            <span className="text-xs font-bold shrink-0 text-[var(--color-theme-text-muted)]">${item.price}</span>
          </div>
        ))}
      </div>

      {/* Delivery note */}
      {!done && (
        <div className="flex items-start gap-2 text-[10px] text-[var(--color-theme-text-muted)] bg-[var(--color-theme-bg)] px-3 py-2.5 rounded border border-[var(--color-theme-border)]">
          <span className="text-left">
            Template will be sent to your account within <strong className="text-amber-600 font-bold">{minutes > 0 ? `${minutes} min ${seconds} sec` : `${seconds} sec`}</strong>
          </span>
        </div>
      )}
      {done && (
        <div className="flex items-center gap-2 text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-3 py-2.5 rounded text-left">
          <span>Template has been sent to your account — check your inbox!</span>
        </div>
      )}
    </div>
  );
}

// ── Orders Section component ─────────────────────────────────────
function OrdersSection({ user, isLight, cardClass, textTheme }) {
  const { orders } = useContext(AppContext);
  const t = GLOBAL_TRANSLATIONS.en.account;
  
  // Visibility Leak Resolution:
  // Admin bypasses restriction to view all orders.
  // Normal users only view orders matching their active userEmail, filtering out legacy anonymous orders.
  const isAdmin = user?.role === "admin";
  const myOrders = isAdmin 
    ? orders 
    : orders.filter((o) => o.userEmail === user?.email);

  return (
    <div className="space-y-6">

      {/* Active delivery account info banner */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded border bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text)]">
        <div className="w-10 h-10 rounded bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 flex items-center justify-center shrink-0 text-[var(--color-theme-primary)]">
          📧
        </div>
        <div className="flex-1 min-w-0 text-left">
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)]">Delivery Account</p>
          <p className="text-xs font-black truncate text-[var(--color-theme-text)]">{user?.email}</p>
          <p className="text-[10px] text-[var(--color-theme-text-muted)] mt-0.5">Purchased templates will be compiled and delivered here.</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-605 dark:text-emerald-400 text-[9px] font-bold uppercase tracking-wide shrink-0 self-start sm:self-center">
          Active
        </div>
      </div>

      {/* Order history */}
      <div className="text-left">
        <h2 className="text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2 text-[var(--color-theme-text)]">
          📝 Purchase History
          {myOrders.length > 0 && (
            <span className="px-2 py-0.5 rounded bg-[var(--color-theme-primary)]/15 border border-[var(--color-theme-primary)]/20 text-[var(--color-theme-primary)] text-[9px] font-bold">
              {myOrders.length}
            </span>
          )}
          {isAdmin && (
            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/20 text-amber-505 text-[9px] font-bold uppercase tracking-wider">
              Admin View (All Orders)
            </span>
          )}
        </h2>

        {myOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 rounded border border-dashed text-center border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)]">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-theme-text-muted)]">No purchases yet</p>
            <p className="text-[10px] mt-1 text-[var(--color-theme-text-muted)] opacity-80">Your layout purchase details will be visible here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myOrders.map((order) => (
              <OrderRow key={order.id} order={order} isLight={isLight} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Account() {
  const { user, setUser, togglePremium, designConfig, lang } = useContext(AppContext);
  const [name, setName] = useState(user?.name || "");
  const [photoPreview, setPhotoPreview] = useState(user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80");
  
  // Payment Form States
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholder, setCardholder] = useState(user?.name || "");
  const [billingZip, setBillingZip] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");

  const isLight = designConfig?.theme === "light";
  const isPremium = user?.isPremium || false;

  // Global translation dict
  const t = GLOBAL_TRANSLATIONS[lang]?.account || GLOBAL_TRANSLATIONS.en.account;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setPhotoPreview(base64);
        setUser((prev) => {
          if (!prev) return null;
          return { ...prev, avatar: base64 };
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateName = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setUser((prev) => {
      if (!prev) return null;
      return { ...prev, name: name };
    });
  };

  const handlePurchase = (e) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvv || !cardholder || !billingZip) {
      setError("Please fill in all credit card payment fields.");
      return;
    }
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setUser((prev) => {
        if (!prev) return null;
        return { ...prev, isPremium: true };
      });
      setShowSuccess(true);
    }, 1800);
  };

  const containerClass = "min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[var(--color-theme-bg)] text-[var(--color-theme-text)] transition-colors duration-500";

  const cardClass = "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] rounded p-6 md:p-8";

  const textTheme = "text-[var(--color-theme-text)]";

  return (
    <div className={containerClass}>
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="inline-block text-[9px] font-bold uppercase tracking-wider px-3 py-1 bg-[var(--color-theme-primary)]/10 text-[var(--color-theme-primary)] border border-[var(--color-theme-primary)]/20 rounded">
            {t.status}
          </span>
          <h1 className="text-3xl font-black tracking-tight text-[var(--color-theme-text)]">
            {t.title}
          </h1>
          <p className="text-xs text-[var(--color-theme-text-muted)] max-w-xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Profile Card details & Photo uploads */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Avatar and Info fields */}
          <div className={`${cardClass} md:col-span-5 flex flex-col items-center text-center space-y-6`}>
            
            <div className="relative">
              <div className={`w-28 h-28 rounded-full overflow-hidden border-2 transition-all relative ${
                isPremium ? "border-amber-500" : "border-[var(--color-theme-border)]"
              }`}>
                <img src={photoPreview} alt="User profile" className="w-full h-full object-cover" />
              </div>
              {isPremium && (
                <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-lg">👑</span>
              )}
            </div>

            <div className="w-full space-y-3">
              <label className="block text-[9px] font-bold text-[var(--color-theme-text-muted)] uppercase tracking-wider">
                {t.changePhoto}
              </label>
              <div className="flex justify-center">
                <label className="cursor-pointer px-4 py-2 bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] text-[var(--color-theme-text)] hover:text-[var(--color-theme-primary)] text-[10px] font-bold uppercase tracking-wider rounded transition-colors">
                  Browse file
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              </div>
              <p className="text-[9px] text-[var(--color-theme-text-muted)] leading-normal">{t.uploadHelp}</p>
            </div>

            <div className="w-full border-t border-[var(--color-theme-border)] pt-6 space-y-4">
              <form onSubmit={handleUpdateName} className="space-y-4">
                <div className="text-left">
                  <label className="block text-[9px] font-bold text-[var(--color-theme-text-muted)] uppercase tracking-wider mb-2">{t.fullName}</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded text-xs border focus:outline-none bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] focus:border-[var(--color-theme-primary)]"
                  />
                </div>
                <button type="submit" className="w-full py-3 bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-bold text-[10px] uppercase tracking-wider rounded transition-colors cursor-pointer">
                  Save Details
                </button>
              </form>

              <div className="text-left p-3.5 bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] rounded flex items-center justify-between">
                <div>
                  <span className="block text-[8px] uppercase text-[var(--color-theme-text-muted)] font-extrabold">{t.status}</span>
                  <span className="text-[11px] font-bold text-[var(--color-theme-text)] mt-0.5 block">
                    {isPremium ? t.premiumStatus : t.freeStatus}
                  </span>
                </div>
                <span className={`text-xs font-bold ${isPremium ? "text-amber-500" : "text-[var(--color-theme-text-muted)]"}`}>
                  {isPremium ? "Pro" : "Free"}
                </span>
              </div>
            </div>

          </div>

          {/* Upgrade payment details */}
          <div className={`${cardClass} md:col-span-7 space-y-6 text-left`}>
            {isPremium ? (
              <div className="p-8 text-center space-y-4 bg-[var(--color-theme-surface)] rounded">
                <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 text-amber-505 rounded-full flex items-center justify-center mx-auto text-2xl">
                  👑
                </div>
                <h3 className={`text-xl font-extrabold ${textTheme}`}>{t.premiumStatus}</h3>
                <p className="text-xs text-[var(--color-theme-text-muted)] max-w-sm mx-auto leading-relaxed">
                  {t.successDesc}
                </p>
                
                {/* Simulated sandbox reset */}
                <div className="pt-6 border-t border-[var(--color-theme-border)]">
                  <span className="block text-[8px] uppercase text-[var(--color-theme-text-muted)] font-extrabold mb-2">{t.simulatedLabel}</span>
                  <button onClick={togglePremium} className="px-4 py-2 bg-[var(--color-theme-bg)] text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)] border border-[var(--color-theme-border)] text-[9px] font-bold uppercase tracking-wider rounded transition-colors cursor-pointer">
                    Demote to Free Account
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePurchase} className="space-y-5">
                <h3 className={`text-xs font-bold uppercase tracking-wider ${textTheme} border-b border-[var(--color-theme-border)] pb-3`}>
                  💳 {t.upgradeSection}
                </h3>

                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-xs text-center font-medium">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-[9px] font-bold text-[var(--color-theme-text-muted)] uppercase mb-2">{t.cardNumber}</label>
                    <input
                      type="text"
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-4 py-3 rounded text-xs border focus:outline-none bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] focus:border-[var(--color-theme-primary)]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-bold text-[var(--color-theme-text-muted)] uppercase mb-2">{t.expiry}</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full px-4 py-3 rounded text-xs border focus:outline-none bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] focus:border-[var(--color-theme-primary)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-[var(--color-theme-text-muted)] uppercase mb-2">{t.cvv}</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full px-4 py-3 rounded text-xs border focus:outline-none bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] focus:border-[var(--color-theme-primary)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <label className="block text-[9px] font-bold text-[var(--color-theme-text-muted)] uppercase mb-2">{t.cardholder}</label>
                      <input
                        type="text"
                        placeholder="CARDHOLDER NAME"
                        value={cardholder}
                        onChange={(e) => setCardholder(e.target.value)}
                        className="w-full px-4 py-3 rounded text-xs border focus:outline-none bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] focus:border-[var(--color-theme-primary)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-[var(--color-theme-text-muted)] uppercase mb-2">{t.billingZip}</label>
                      <input
                        type="text"
                        placeholder="94103"
                        value={billingZip}
                        onChange={(e) => setBillingZip(e.target.value)}
                        className="w-full px-4 py-3 rounded text-xs border focus:outline-none bg-[var(--color-theme-bg)] border-[var(--color-theme-border)] text-[var(--color-theme-text)] focus:border-[var(--color-theme-primary)]"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-slate-955 font-bold text-[10px] uppercase tracking-wider rounded flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {loading ? (
                    t.submitting
                  ) : (
                    t.buyBtn
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Delivery Account & Purchase History */}
        <OrdersSection user={user} isLight={isLight} cardClass={cardClass} textTheme={textTheme} />

      </div>

      {/* Payment success modal overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-slate-955/80 flex items-center justify-center z-50 p-4">
          <div className="w-[90%] max-w-[420px] bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] rounded p-8 text-center space-y-4 shadow-2xl relative overflow-hidden text-[var(--color-theme-text)]">
            <div className="w-14 h-14 bg-amber-500/15 border border-amber-500/35 text-amber-500 rounded-full flex items-center justify-center mx-auto text-3xl">
              🎉
            </div>
            
            <h4 className="text-xl font-extrabold tracking-tight text-[var(--color-theme-text)]">{t.purchasedSuccess}</h4>
            <p className="text-[var(--color-theme-text-muted)] text-xs leading-relaxed">{t.successDesc}</p>
            
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full py-3 bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-bold text-[10px] uppercase tracking-wider rounded mt-4 relative z-10 cursor-pointer transition-colors"
            >
              {t.closeBtn}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
