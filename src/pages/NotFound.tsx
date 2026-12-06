import { Link } from 'react-router';
import { Reveal, Spark } from '../components/Reveal';
import { pagePath, useLang, useT } from '../i18n';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  const lang = useLang();
  const t = useT();
  usePageMeta(`${t.notFound.title} — NOXA Events`, t.notFound.text);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <Reveal>
        <Spark className="w-20 mx-auto opacity-60" stroke="#ffc2e8" />
        <h1 className="mt-8 font-serif-e text-4xl md:text-6xl text-[#faf6f0]">{t.notFound.title}</h1>
        <p className="mt-5 text-[#faf6f0]/60 font-light max-w-md mx-auto">{t.notFound.text}</p>
        <Link
          to={pagePath(lang, 'home')}
          className="inline-block mt-10 text-[11px] uppercase tracking-wide-2 bg-[#ffc2e8] text-[#010f50] px-8 py-3.5 font-semibold hover:bg-[#ffd9ef] transition-colors"
        >
          {t.notFound.back}
        </Link>
      </Reveal>
    </div>
  );
}
