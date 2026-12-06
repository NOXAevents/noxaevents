import { Reveal } from './Reveal';

export default function PageHeader({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="pt-36 md:pt-44 pb-14 md:pb-20">
      <Reveal>
        <p className="text-[10px] uppercase tracking-mega text-[#ffc2e8] flex items-center gap-4">
          <span className="inline-block w-10 h-px bg-[#ffc2e8]/60" /> {kicker}
        </p>
        <h1 className="mt-7 font-serif-e text-4xl md:text-6xl text-[#faf6f0]">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-[#faf6f0]/60 font-light leading-relaxed">{children}</div>}
      </Reveal>
    </div>
  );
}
