import { Link } from 'react-router';
import { pagePath, useLang, useT, type PageKey } from '../i18n';
import LogoMark from '../components/LogoMark';

export default function Footer() {
  const lang = useLang();
  const t = useT();
  const links: PageKey[] = ['home', 'offers', 'services', 'gallery', 'about', 'contact'];

  return (
    <footer className="border-t border-[#ffc2e8]/15 px-6 md:px-10 py-12 bg-[#000a38]">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-3">
          <Link to={pagePath(lang, 'home')} className="flex items-center gap-3">
            <LogoMark className="h-8 w-8 text-[#ffc2e8]" />
            <span className="font-display tracking-mega text-[#faf6f0]">NOXA EVENTS</span>
          </Link>
          <p className="font-serif-e italic text-sm text-[#ffc2e8]/75 text-center md:text-left max-w-xs">{t.common.slogan}</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[10px] uppercase tracking-wide-2 text-[#faf6f0]/65" aria-label={t.common.footerLabel}>
          {links.map((key) => (
            <Link key={key} to={pagePath(lang, key)} className="link-sweep hover:text-[#ffc2e8] transition-colors">
              {t.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-6 text-[10px] uppercase tracking-wide-2 text-[#faf6f0]/65">
          <a href={`mailto:${t.contact.email}`} className="link-sweep hover:text-[#ffc2e8] transition-colors">
            {t.contact.email}
          </a>
          <a
            href={t.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.common.instagramLabel}
            className="link-sweep hover:text-[#ffc2e8] transition-colors"
          >
            {t.contact.instagramHandle}
          </a>
        </div>
        <p className="text-[10px] tracking-wide-2 text-[#faf6f0]/50 uppercase">
          © {new Date().getFullYear()} NOXA Events · {t.common.rights}
        </p>
      </div>
    </footer>
  );
}
