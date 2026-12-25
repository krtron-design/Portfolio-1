import { BookHeart, Compass, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FadeInUp, StaggerContainer, StaggerItem } from './ui/MotionPrimitives';
import { SectionHeader } from './ui/SectionHeader';

const pillarIcons = [Sparkles, Compass, BookHeart];

export function About() {
  const { about, teacher } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-28 bg-sage-light/60 border-y border-cream-border/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Small Portrait / Decorative Visual */}
          <FadeInUp className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-60 sm:w-68">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-sage -z-10"
              />
              <div className="overflow-hidden rounded-3xl border border-cream-border bg-cream-elevated shadow-sm aspect-[4/5]">
                <img
                  src={teacher.portraitUrl}
                  alt={teacher.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </FadeInUp>

          {/* Editorial Statement + 3 Cards */}
          <div className="lg:col-span-8">
            <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />

            <FadeInUp delay={0.1}>
              <p className="mt-6 text-lg sm:text-xl text-charcoal/90 leading-relaxed font-normal">
                {about.statement}
              </p>
            </FadeInUp>

            <StaggerContainer className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {about.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index % pillarIcons.length];
                return (
                  <StaggerItem key={pillar.title}>
                    <div className="h-full rounded-2xl bg-cream-elevated border border-cream-border p-5 shadow-[0_6px_20px_rgba(41,45,42,0.03)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(52,78,65,0.08)] transition-all duration-300">
                      <div className="w-10 h-10 rounded-xl bg-sage/80 text-forest flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-charcoal">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
