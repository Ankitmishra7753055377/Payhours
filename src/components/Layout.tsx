import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { STATIC_PAGES, TOOLS } from '../config/pages';
import { useTheme } from '../context/ThemeContext';
import { Link, useRouter } from '../router';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const staticPageList = [
    STATIC_PAGES.home,
    STATIC_PAGES.about,
    STATIC_PAGES.contact,
    STATIC_PAGES.privacy,
    STATIC_PAGES.terms,
    STATIC_PAGES.disclaimer,
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FB] text-slate-900 dark:bg-[#050507] dark:text-[#F4F5F8] ph-hero-backdrop transition-colors duration-250">
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#050507]/75 backdrop-blur-xl border-b border-slate-200/90 dark:border-white/[0.08] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.8)] print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF] rounded"
          >
            PayHours
          </Link>

          <nav
            aria-label="Calculator tools"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-zinc-300"
          >
            {TOOLS.map((tool) => {
              const isActive = pathname === tool.path;
              return (
                <Link
                  key={tool.path}
                  to={tool.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1.5 transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF] rounded ${
                    isActive
                      ? 'text-[#3080FF] dark:text-[#00D4A1] font-semibold underline underline-offset-8 decoration-2'
                      : 'text-slate-600 dark:text-zinc-300 hover:text-[#3080FF] dark:hover:text-white'
                  }`}
                >
                  {tool.navLabel}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#3080FF]/50 hover:text-[#3080FF] dark:border-white/12 dark:border-t-white/25 dark:bg-gradient-to-b dark:from-[#1A1A24] dark:to-[#111118] dark:text-zinc-100 dark:shadow-[0_6px_18px_-4px_rgba(48,128,255,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:border-[#3080FF]/60 dark:hover:shadow-[0_8px_22px_-4px_rgba(48,128,255,0.55)] text-xs font-semibold transition-all duration-250 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#F99C00]" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#3080FF]" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-w-11 min-h-11 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#3080FF]/50 dark:border-white/12 dark:border-t-white/25 dark:bg-gradient-to-b dark:from-[#1A1A24] dark:to-[#111118] dark:text-zinc-100 dark:shadow-[0_6px_18px_-4px_rgba(48,128,255,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF] transition-all duration-250 shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0D0D12]/95 backdrop-blur-xl px-4 py-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="space-y-4">
              <div>
                <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                  Calculators
                </p>
                <ul className="flex flex-col gap-1">
                  {TOOLS.map((tool) => {
                    const isActive = pathname === tool.path;
                    return (
                      <li key={tool.path}>
                        <Link
                          to={tool.path}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center min-h-11 px-3 rounded-xl text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#3080FF]/12 text-[#3080FF] dark:bg-[#3080FF]/20 dark:text-[#66A3FF] font-semibold'
                              : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          {tool.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-white/10">
                <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                  Pages
                </p>
                <ul className="grid grid-cols-2 gap-1">
                  {staticPageList.map((page) => {
                    const isActive = pathname === page.path;
                    return (
                      <li key={page.path}>
                        <Link
                          to={page.path}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center min-h-11 px-3 rounded-xl text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#3080FF]/12 text-[#3080FF] dark:bg-[#3080FF]/20 dark:text-[#66A3FF] font-semibold'
                              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          {page.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 w-full">
        <div key={pathname} className="ph-page-enter">
          {children}
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#0A0A0E] mt-20 print:hidden transition-colors duration-250">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-8 border-b border-slate-200 dark:border-white/[0.08]">
            <div>
              <Link
                to="/"
                className="text-lg font-bold tracking-tight bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF] rounded"
              >
                PayHours
              </Link>
              <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xs">
                Free work hours and pay calculators for US workers.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Calculators</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {TOOLS.map((tool) => (
                  <li key={tool.path}>
                    <Link
                      to={tool.path}
                      className="inline-flex items-center py-0.5 text-slate-600 dark:text-zinc-400 hover:text-[#3080FF] dark:hover:text-[#00D4A1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF] rounded"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Pages</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {staticPageList.map((page) => (
                  <li key={page.path}>
                    <Link
                      to={page.path}
                      className="inline-flex items-center py-0.5 text-slate-600 dark:text-zinc-400 hover:text-[#3080FF] dark:hover:text-[#00D4A1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF] rounded"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="pt-6 text-sm text-slate-600 dark:text-zinc-500">
            © 2026 PayHours — Free online calculators
          </p>
        </div>
      </footer>
    </div>
  );
}
