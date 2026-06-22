import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-10 sm:mb-12 ${centered ? 'text-center' : ''} ${className}`}
    >
      {eyebrow && (
        <p className={`section-eyebrow mb-3 ${dark ? 'text-[#c9a96e]' : ''}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
          dark ? 'text-white' : 'text-slate-950'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed sm:mt-4 sm:text-lg ${
            dark ? 'text-slate-300' : 'text-slate-500'
          } ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
