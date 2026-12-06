import PageHeader from '../components/PageHeader';
import { DiscoBall, Reveal } from '../components/Reveal';
import { useT } from '../i18n';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AboutPage() {
  const t = useT();
  usePageMeta(...t.meta.about);

  return (
    <div className="px-6 md:px-10 pb-28 md:pb-40">
      <div className="mx-auto max-w-5xl">
        <PageHeader kicker={t.about.kicker} title={t.about.title} />

        <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
          <Reveal>
            <div className="space-y-6 text-[#faf6f0]/75 font-light leading-relaxed max-w-2xl">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <p className="mt-10 max-w-2xl border-l-2 border-[#ffc2e8]/60 pl-6 font-serif-e italic text-lg md:text-xl text-[#faf6f0]/85 leading-relaxed">
              {t.about.p3}
            </p>
          </Reveal>
          <Reveal delay={0.2} className="hidden md:block">
            <DiscoBall className="w-40 opacity-80" stroke="#ffc2e8" />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
