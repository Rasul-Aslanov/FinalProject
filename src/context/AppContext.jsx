import React, { createContext, useState, useEffect, useMemo } from "react";
import PixelCraftImg from "../images/web_design_hero.png";
import ApexSaasImg from "../images/saas_landing.png";
import NovaEComImg from "../images/ecommerce_shop.png";
import ElysianBlogImg from "../images/blog_studio.png";
import VortexCryptoImg from "../images/crypto_dashboard.png";
import GourmetBistroImg from "../images/bistro_menu.png";

export const AppContext = createContext();

const DEFAULT_THEME = {
  palette: "cyan", // cyan, purple, amber, emerald
  structure: "grid", // grid, list
  iconStyle: "outline", // outline, solid
  theme: "light", // dark, light
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("designer_user");
    if (saved) {
      const parsed = JSON.parse(saved);
      const emailLower = parsed.email?.toLowerCase();
      if (emailLower === "guest@gmail.com" || emailLower === "guest@design.com") {
        return null;
      }
      return parsed;
    }
    return null;
  });

  const [designConfig, setDesignConfig] = useState(() => {
    const savedUser = localStorage.getItem("designer_user");
    const registered = localStorage.getItem("designer_registered_users");
    const usersList = registered ? JSON.parse(registered) : [];

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      const userRecord = usersList.find(
        (u) => u.email.toLowerCase() === parsedUser.email.toLowerCase()
      );
      if (userRecord && userRecord.designConfig) {
        return userRecord.designConfig;
      }
    }

    // Check if there is a guest saved config
    const savedConfig = localStorage.getItem("designer_config");
    if (savedConfig) {
      return JSON.parse(savedConfig);
    }

    // Default to admin theme
    const adminRecord = usersList.find(
      (u) => u.email.toLowerCase() === "admin@gmail.com"
    );
    return adminRecord?.designConfig || DEFAULT_THEME;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("designer_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("designer_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("designer_orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [lang, setLang] = useState(() => {
    return localStorage.getItem("designer_lang") || "en";
  });

  // Global registry of all users who have logged in — synced to localStorage
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem("designer_registered_users");
    let users = [];
    if (saved) {
      users = JSON.parse(saved).filter(
        (u) =>
          u.email.toLowerCase() !== "guest@gmail.com" &&
          u.email.toLowerCase() !== "guest@design.com"
      );
    } else {
      // Pre-seed admin account
      users = [
        {
          email: "admin@gmail.com",
          name: "Admin",
          role: "admin",
          isPremium: true,
          avatar: null,
          joinedAt: new Date().toISOString(),
          protected: true,
          designConfig: DEFAULT_THEME,
        }
      ];
    }
    // Ensure admin user has designConfig
    const adminIndex = users.findIndex((u) => u.email.toLowerCase() === "admin@gmail.com");
    if (adminIndex > -1 && !users[adminIndex].designConfig) {
      users[adminIndex].designConfig = DEFAULT_THEME;
    }
    return users;
  });

  const [templates, setTemplates] = useState(() => {
    const saved = localStorage.getItem("designer_templates");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "model-1",
        name: "PixelCraft Agency",
        desc: "A sleek, agency-focused creative portfolio template.",
        category: "Corporate",
        price: 49,
        rating: 4.9,
        tags: ["React", "Tailwind", "Motion"],
        image: PixelCraftImg,
        tier: "free",
      },
      {
        id: "model-2",
        name: "Apex SaaS Landing",
        desc: "High-converting product landing page for startup apps.",
        category: "SaaS",
        price: 59,
        rating: 4.8,
        tags: ["NextJS", "Analytics", "SEO"],
        image: ApexSaasImg,
        tier: "free",
      },
      {
        id: "model-3",
        name: "Nova E-Commerce Pro",
        desc: "Stunning store layout with responsive search filters.",
        category: "Shop",
        price: 79,
        rating: 4.7,
        tags: ["Stripe", "Dashboard", "Cart"],
        image: NovaEComImg,
        tier: "premium",
      },
      {
        id: "model-4",
        name: "Elysian Blog Studio",
        desc: "Clean markdown blog design for writers and publishers.",
        category: "Personal",
        price: 29,
        rating: 4.9,
        tags: ["MDX", "Clean", "Light/Dark"],
        image: ElysianBlogImg,
        tier: "free",
      },
      {
        id: "model-5",
        name: "Vortex Crypto Portal",
        desc: "Live charts and portfolio dashboard template layout.",
        category: "Web3",
        price: 99,
        rating: 4.6,
        tags: ["Dapp", "Web3", "Gradients"],
        image: VortexCryptoImg,
        tier: "premium",
      },
      {
        id: "model-6",
        name: "Gourmet Bistro App",
        desc: "Interactive restaurant booking and digital menu layout.",
        category: "Restaurant",
        price: 39,
        rating: 4.8,
        tags: ["Reservation", "Menu", "Visuals"],
        image: GourmetBistroImg,
        tier: "premium",
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("designer_templates", JSON.stringify(templates));
  }, [templates]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("designer_user", JSON.stringify(user));
      // Always sync the logged-in user's latest data into registeredUsers
      setRegisteredUsers((prev) =>
        prev.some((u) => u.email === user.email)
          ? prev.map((u) =>
              u.email === user.email
                ? { ...u, name: user.name, avatar: user.avatar, isPremium: user.isPremium, role: user.role || u.role }
                : u
            )
          : prev
      );
    } else {
      localStorage.removeItem("designer_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("designer_registered_users", JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem("designer_lang", lang);
  }, [lang]);

  useEffect(() => {
    if (user) {
      const userRecord = registeredUsers.find(
        (u) => u.email.toLowerCase() === user.email.toLowerCase()
      );
      if (userRecord && userRecord.designConfig) {
        setDesignConfig((curr) => {
          if (JSON.stringify(curr) === JSON.stringify(userRecord.designConfig)) {
            return curr;
          }
          return userRecord.designConfig;
        });
      } else {
        const adminRecord = registeredUsers.find(
          (u) => u.email.toLowerCase() === "admin@gmail.com"
        );
        const adminTheme = adminRecord?.designConfig || DEFAULT_THEME;
        setDesignConfig(adminTheme);
        setRegisteredUsers((prev) =>
          prev.map((u) =>
            u.email.toLowerCase() === user.email.toLowerCase()
              ? { ...u, designConfig: adminTheme }
              : u
          )
        );
      }
    } else {
      const adminRecord = registeredUsers.find(
        (u) => u.email.toLowerCase() === "admin@gmail.com"
      );
      const adminTheme = adminRecord?.designConfig || DEFAULT_THEME;
      setDesignConfig(adminTheme);
    }
  }, [user]);

  const activeDesignConfig = useMemo(() => {
    return designConfig;
  }, [designConfig]);

  useEffect(() => {
    localStorage.setItem("designer_config", JSON.stringify(designConfig));
  }, [designConfig]);

  useEffect(() => {
    const isDark = activeDesignConfig?.theme === "dark";
    const palette = activeDesignConfig?.palette || "cyan";

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const palettes = {
      cyan: {
        light: { bg: "rgb(255, 219, 253)", surface: "rgb(201, 190, 255)", primary: "rgb(99, 103, 255)", hover: "rgb(132, 148, 255)", text: "#1e1b4b", textMuted: "#4338ca", border: "rgba(99, 103, 255, 0.2)" },
        dark: { bg: "rgb(8, 6, 22)", surface: "rgb(26, 25, 83)", primary: "rgb(47, 47, 228)", hover: "rgb(22, 46, 147)", text: "#f8fafc", textMuted: "#94a3b8", border: "rgba(47, 47, 228, 0.3)" }
      },
      purple: {
        light: { bg: "rgb(243, 149, 57)", surface: "rgb(214, 135, 98)", primary: "rgb(133, 86, 156)", hover: "rgb(158, 104, 141)", text: "#1a0a2e", textMuted: "#2d1040", border: "rgba(185, 121, 123, 0.35)" },
        dark: { bg: "#0D1164", surface: "#640D5F", primary: "#EA2264", hover: "#F78D60", text: "#f8fafc", textMuted: "#ffd8c4", border: "rgba(234, 34, 100, 0.35)" }
      },
      amber: {
        light: { bg: "rgb(240, 255, 194)", surface: "rgb(234, 230, 188)", primary: "rgb(40, 57, 108)", hover: "rgb(181, 225, 139)", text: "#0f172a", textMuted: "#334155", border: "rgba(40, 57, 108, 0.2)" },
        dark: { bg: "rgb(48, 56, 45)", surface: "rgb(98, 129, 65)", primary: "rgb(205, 180, 138)", hover: "rgb(139, 174, 102)", text: "#f8fafc", textMuted: "#c8b89a", border: "rgba(205, 180, 138, 0.35)" }
      },
      emerald: {
        light: { bg: "rgb(240, 233, 182)", surface: "rgb(172, 207, 163)", primary: "rgb(116, 69, 119)", hover: "rgb(132, 197, 177)", text: "#2e1f30", textMuted: "#503954", border: "rgba(116, 69, 119, 0.2)" },
        dark: { bg: "rgb(8, 6, 22)", surface: "rgb(144, 30, 62)", primary: "rgb(155, 192, 156)", hover: "rgb(220, 37, 37)", text: "#f8fafc", textMuted: "#94a3b8", border: "rgba(155, 192, 156, 0.3)" }
      }
    };

    const current = palettes[palette]?.[isDark ? "dark" : "light"] || palettes.cyan.light;
    const root = document.documentElement;

    root.style.setProperty("--color-theme-bg", current.bg);
    root.style.setProperty("--color-theme-surface", current.surface);
    root.style.setProperty("--color-theme-primary", current.primary);
    root.style.setProperty("--color-theme-primary-hover", current.hover);
    root.style.setProperty("--color-theme-text", current.text);
    root.style.setProperty("--color-theme-text-muted", current.textMuted);
    root.style.setProperty("--color-theme-border", current.border);
  }, [activeDesignConfig]);

  useEffect(() => {
    localStorage.setItem("designer_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("designer_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("designer_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "designer_config" && e.newValue) {
        const parsed = JSON.parse(e.newValue);
        setDesignConfig(parsed);
      }
      if (e.key === "designer_user") {
        setUser(e.newValue ? JSON.parse(e.newValue) : null);
      }
      if (e.key === "designer_cart" && e.newValue) {
        setCart(JSON.parse(e.newValue));
      }
      if (e.key === "designer_favorites" && e.newValue) {
        setFavorites(JSON.parse(e.newValue));
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Hardcoded admin credentials — only these logins get role: "admin"
  const ADMIN_CREDENTIALS = [
    { email: "admin@gmail.com", password: "admin123", name: "Admin" },
  ];

  const loginUser = (email, password) => {
    // ── Admin check ───────────────────────────────────────────────────
    const adminMatch = ADMIN_CREDENTIALS.find(
      (cred) => cred.email.toLowerCase() === email.toLowerCase() && cred.password === password
    );

    if (adminMatch) {
      const existingAdminRecord = registeredUsers.find((u) => u.email.toLowerCase() === adminMatch.email.toLowerCase());
      setUser({
        email: adminMatch.email,
        name: adminMatch.name,
        isPremium: true,
        role: "admin",
        avatar: existingAdminRecord?.avatar || null,
      });
      return { success: true, role: "admin" };
    }

    // If email matches admin but password is wrong — reject immediately
    if (ADMIN_CREDENTIALS.some((c) => c.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, reason: "invalid_credentials" };
    }

    // ── Regular user ─────────────────────────────────────────────────
    const existingRecord = registeredUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());

    // If user is already registered, validate their password
    if (existingRecord) {
      if (existingRecord.password && existingRecord.password !== password) {
        // Password doesn't match
        return { success: false, reason: "invalid_credentials" };
      }

      // Password matches (or no password stored yet — legacy accounts)
      const loggedInUser = {
        email: existingRecord.email,
        name: existingRecord.name,
        isPremium: existingRecord.isPremium,
        role: existingRecord.role || "user",
        avatar: existingRecord.avatar || null,
      };
      setUser(loggedInUser);

      // Store password if it wasn't stored before
      if (!existingRecord.password) {
        setRegisteredUsers((prev) =>
          prev.map((u) =>
            u.email.toLowerCase() === email.toLowerCase()
              ? { ...u, password }
              : u
          )
        );
      }

      return { success: true, role: loggedInUser.role };
    }

    // If email doesn't exist, reject login
    return { success: false, reason: "invalid_credentials" };
  };

  const registerUser = (email, password, displayName = null) => {
    const emailLower = email.toLowerCase();

    // Check if email already exists
    const emailExists = registeredUsers.some((u) => u.email.toLowerCase() === emailLower) ||
                        ADMIN_CREDENTIALS.some((c) => c.email.toLowerCase() === emailLower);

    if (emailExists) {
      return { success: false, reason: "email_exists" };
    }

    const name = displayName || (email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1));
    const newUser = {
      email,
      name,
      role: "user",
      isPremium: false,
      password,
      avatar: null,
      joinedAt: new Date().toISOString(),
      protected: false,
      designConfig: registeredUsers.find((u) => u.email.toLowerCase() === "admin@gmail.com")?.designConfig || DEFAULT_THEME,
    };

    setRegisteredUsers((prev) => [...prev, newUser]);

    setUser({
      email: newUser.email,
      name: newUser.name,
      isPremium: newUser.isPremium,
      role: newUser.role,
      avatar: newUser.avatar,
    });

    return { success: true, role: "user" };
  };

  const logoutUser = () => {
    setUser(null);
    setCart([]);
    setFavorites([]);
  };

  const addOrder = (items) => {
    const newOrder = {
      id: `order-${Date.now()}`,
      userEmail: user?.email || "anonymous",
      items,
      total: items.reduce((s, i) => s + (i.price || 0), 0),
      purchasedAt: new Date().toISOString(),
      // Delivery simulated at 5–10 minutes after purchase
      deliveryAt: new Date(Date.now() + (5 + Math.random() * 5) * 60 * 1000).toISOString(),
      status: "processing", // processing → delivered
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const removeRegisteredUser = (email) => {
    setRegisteredUsers((prev) => prev.filter((u) => u.email !== email));
  };

  const togglePremium = () => {
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        isPremium: !prev.isPremium,
      };
    });
  };

  const toggleAdmin = () => {
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        isPremium: prev.role === "admin" ? prev.isPremium : true,
        role: prev.role === "admin" ? "user" : "admin",
      };
    });
  };

  const updateDesignConfig = (config) => {
    setDesignConfig((prev) => {
      const next = { ...prev, ...config };
      if (user) {
        setRegisteredUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.email.toLowerCase() === user.email.toLowerCase()
              ? { ...u, designConfig: next }
              : u
          )
        );
      }
      return next;
    });
  };

  const toggleTheme = () => {
    setDesignConfig((prev) => {
      const next = {
        ...prev,
        theme: prev.theme === "light" ? "dark" : "light",
      };
      if (user) {
        setRegisteredUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.email.toLowerCase() === user.email.toLowerCase()
              ? { ...u, designConfig: next }
              : u
          )
        );
      }
      return next;
    });
  };

  const addToCart = (model) => {
    setCart((prev) => {
      if (prev.some((item) => item.id === model.id)) return prev;
      return [...prev, model];
    });
  };

  const removeFromCart = (modelId) => {
    setCart((prev) => prev.filter((item) => item.id !== modelId));
  };

  const toggleFavorite = (model) => {
    setFavorites((prev) => {
      if (prev.some((item) => item.id === model.id)) {
        return prev.filter((item) => item.id !== model.id);
      }
      return [...prev, model];
    });
  };

  const addTemplate = (newTemplate) => {
    setTemplates((prev) => [...prev, newTemplate]);
  };

  const deleteTemplate = (id) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTemplateTier = (id) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, tier: t.tier === "premium" ? "free" : "premium" } : t))
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        designConfig: activeDesignConfig,
        cart,
        favorites,
        lang,
        setLang,
        loginUser,
        registerUser,
        logoutUser,
        togglePremium,
        toggleAdmin,
        updateDesignConfig,
        toggleTheme,
        addToCart,
        removeFromCart,
        toggleFavorite,
        templates,
        setTemplates,
        addTemplate,
        deleteTemplate,
        toggleTemplateTier,
        registeredUsers,
        setRegisteredUsers,
        removeRegisteredUser,
        orders,
        addOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
