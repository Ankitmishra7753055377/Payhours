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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#090D16] dark:text-slate-100 transition-colors duration-200">
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0D1320]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-[#1D4ED8] dark:text-blue-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
          >
            PayHours
          </Link>

          <nav
            aria-label="Calculator tools"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {TOOLS.map((tool) => {
              const isActive = pathname === tool.path;
              return (
                <Link
                  key={tool.path}
                  to={tool.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded ${
                    isActive
                      ? 'text-[#1D4ED8] dark:text-blue-400 font-semibold underline underline-offset-8 decoration-2'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tool.navLabel}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:border-slate-600 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-w-11 min-h-11 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition-colors duration-150 shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1320] px-4 py-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="space-y-4">
              <div>
                <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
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
                          className={`flex items-center min-h-11 px-3 rounded-lg text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-blue-500/15 dark:text-blue-300 font-semibold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          {tool.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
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
                          className={`flex items-center min-h-11 px-3 rounded-lg text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-blue-500/15 dark:text-blue-300 font-semibold'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/70'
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

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1320] mt-16 print:hidden transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div>
              <Link
                to="/"
                className="text-lg font-bold tracking-tight text-[#1D4ED8] dark:text-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
              >
                PayHours
              </Link>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
                Free work hours and pay calculators for US workers.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Calculators
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {TOOLS.map((tool) => (
                  <li key={tool.path}>
                    <Link
                      to={tool.path}
                      className="inline-flex items-center py-0.5 text-slate-600 dark:text-slate-400 hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Pages</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {staticPageList.map((page) => (
                  <li key={page.path}>
                    <Link
                      to={page.path}
                      className="inline-flex items-center py-0.5 text-slate-600 dark:text-slate-400 hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="pt-6 text-sm text-slate-600 dark:text-slate-400">
            © 2026 PayHours — Free online calculators
          </p>
        </div>
      </footer>
    </div>
  );
}
