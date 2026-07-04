import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function Footer() {
  const { designConfig } = useContext(AppContext);

  return (
    <footer className="bg-[var(--color-theme-surface)] border-t border-[var(--color-theme-border)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">

          {/* Brand Copyright */}
          <div>
            <span className="text-lg font-black tracking-tight">
              <span className="text-[var(--color-theme-text)]">Colorlib</span>
              <span className="text-[var(--color-theme-primary)]">Pro</span>
            </span>
            <p className="text-xs text-[var(--color-theme-text-muted)] mt-2">
              Copyright &copy; {new Date().getFullYear()} ColorlibPro. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex justify-center space-x-6 text-xs uppercase tracking-wider font-bold">
            <Link to="/" className="text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-primary)]">
              Home
            </Link>
            <Link to="/docs" className="text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-primary)]">
              Docs
            </Link>
            <Link to="/structures" className="text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-primary)]">
              Structures
            </Link>
          </div>

          {/* External link */}
          <div className="flex justify-center md:justify-end space-x-4 text-xs font-bold">
            <a
              href="https://colorlib.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-primary)]"
            >
              Colorlib.com
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer