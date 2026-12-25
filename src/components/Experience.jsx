import { BookOpen, Building2, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { StaggerContainer, StaggerItem } from './ui/MotionPrimitives';
import { SectionHeader } from './ui/SectionHeader';

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-sage-light/50 border-y border-cream-border/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow={experience.eyebrow} heading={experience.heading} />

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {experience.items.map((item, idx) => (
            <StaggerItem key={`${item.institution}-${idx}`}>
              <article className="group h-full flex flex-col justify-between rounded-3xl bg-cream-elevated border border-cream-border p-7 shadow-[0_8px_28px_rgba(41,45,42,0.03)] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(52,78,65,0.09)] hover:border-sage-deep transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-forest group-hover:bg-forest group-hover:text-cream transition-colors duration-300">
                      <Building2 className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 border border-cream-border text-xs font-medium text-muted">
                      <Calendar className="w-3.5 h-3.5 text-forest" strokeWidth={1.75} />
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-charcoal leading-snug">
                    {item.position}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-forest">
                    {item.institution}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-cream-border/80 flex items-center gap-2 text-sm text-muted">
                  <BookOpen className="w-4 h-4 shrink-0 text-forest/70" strokeWidth={1.75} />
                  <span>{item.subject}</span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
