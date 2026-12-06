import { Link } from 'react-router';
import PageHeader from '../components/PageHeader';
import { Reveal, Spark } from '../components/Reveal';
import { pagePath, useLang, useT } from '../i18n';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ServicesPage() {
  const lang = useLang();
  const t = useT();
  usePageMeta(...t.meta.services);

  return (
    <div className="px-6 md:px-10 pb-28 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <PageHeader kicker={t.services.kicker} title={t.services.title}>
          <p>{t.services.intro}</p>
        </PageHeader>

        {/* Three service areas — one page, no subpages. */}
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {t.services.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article className="relative h-full flex flex-col border border-[#ffc2e8]/20 bg-[#000a38] p-8 md:p-10">
                <span className="text-[10px] uppercase tracking-mega text-[#ffc2e8]/70">0{i + 1}</span>
                <h2 className="mt-5 font-serif-e text-2xl md:text-[1.7rem] leading-snug text-[#faf6f0]">{item.title}</h2>
                <p className="mt-5 text-sm text-[#faf6f0]/65 font-light leading-relaxed">{item.text}</p>
                <ul className="mt-7 space-y-3 border-t border-[#faf6f0]/10 pt-6">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[13px] text-[#faf6f0]/75 font-light">
                      <span className="mt-[7px] block h-px w-4 shrink-0 bg-[#ffc2e8]/60" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* How it works — NOXA as the connecting party. */}
        <section className="mt-24 md:mt-32" aria-label={t.services.processTitle}>
          <Reveal>
            <p className="text-[10px] uppercase tracking-mega text-[#ffc2e8] flex items-center gap-4">
              <span className="inline-block w-10 h-px bg-[#ffc2e8]/60" aria-hidden="true" /> {t.services.processKicker}
            </p>
            <h2 className="mt-7 font-serif-e text-3xl md:text-5xl text-[#faf6f0]">{t.services.processTitle}</h2>
          </Reveal>
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {t.services.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <li className="h-full border border-[#faf6f0]/10 p-7">
                  <span className="font-serif-e italic text-3xl text-[#ffc2e8]" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide-2 text-[#faf6f0]">{step.title}</h3>
                  <p className="mt-3 text-[13px] text-[#faf6f0]/60 font-light leading-relaxed">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <Reveal delay={0.1}>
          <div className="relative mt-24 md:mt-32 overflow-hidden border border-[#ffc2e8]/25 bg-[#000a38] px-8 md:px-14 py-14 md:py-16 text-center">
            <Spark className="absolute -top-6 -right-6 w-28 opacity-20" stroke="#ffc2e8" />
            <h2 className="font-serif-e text-2xl md:text-4xl text-[#faf6f0]">{t.home.ctaTitle}</h2>
            <p className="mt-4 text-[#faf6f0]/60 font-light max-w-xl mx-auto">{t.home.ctaText}</p>
            <Link
              to={pagePath(lang, 'contact')}
              className="inline-block mt-9 text-[11px] uppercase tracking-wide-2 bg-[#ffc2e8] text-[#010f50] px-10 py-4 font-semibold hover:bg-[#ffd9ef] transition-colors"
            >
              {t.services.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
