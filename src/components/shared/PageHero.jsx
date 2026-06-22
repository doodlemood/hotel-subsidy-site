import { motion } from 'framer-motion';

export default function PageHero({ badge, title, subtitle, dark = false }) {
  return (
    <header
      className={`relative overflow-hidden border-b ${
        dark
          ? 'bg-page-dark border-[rgba(201,169,110,0.12)]'
          : 'border-slate-200/80 bg-white'
      }`}
    >
      {!dark && (
        <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      )}

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {badge && (
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={dark ? 'badge-pro mb-4' : 'badge-pro badge-pro--light mb-4'}
          >
            {badge}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className={`text-2xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            dark ? 'text-white' : 'text-slate-950'
          }`}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className={`mt-4 max-w-3xl text-base leading-relaxed sm:mt-5 sm:text-lg ${
              dark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </header>
  );
}
