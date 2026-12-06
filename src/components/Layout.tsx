import { useEffect } from 'react';
import { Navigate, Outlet, useLocation, useParams } from 'react-router';
import Nav from '../sections/Nav';
import Footer from '../sections/Footer';
import { LANGS, LangContext, pageFromSlug, translations, useLang, type Lang } from '../i18n';
import Home from '../pages/Home';
import OffersPage from '../pages/OffersPage';
import ServicesPage from '../pages/ServicesPage';
import GalleryPage from '../pages/GalleryPage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import NotFound from '../pages/NotFound';

/** Maps /:lang/:slug to the right page component. */
function PageBySlug() {
  const lang = useLang();
  const { slug = '' } = useParams();
  const key = pageFromSlug(lang, decodeURIComponent(slug));
  switch (key) {
    case 'offers':
      return <OffersPage />;
    case 'services':
      return <ServicesPage />;
    case 'gallery':
      return <GalleryPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    default:
      return <NotFound />;
  }
}

export default function Layout() {
  const { lang } = useParams();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.lang = LANGS.includes(lang as Lang) ? (lang as Lang) : 'sk';
  }, [location.pathname, lang]);

  if (!LANGS.includes(lang as Lang)) {
    return <Navigate to="/sk" replace />;
  }
  const validLang = lang as Lang;

  return (
    <LangContext.Provider value={validLang}>
      <div className="grain relative" lang={validLang}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:bg-[#ffc2e8] focus:text-[#010f50] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-wide-2"
        >
          {translations[validLang].common.skipLink}
        </a>
        <Nav />
        <main id="main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}

export { Home, PageBySlug };
