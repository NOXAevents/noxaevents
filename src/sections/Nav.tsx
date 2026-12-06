import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { pageFromSlug, pagePath, useLang, useT, type Lang, type PageKey } from '../i18n';
import LogoMark from '../components/LogoMark';

const MENU: PageKey[] = ['offers', 'services', 'gallery', 'about', 'contact'];

function LangSwitch({ className = '' }: { className?: string }) {
  const lang = useLang();
  const t = useT();
  const location = useLocation();
  const navigate = useNavigate();

  /** Switch language but stay on the same page. */
  const switchLang = (target: Lang) => {
    if (target === lang) return;
    const slug = decodeURIComponent(location.pathname.split('/')[2] ?? '');
    const key = pageFromSlug(lang, slug) ?? 'home';
    navigate(pagePath(target, key));
  };

  return (
    <div className={`flex items-center gap-1 text-[11px] tracking-wide-2 border border-[#faf6f0]/20 px-2 py-1 ${className}`} aria-label={t.common.langLabel}>
      {(['sk', 'en'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => switchLang(l)}
          aria-pressed={lang === l}
          className={`px-2 py-0.5 uppercase transition-colors ${
            lang === l ? 'bg-[#ffc2e8] text-[#010f50] font-semibold' : 'text-[#faf6f0]/60 hover:text-[#ffc2e8]'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const lang = useLang();
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on every route change (navigation, language
  // switch, back/forward) — adjusting state during render, not in an effect.
  const [lastPath, setLastPath] = useState(location.pathname);
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setOpen(false);
  }

  // While the overlay is open: lock page scroll, focus the first link,
  // close on Escape and return focus to the burger button.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    overlayRef.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        open
          ? 'bg-[#000a38] py-4'
          : scrolled
            ? 'bg-[#010f50]/90 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between gap-6">
        <nav className="hidden md:flex items-center gap-9" aria-label={t.common.navLabel}>
          {MENU.map((key) => (
            <NavLink
              key={key}
              to={pagePath(lang, key)}
              className={({ isActive }) =>
                `link-sweep text-[11px] uppercase tracking-wide-2 transition-colors ${
                  isActive ? 'text-[#ffc2e8]' : 'text-[#faf6f0]/75 hover:text-[#ffc2e8]'
                }`
              }
            >
              {t.nav[key]}
            </NavLink>
          ))}
          <LangSwitch />
        </nav>

        {/* mobile: lang switch + burger */}
        <div className="flex md:hidden items-center gap-4">
          <LangSwitch />
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen(!open)}
            className="flex flex-col gap-1.5 p-2"
            aria-label={open ? t.common.close : t.common.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className={`block h-px w-7 bg-[#faf6f0] transition-transform ${open ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
            <span className={`block h-px w-7 bg-[#faf6f0] transition-transform ${open ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
          </button>
        </div>

        <Link to={pagePath(lang, 'home')} className="flex items-center md:ml-auto" aria-label={`NOXA Events — ${t.nav.home}`}>
          {/* Crisp vector mark with thickened pink strokes (the original PNG's
              fine black lines blurred at this size, even inverted). */}
          <LogoMark className="h-10 w-10 text-[#ffc2e8] hover:opacity-80 transition-opacity" />
        </Link>
      </div>

      {/* mobile overlay */}
      <div
        id="mobile-menu"
        ref={overlayRef}
        aria-hidden={!open}
        className={`md:hidden fixed inset-0 -z-10 bg-[#000a38] flex flex-col items-center justify-center gap-8 transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {(['home', ...MENU] as PageKey[]).map((key) => (
          <NavLink
            key={key}
            to={pagePath(lang, key)}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="font-display text-3xl tracking-wide-2 text-[#faf6f0]"
          >
            {t.nav[key]}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
