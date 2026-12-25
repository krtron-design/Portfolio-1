import { HeartHandshake, Lightbulb, MessageCircle, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { StaggerContainer, StaggerItem } from './ui/MotionPrimitives';
import { SectionHeader } from './ui/SectionHeader';

const skillIcons = {
  creative: Lightbulb,
  mentoring: HeartHandshake,
  communication: MessageCircle,
  management: Users,
};

export function Expertise() {
  const { expertise } = portfolioData;

  return (
    <section id="expertise" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={expertise.eyebrow}
          heading={expertise.heading}
          align="center"
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {expertise.skills.map((skill) => {
            const Icon = skillIcons[skill.key] || Lightbulb;
            return (
              <StaggerItem key={skill.key}>
                <div className="group h-full rounded-3xl bg-cream-elevated border border-cream-border p-7 shadow-[0_6px_22px_rgba(41,45,42,0.03)] hover:-translate-y-1.5 hover:bg-sage-light/60 hover:border-sage-deep transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-sage/85 text-forest flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-forest group-hover:text-cream transition-all duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal">
                    {skill.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
