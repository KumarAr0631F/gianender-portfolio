import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/** Pulls its child slightly toward a mouse pointer. Ignores touch. */
export default function Magnetic({ children, strength = 0.25 }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  return <motion.span className="inline-block" style={{ x, y }} onPointerMove={move} onPointerLeave={reset}>{children}</motion.span>;
}
