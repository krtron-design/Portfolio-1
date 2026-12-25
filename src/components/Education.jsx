import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { StaggerContainer, StaggerItem } from './ui/MotionPrimitives';
import { SectionHeader } from './ui/SectionHeader';

export function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={education.eyebrow}
          heading={education.heading}
          align="center"
        />

        <StaggerContainer className="mt-14 relative">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-sage-deep/70"
          />

          <div className="space-y-6 sm:space-y-8">
            {education.items.map((item, idx) => (
              <StaggerItem key={`${item.degree}-${idx}`}>
                <div className="relative pl-14 sm:pl-18">
                  {/* Timeline Node */}
                  <div className="absolute left-0 top-5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-sage border-4 border-cream text-forest shadow-xs">
                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.75} />
                  </div>

                  {/* Minimal Timeline Card */}
                  <div className="rounded-2xl bg-cream-elevated border border-cream-border p-6 sm:p-7 shadow-[0_6px_24px_rgba(41,45,42,0.03)] hover:-translate-y-0.5 hover:border-sage-deep transition-all duration-300 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-charcoal">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-muted">
                        {item.institution}
                      </p>
                    </div>
                    <span className="self-start sm:self-center shrink-0 inline-flex items-center rounded-full bg-sage/75 px-3.5 py-1 text-xs font-semibold tracking-wide text-forest">
                      {item.year}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
