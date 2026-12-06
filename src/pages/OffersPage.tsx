import { Link } from 'react-router';
import PageHeader from '../components/PageHeader';
import { Reveal, Spark } from '../components/Reveal';
import { pagePath, useLang, useT } from '../i18n';
import { usePageMeta } from '../hooks/usePageMeta';

export default function OffersPage() {
  const lang = useLang();
  const t = useT();
  const o = t.offers;
  usePageMeta(...t.meta.offers);

  return (
    <div className="px-6 md:px-10 pb-28 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <PageHeader kicker={o.kicker} title={o.title}>
          <p>{o.intro}</p>
        </PageHeader>

        {/* NOXA acts as the intermediary — student practice company. */}
        <Reveal>
          <p className="inline-flex items-center gap-4 rounded-full border border-[#ffc2e8]/30 bg-[#000a38] px-6 py-3 text-[11px] uppercase tracking-wide-2 text-[#ffc2e8]/90">
            <Spark className="w-4 shrink-0" stroke="#ffc2e8" />
            {o.disclaimer}
          </p>
        </Reveal>

        <div className="mt-14 md:mt-20 space-y-8 md:space-y-12">
          {o.items.map((offer) => (
            <Reveal key={offer.name}>
              <article className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] border border-[#ffc2e8]/20 bg-[#000a38] p-7 md:p-12">
                <Spark className="absolute -top-8 -right-8 w-32 opacity-10 pointer-events-none" stroke="#ffc2e8" />

                {/* name + duration + price */}
                <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-6">
                  <div className="min-w-0">
                    {offer.badges.length > 0 && (
                      <div className="flex flex-wrap gap-2.5">
                        {offer.badges.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-full border border-[#ffc2e8]/40 bg-[#ffc2e8]/10 px-4 py-1.5 text-[10px] uppercase tracking-wide-2 text-[#ffd9ef]"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                    <h2 className="mt-4 font-serif-e text-3xl md:text-5xl text-[#faf6f0]">{offer.name}</h2>
                    <p className="mt-3 text-[11px] uppercase tracking-wide-2 text-[#ffc2e8]/80">{offer.duration}</p>
                  </div>
                  <div className="shrink-0 md:text-right">
                    <p className="font-serif-e text-4xl md:text-5xl text-[#ffc2e8]">{offer.price}</p>
                    <p className="mt-1.5 text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/55">{o.perPerson}</p>
                  </div>
                </div>

                <p className="mt-6 max-w-3xl text-sm md:text-base text-[#faf6f0]/70 font-light leading-relaxed">{offer.description}</p>

                {offer.note && (
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1.5 rounded-3xl border border-[#ffc2e8]/35 bg-[#ffc2e8]/10 px-6 py-4 text-[13px] leading-relaxed text-[#ffd9ef]">
                    <span className="rounded-full bg-[#ffc2e8] px-3 py-1 text-[9px] font-semibold uppercase tracking-wide-2 text-[#010f50]">
                      {o.verifyLabel}
                    </span>
                    {offer.note}
                  </p>
                )}

                <div className="mt-9 grid sm:grid-cols-2 gap-x-10 gap-y-8">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-mega text-[#ffc2e8]">{o.activitiesLabel}</h3>
                    <ul className="mt-5 space-y-3">
                      {offer.activities.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[13px] text-[#faf6f0]/75 font-light leading-relaxed">
                          <span className="mt-[7px] block h-px w-4 shrink-0 bg-[#ffc2e8]/60" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-mega text-[#ffc2e8]">{o.includesLabel}</h3>
                    <ul className="mt-5 space-y-3">
                      {offer.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[13px] text-[#faf6f0]/75 font-light leading-relaxed">
                          <span className="mt-[7px] block h-px w-4 shrink-0 bg-[#ffc2e8]/60" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {offer.excludes && (
                      <>
                        <h3 className="mt-7 text-[10px] uppercase tracking-mega text-[#faf6f0]/50">{o.excludesLabel}</h3>
                        <ul className="mt-4 space-y-3">
                          {offer.excludes.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-[13px] text-[#faf6f0]/55 font-light leading-relaxed">
                              <span className="mt-[7px] block h-px w-4 shrink-0 bg-[#faf6f0]/30" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>

                {/* daily programme — collapsed by default */}
                <details className="group mt-9 rounded-3xl border border-[#faf6f0]/12 bg-[#010f50]/70">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-4 md:px-8 text-[11px] uppercase tracking-wide-2 text-[#ffc2e8] transition-colors hover:text-[#ffd9ef]">
                    {o.programLabel}
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#ffc2e8]/40 text-sm transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <ol className="space-y-4 px-6 pb-6 md:px-8 md:pb-7">
                    {offer.program.map((entry) => (
                      <li key={entry.day} className="flex flex-col gap-1 sm:flex-row sm:gap-5">
                        <span className="shrink-0 text-[11px] uppercase tracking-wide-2 text-[#ffc2e8]/70 sm:w-24 sm:pt-0.5">
                          {entry.day}
                        </span>
                        <p className="text-sm text-[#faf6f0]/65 font-light leading-relaxed">{entry.text}</p>
                      </li>
                    ))}
                  </ol>
                </details>

                <div className="mt-9">
                  <Link
                    to={pagePath(lang, 'contact')}
                    className="inline-block rounded-full bg-[#ffc2e8] px-9 py-3.5 text-[11px] uppercase tracking-wide-2 font-semibold text-[#010f50] transition-colors hover:bg-[#ffd9ef]"
                  >
                    {o.cta}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}