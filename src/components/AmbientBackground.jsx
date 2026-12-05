import { motion } from 'framer-motion';

const SPARKLES = [
  { id: 1, top: '12%', left: '8%', size: 4, delay: 0, duration: 5.2 },
  { id: 2, top: '22%', left: '84%', size: 5, delay: 1.1, duration: 6.4 },
  { id: 3, top: '38%', left: '16%', size: 3, delay: 0.6, duration: 4.8 },
  { id: 4, top: '52%', left: '91%', size: 4, delay: 2.0, duration: 5.8 },
  { id: 5, top: '67%', left: '6%', size: 5, delay: 1.5, duration: 6.0 },
  { id: 6, top: '78%', left: '78%', size: 3, delay: 0.3, duration: 4.5 },
  { id: 7, top: '88%', left: '32%', size: 4, delay: 1.8, duration: 5.5 },
  { id: 8, top: '15%', left: '54%', size: 3, delay: 2.4, duration: 6.2 },
];

/**
 * Lightweight ambient background layer with blurred neon orbs and floating sparkles.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Subtle radial neon orbs */}
      <div
        className="ambient-orb absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.28), transparent 70%)' }}
      />
      <div
        className="ambient-orb absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.22), transparent 70%)',
          animationDelay: '-5s',
        }}
      />
      <div
        className="ambient-orb absolute -bottom-48 left-1/3 h-[30rem] w-[30rem] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.18), transparent 70%)',
          animationDelay: '-9s',
        }}
      />

      {/* Lightweight CSS/Framer Motion sparkles */}
      {SPARKLES.map((sparkle) => (
        <motion.span
          key={sparkle.id}
          className="absolute rounded-full bg-white/60 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: sparkle.size,
            height: sparkle.size,
          }}
          animate={{
            y: [0, -14, 0],
            opacity: [0.2, 0.85, 0.2],
            scale: [1, 1.35, 1],
          }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
