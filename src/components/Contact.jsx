import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FadeInUp } from './ui/MotionPrimitives';
import { SectionHeader } from './ui/SectionHeader';

export function Contact() {
  const { contact } = portfolioData;

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/[^\d+]/g, '')}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: contact.location,
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-forest text-cream overflow-hidden"
    >
      {/* Subtle decorative sage glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-sage/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sage/10 blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={contact.eyebrow}
              heading={contact.heading}
              light
            />
            <FadeInUp delay={0.1}>
              <p className="mt-5 text-base sm:text-lg text-sage/90 leading-relaxed max-w-md">
                {contact.description}
              </p>

              <div className="mt-8">
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(
                    'Hello from your Teaching Portfolio'
                  )}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-cream px-8 py-4 text-sm sm:text-base font-medium text-forest shadow-md hover:bg-sage hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  {contact.ctaLabel}
                </a>
              </div>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.18} className="lg:col-span-6">
            <div className="rounded-3xl bg-cream/8 border border-cream/15 backdrop-blur-xs p-6 sm:p-8 space-y-5">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage/15 text-sage">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.18em] text-sage/75 font-medium">
                        {item.label}
                      </p>
                      <p className="mt-1 text-base sm:text-lg font-medium text-cream break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block rounded-2xl p-3 -m-3 hover:bg-cream/8 transition-colors"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label} className="p-3 -m-3">
                    {content}
                  </div>
                );
              })}
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
