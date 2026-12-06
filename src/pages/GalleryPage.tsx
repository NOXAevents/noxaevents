import PageHeader from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useT } from '../i18n';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset } from '../assets';

const PHOTOS = ['IMG_2465.jpeg', 'IMG_2466.jpeg', 'IMG_2467.jpeg', 'IMG_2468.jpeg', 'IMG_2469.jpeg', 'IMG_2471.jpeg'];

export default function GalleryPage() {
  const t = useT();
  usePageMeta(...t.meta.gallery);

  return (
    <div className="px-6 md:px-10 pb-28 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <PageHeader kicker={t.gallery.kicker} title={t.gallery.title}>
          <p className="text-sm text-[#faf6f0]/45">{t.gallery.note}</p>
        </PageHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {PHOTOS.map((file, i) => (
            <Reveal key={file} delay={(i % 3) * 0.08}>
              <figure className="photo-frame aspect-[3/4] relative">
                <img
                  src={asset(`photos/${file}`)}
                  alt={t.gallery.captions[i]}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 z-10 p-5 flex items-end justify-between">
                  <span className="text-[11px] uppercase tracking-wide-2 text-[#faf6f0]">{t.gallery.captions[i]}</span>
                  <span className="text-[9px] uppercase tracking-mega px-3 py-1 border border-[#ffc2e8]/40 text-[#ffc2e8]">
                    0{i + 1}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
