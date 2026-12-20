import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    setEnabled(true);

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const onOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea, [data-magnetic]');
      setHovered(Boolean(target));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseover', onOver);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseover', onOver);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9990]" aria-hidden="true">
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ opacity: visible ? 1 : 0, scale: hovered ? 0.4 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed -left-1 -top-1 h-2 w-2 rounded-full bg-[var(--accent-secondary)]"
      />
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovered ? 1.65 : 1,
          borderColor: hovered ? 'var(--accent-secondary)' : 'rgba(59, 130, 246, 0.55)',
          backgroundColor: hovered ? 'rgba(6, 182, 212, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="fixed -left-4 -top-4 h-8 w-8 rounded-full border"
      />
    </div>
  );
}
