import { FadeInUp } from './MotionPrimitives';

export function SectionHeader({ eyebrow, heading, align = 'left', light = false }) {
  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <FadeInUp className={`flex flex-col max-w-2xl ${alignmentClasses}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] mb-3 ${
            light ? 'text-sage' : 'text-forest'
          }`}
        >
          <span
            className={`h-px w-6 ${light ? 'bg-sage/70' : 'bg-forest/50'}`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] ${
          light ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {heading}
      </h2>
    </FadeInUp>
  );
}
