import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/lectureData';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
}

export function Navbar({ activeSection, scrollProgress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-black/[0.06]'
          : 'bg-white/60 backdrop-blur-[2px] border-b border-transparent'
      }`}
    >
      <div
        aria-hidden="true"
        className="h-[2px] bg-black transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-5 sm:px-8">
        <a
          href="#top"
          className="font-serif text-3xl tracking-tight text-black whitespace-nowrap shrink-0"
          aria-label="Qaztarih — басты бетке"
        >
          Qaztarih<sup className="ml-0.5 text-sm font-normal">®</sup>
        </a>

        <nav
          aria-label="Дәріс тараулары"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'top' && !activeSection);
            return (
              <a
                key={item.id}
                href={item.href}
                className={`text-sm whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-black' : 'text-[#6F6F6F] hover:text-black'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#idea"
            className="hidden rounded-full bg-black px-6 py-2.5 text-sm text-white transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Дәрісті бастау
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Мәзірді жабу' : 'Мәзірді ашу'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-black transition-colors hover:bg-black/5 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Мобильді мәзір"
          className="border-t border-black/10 bg-white/95 px-6 pb-6 pt-4 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`py-2.5 text-base transition-colors ${
                    isActive ? 'text-black' : 'text-[#6F6F6F]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#quiz"
              onClick={handleLinkClick}
              className="mt-3 inline-flex w-fit rounded-full bg-black px-6 py-2.5 text-sm text-white"
            >
              Дәрісті бастау
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
