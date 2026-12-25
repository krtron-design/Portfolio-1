import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const easeEditorial = [0.22, 1, 0.36, 1];

export function Hero() {
  const { teacher } = portfolioData;

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden"
    >
      {/* Subtle organic background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[32rem] h-[32rem] rounded-full bg-sage/45 blur-3xl -z-10"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: easeEditorial }}
            className="inline-flex items-center gap-2 rounded-full bg-sage/70 px-4 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-forest mb-6"
          >
            {teacher.heroEyebrow}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: easeEditorial }}
            className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-charcoal leading-[1.08] tracking-tight"
          >
            {teacher.heroHeadingLead}{' '}
            <span className="block italic font-normal text-forest mt-1">
              {teacher.heroHeadingAccent}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: easeEditorial }}
            className="mt-6 flex flex-col gap-1.5 border-l-2 border-sage-deep pl-4"
          >
            <p className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
              {teacher.name}
            </p>
            <p className="text-sm sm:text-base font-medium text-forest/90">
              {teacher.title}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: easeEditorial }}
            className="mt-5 max-w-xl text-base sm:text-lg text-muted leading-relaxed"
          >
            {teacher.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: easeEditorial }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm sm:text-base font-medium text-cream shadow-sm hover:bg-forest-hover hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore My Profile
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-forest/25 bg-cream-elevated px-7 py-3.5 text-sm sm:text-base font-medium text-forest hover:bg-sage/60 hover:border-forest/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>

        {/* Right Column — Editorial Portrait Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: easeEditorial }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[23rem] sm:max-w-[25rem]">
            {/* Soft sage background shape */}
            <div
              aria-hidden="true"
              className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 w-full h-full rounded-[2.25rem] bg-sage -z-10"
            />

            {/* Subtle dotted educational motif */}
            <div
              aria-hidden="true"
              className="hidden sm:grid grid-cols-4 gap-2.5 absolute -bottom-6 -left-6 -z-10 p-2"
            >
              {Array.from({ length: 16 }).map((_, idx) => (
                <span key={idx} className="w-1.5 h-1.5 rounded-full bg-forest/20" />
              ))}
            </div>

            {/* Decorative educational book badge top-right */}
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 z-20 w-11 h-11 rounded-2xl bg-cream-elevated border border-cream-border shadow-sm flex items-center justify-center text-forest"
            >
              <BookOpen className="w-5 h-5" strokeWidth={1.75} />
            </div>

            {/* Portrait Frame */}
            <div className="group relative overflow-hidden rounded-[2rem] bg-sage-light border border-cream-border shadow-[0_20px_50px_rgba(41,45,42,0.08)] aspect-[3/4]">
              <img
                src={teacher.portraitUrl}
                alt={teacher.portraitAlt}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/15 via-transparent to-transparent pointer-events-none"
              />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: easeEditorial }}
              className="absolute -bottom-4 right-4 sm:right-6 z-20 inline-flex items-center gap-2.5 rounded-2xl bg-cream-elevated/95 backdrop-blur-sm border border-cream-border px-4 py-3 shadow-[0_12px_30px_rgba(41,45,42,0.1)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage text-forest">
                <Sparkles className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <span className="text-sm font-medium text-charcoal pr-1">
                {teacher.heroBadge}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
