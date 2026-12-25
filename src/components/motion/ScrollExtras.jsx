import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollExtras() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 500));
  return (
    <>
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
      {show && (
        <button type="button" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 rounded-full border border-gold bg-card p-3 text-ink shadow-soft">
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
}
