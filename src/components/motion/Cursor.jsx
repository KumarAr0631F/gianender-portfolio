import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Dot plus trailing ring. Runs only with a fine pointer and motion allowed. */
export default function Cursor() {
  const [on, setOn] = useState(false);
  const [big, setBig] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 30 }), ry = useSpring(y, { stiffness: 350, damping: 30 });

  useEffect(() => {
    const ok = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
    if (!ok) return;
    setOn(true);
    document.documentElement.classList.add('has-cursor');
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); setBig(!!e.target.closest?.('a,button')); };
    addEventListener('pointermove', move);
    return () => { removeEventListener('pointermove', move); document.documentElement.classList.remove('has-cursor'); };
  }, [x, y]);

  if (!on) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <motion.div className="absolute left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold" style={{ x, y }} />
      <motion.div className="absolute left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border border-gold"
        style={{ x: rx, y: ry }} animate={{ scale: big ? 1.7 : 1 }} />
    </div>
  );
}
