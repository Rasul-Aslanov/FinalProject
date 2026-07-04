import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import { GLOBAL_TRANSLATIONS } from './translations';
import Back from "./images/download.jpg";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [invalidFields, setInvalidFields] = useState({ email: false, password: false });
  const { loginUser, lang, designConfig } = useContext(AppContext);
  const t = GLOBAL_TRANSLATIONS[lang]?.login || GLOBAL_TRANSLATIONS.en.login;
  const navigate = useNavigate();

  const isLight = designConfig?.theme === "light";

  const handleSubmit = (e) => {
    e.preventDefault();
    setInvalidFields({ email: false, password: false });
    setError('');

    if (!email || !password) {
      setError(t.fillError);
      setInvalidFields({ email: !email, password: !password });
      return;
    }

    if (password.length < 4) {
      setError(t.passError);
      setInvalidFields({ email: false, password: true });
      return;
    }

    const ADMIN_EMAIL = "admin@gmail.com";
    const ADMIN_PASSWORD = "admin123";
    const isAdminAttempt = email.toLowerCase() === ADMIN_EMAIL;

    if (isAdminAttempt && password !== ADMIN_PASSWORD) {
      setError("Invalid username or password.");
      setInvalidFields({ email: true, password: true });
      return;
    }

    const result = loginUser(email, password);

    if (result && !result.success) {
      setError("Invalid username or password.");
      setInvalidFields({ email: true, password: true });
      return;
    }

    if (result?.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/design");
    }
  };

  const inputBase = `
    w-full rounded-lg px-4 py-3 text-sm focus:outline-none
    bg-[var(--color-theme-bg)]
    text-[var(--color-theme-text)]
    placeholder:text-[var(--color-theme-text-muted)]
    border focus:border-[var(--color-theme-primary)]
  `;

  const emailInputClass = `${inputBase} ${
    invalidFields.email
      ? "border-red-500 focus:border-red-400"
      : "border-[var(--color-theme-border)]"
  }`;

  const passwordInputClass = `${inputBase} ${
    invalidFields.password
      ? "border-red-500 focus:border-red-400"
      : "border-[var(--color-theme-border)]"
  }`;

  return (
    <div
      className="min-h-screen py-20 flex items-center justify-center relative bg-[var(--color-theme-bg)]"
      style={!isLight ? {
        backgroundImage: `linear-gradient(rgba(9, 13, 22, 0.88), rgba(9, 13, 22, 0.96)), url(${Back})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {}}
    >
      {/* Soft glow blobs */}
      <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none bg-[var(--color-theme-primary)]/10" />
      <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none bg-[var(--color-theme-primary-hover)]/10" />

      {/* Card */}
      <div className="w-[90%] max-w-[420px] border backdrop-blur-xl rounded-2xl p-8 md:p-10 shadow-2xl z-10 bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]">

        <div className="text-center mb-8">
          <h2 className="text-2xl font-black tracking-tight text-[var(--color-theme-text)]">{t.title}</h2>
          <p className="text-xs mt-2 text-[var(--color-theme-text-muted)]">{t.desc}</p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-xs text-center font-semibold flex items-center justify-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className={`block text-xs font-bold mb-2 uppercase tracking-wide ${invalidFields.email ? "text-red-500" : "text-[var(--color-theme-text-muted)]"}`}>
              {t.email}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
                setInvalidFields((prev) => ({ ...prev, email: false }));
              }}
              className={emailInputClass}
              placeholder="example@design.com"
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 uppercase tracking-wide ${invalidFields.password ? "text-red-500" : "text-[var(--color-theme-text-muted)]"}`}>
              {t.password}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
                setInvalidFields((prev) => ({ ...prev, password: false }));
              }}
              className={passwordInputClass}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--color-theme-primary)] hover:bg-[var(--color-theme-primary-hover)] text-white font-extrabold py-3.5 rounded-lg text-xs tracking-wider uppercase active:scale-95 mt-2 cursor-pointer hover:scale-[1.02]"
          >
            {t.btn}
          </button>
        </form>

        <div className="mt-8 text-center border-t pt-6 border-[var(--color-theme-border)]">
          <p className="text-xs text-[var(--color-theme-text-muted)]">
            {t.noAccount}{' '}
            <Link to="/signup" className="text-[var(--color-theme-primary)] hover:underline font-extrabold ml-1">
              {t.createOne}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;