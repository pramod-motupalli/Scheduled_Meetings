import { useState } from 'react';
import { ArrowUpRight, Menu, Video, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'docs', label: 'Docs' },
];

export function Header({ activeTab, onSelectTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 pb-2 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-14 items-center justify-between rounded-full border border-white/60 bg-white/70 px-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-gray-900/5 backdrop-blur-md sm:px-6">
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => handleNav('overview')}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-600 text-white">
              <Video className="h-4 w-4" />
            </span>
            <span className="flex items-center gap-1.5 text-sm font-bold tracking-tight text-gray-900 sm:text-base">
              <span>Gatherly</span>
              <span className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-700 ring-1 ring-inset ring-orange-200">
                Huddle
              </span>
            </span>
          </button>

          {/* Center: Clean Nav Links */}
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map(({ id, label }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium focus:outline-none ${
                    isActive
                      ? 'bg-orange-50 font-semibold text-orange-700'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Right: Pill CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://microservice.gahiresync.com/api/docs/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 sm:inline-flex"
            >
              <span>Swagger API</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-full border border-gray-200 p-2 text-gray-700 hover:bg-orange-50 hover:text-orange-700 md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Floating Dropdown */}
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-white/60 bg-white/80 p-3 shadow-lg ring-1 ring-gray-900/5 backdrop-blur-md md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNav(id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                      isActive
                        ? 'bg-orange-50 text-orange-700'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <span>{label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-orange-600" />}
                  </button>
                );
              })}
              <a
                href="https://microservice.gahiresync.com/api/docs/"
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-full bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
              >
                <span>Swagger API</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
