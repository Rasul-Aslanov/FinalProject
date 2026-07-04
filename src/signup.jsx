import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import { GLOBAL_TRANSLATIONS } from './translations';
import Back from "./images/download.jpg";

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { registerUser, lang, designConfig } = useContext(AppContext);
  const t = GLOBAL_TRANSLATIONS[lang]?.signup || GLOBAL_TRANSLATIONS.en.signup;
  const navigate = useNavigate();

  const isLight = designConfig?.theme === "light";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters long');
      return;
    }
    const result = registerUser(email, password, name);
    if (result && !result.success) {
      if (result.reason === "email_exists") {
        setError("Email address is already in use.");
      } else {
        setError("Registration failed. Please try again.");
      }
      return;
    }
    navigate('/design');
  };

  const inputClass = `
    w-full rounded-lg px-4 py-3 text-sm focus:outline-none
    bg-[var(--color-theme-bg)]
    text-[var(--color-theme-text)]
    placeholder:text-[var(--color-theme-text-muted)]
    border border-[var(--color-theme-border)]
    focus:border-[var(--color-theme-primary)]
  `;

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

        {error && (
          <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs text-center font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold mb-2 uppercase tracking-wide text-[var(--color-theme-text-muted)]">
              {t.name}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              className={inputClass}
              placeholder="Alex Carter"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-2 uppercase tracking-wide text-[var(--color-theme-text-muted)]">
              {t.email}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              className={inputClass}
              placeholder="example@design.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-2 uppercase tracking-wide text-[var(--color-theme-text-muted)]">
              {t.password}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              className={inputClass}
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
            {t.alreadyHave}{' '}
            <Link to="/login" className="text-[var(--color-theme-primary)] hover:underline font-extrabold ml-1">
              {t.loginHere}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
