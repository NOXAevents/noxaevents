import PageHeader from '../components/PageHeader';
import InquiryForm from '../components/InquiryForm';
import { Pin, Reveal } from '../components/Reveal';
import { useT } from '../i18n';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  const t = useT();
  usePageMeta(...t.meta.contact);

  return (
    <div className="px-6 md:px-10 pb-28 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <PageHeader kicker={t.contact.kicker} title={t.contact.title}>
          <p>{t.contact.text}</p>
        </PageHeader>

        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6 items-start">
          {/* Inquiry form */}
          <Reveal>
            <section aria-label={t.contact.form.title} className="border border-[#ffc2e8]/20 bg-[#000a38] p-8 md:p-10">
              <h2 className="font-serif-e text-2xl md:text-3xl text-[#faf6f0]">{t.contact.form.title}</h2>
              <div className="mt-8">
                <InquiryForm />
              </div>
            </section>
          </Reveal>

          {/* Direct contact */}
          <Reveal delay={0.12}>
            <aside aria-label={t.contact.directTitle} className="border border-[#faf6f0]/10 bg-[#000a38] p-8 md:p-10">
              <Pin className="w-16 opacity-70 mb-8" stroke="#ffc2e8" />
              <p className="text-[10px] uppercase tracking-mega text-[#faf6f0]/55">{t.contact.directTitle}</p>
              <div className="mt-7 space-y-8">
                <div>
                  <p className="text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/55">{t.contact.emailLabel}</p>
                  <a
                    href={`mailto:${t.contact.email}`}
                    className="link-sweep mt-2 inline-block font-serif-e italic text-xl md:text-2xl text-[#ffc2e8] hover:text-[#ffd9ef] transition-colors break-all"
                  >
                    {t.contact.email}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/55">{t.contact.instagramLabel}</p>
                  <a
                    href={t.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep mt-2 inline-flex items-center gap-2.5 text-sm text-[#faf6f0]/85 hover:text-[#ffc2e8] transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
                    </svg>
                    {t.contact.instagramHandle}
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
