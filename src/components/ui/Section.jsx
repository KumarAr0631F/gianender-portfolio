import { motion } from 'framer-motion';

/** Page band. Set navy to alternate with ivory. */
export function Section({ id, navy, className = '', children }) {
  return (
    <section id={id} className={`${navy ? 'section-navy bg-paper text-ink' : ''} py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}

/** Fade and slide in on scroll. Pass i to stagger list items. */
export function Reveal({ i = 0, className, children }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45, delay: i * 0.08 }}>
      {children}
    </motion.div>
  );
}
