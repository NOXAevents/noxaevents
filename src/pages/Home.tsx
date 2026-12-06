import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router';
import { Reveal, Spark } from '../components/Reveal';
import { pagePath, useLang, useT } from '../i18n';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset } from '../assets';

const TEASER_PHOTOS = ['IMG_2467.jpeg', 'IMG_2468.jpeg', 'IMG_2471.jpeg'];

/**
 * Hero banner — zatiaľ nedodaný. Keď bude banner k dispozícii:
 *   1. vlož súbor do public/ (napr. public/banner.jpg),
 *   2. nastav HERO_BANNER = 'banner.jpg'.
 * Obrázok sa zobrazí ako pozadie hero sekcie pod tmavomodrým prelivom,
 * takže texty ostanú čitateľné. Nič iné netreba meniť.
 */
const HERO_BANNER: string | null = null;

export default function Home() {
  const lang = useLang();
  const t = useT();
  usePageMeta(...t.meta.home);
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const yLogo = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col overflow-hidden">
        {HERO_BANNER && (
          <>
            <img src={asset(HERO_BANNER)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#010f50]/70 via-[#010f50]/55 to-[#010f50]" aria-hidden="true" />
          </>
        )}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pt-24 md:pt-28 pb-10 relative">
          <motion.div
            style={reduce ? undefined : { y: yLogo, opacity: fade }}
            className="relative flex flex-col items-center"
          >
            {reduce ? (
              <img src={asset('logo-large.png')} alt="NOXA Events" className="w-[min(94vw,1440px)]" />
            ) : (
              <motion.img
                src={asset('logo-large.png')}
                alt="NOXA Events"
                className="w-[min(94vw,1440px)]"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </motion.div>

          <div className="mt-10 text-center max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9 }}
              className="text-[11px] md:text-xs uppercase tracking-mega text-[#ffc2e8]/90"
            >
              {t.home.kicker}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-serif-e text-3xl md:text-5xl lg:text-[3.4rem] leading-tight text-[#faf6f0]"
            >
              {t.home.titleA} <span className="italic text-[#ffc2e8]">{t.home.titleB}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.9 }}
              className="mt-6 text-[#faf6f0]/60 font-light leading-relaxed max-w-xl mx-auto"
            >
              {t.home.heroText}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.15, duration: 0.8 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6"
            >
              <Link
                to={pagePath(lang, 'contact')}
                className="text-[11px] uppercase tracking-wide-2 bg-[#ffc2e8] text-[#010f50] px-8 py-3.5 font-semibold hover:bg-[#ffd9ef] transition-colors"
              >
                {t.home.ctaContact}
              </Link>
              <Link to={pagePath(lang, 'gallery')} className="link-sweep text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/80 hover:text-[#ffc2e8] transition-colors">
                {t.home.ctaGallery}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue — sits in the normal flow below the buttons, never overlaps. */}
        <div className="pb-8 flex flex-col items-center gap-2.5 relative" aria-hidden="true">
          <span className="text-[9px] uppercase tracking-mega text-[#faf6f0]/45">{t.home.scroll}</span>
          {reduce ? (
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M1 1l5 5 5-5" stroke="#ffc2e8" strokeWidth="1.5" />
            </svg>
          ) : (
            <motion.svg
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <path d="M1 1l5 5 5-5" stroke="#ffc2e8" strokeWidth="1.5" />
            </motion.svg>
          )}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="relative py-24 md:py-36 px-6 md:px-10 bg-[#000a38]">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="text-[10px] uppercase tracking-mega text-[#ffc2e8]">{t.home.aboutKicker}</p>
            <h2 className="mt-6 font-serif-e text-3xl md:text-5xl text-[#faf6f0] leading-tight">{t.home.aboutTitle}</h2>
            <p className="mt-8 text-[#faf6f0]/60 font-light leading-relaxed max-w-2xl mx-auto">{t.home.aboutText}</p>
            <Link to={pagePath(lang, 'about')} className="link-sweep inline-block mt-8 text-[11px] uppercase tracking-wide-2 text-[#ffc2e8]">
              {t.home.aboutMore} →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section className="relative py-24 md:py-36 px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-[10px] uppercase tracking-mega text-[#ffc2e8]">{t.home.galleryKicker}</p>
            <h2 className="mt-6 font-serif-e text-3xl md:text-5xl text-[#faf6f0]">{t.home.galleryTitle}</h2>
            <p className="mt-4 text-sm text-[#faf6f0]/55 font-light">{t.home.galleryNote}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {TEASER_PHOTOS.map((p, i) => (
              <Reveal key={p} delay={i * 0.1}>
                <Link to={pagePath(lang, 'gallery')} className="photo-frame block aspect-[3/4] relative">
                  <img src={asset(`photos/${p}`)} alt={t.gallery.captions[i + 2]} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <Link to={pagePath(lang, 'gallery')} className="link-sweep inline-block mt-10 text-[11px] uppercase tracking-wide-2 text-[#ffc2e8]">
              {t.home.galleryAll} →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-32 px-6 md:px-10 bg-[#000a38] overflow-hidden">
        <Spark className="absolute top-12 right-10 w-20 opacity-20 hidden md:block" stroke="#ffc2e8" />
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-serif-e italic text-xl md:text-2xl text-[#ffc2e8]">{t.common.slogan}</p>
            <h2 className="mt-6 font-serif-e text-3xl md:text-5xl text-[#faf6f0]">{t.home.ctaTitle}</h2>
            <p className="mt-5 text-[#faf6f0]/60 font-light">{t.home.ctaText}</p>
            <Link
              to={pagePath(lang, 'contact')}
              className="inline-block mt-9 text-[11px] uppercase tracking-wide-2 bg-[#ffc2e8] text-[#010f50] px-10 py-4 font-semibold hover:bg-[#ffd9ef] transition-colors"
            >
              {t.home.ctaContact}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
