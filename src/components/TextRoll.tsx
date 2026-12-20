import { motion } from 'framer-motion';

const STAGGER = 0.025;

interface TextRollProps {
  children: string;
  className?: string;
  center?: boolean;
}

/**
 * Skiper58-inspired staggered character roll animation on hover.
 */
export function TextRoll({ children, className = '', center = false }: TextRollProps) {
  const chars = children.split('');

  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      whileTap="hovered"
      className={`text-roll ${className}`.trim()}
    >
      <span className="text-roll-row" aria-hidden="true">
        {chars.map((char, index) => {
          const delay = center
            ? STAGGER * Math.abs(index - (chars.length - 1) / 2)
            : STAGGER * index;
          return (
            <motion.span
              key={`top-${index}`}
              className="text-roll-char"
              variants={{
                initial: { y: '0%' },
                hovered: { y: '-100%' },
              }}
              transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
                delay,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          );
        })}
      </span>

      <span className="text-roll-row text-roll-row--bottom" aria-hidden="true">
        {chars.map((char, index) => {
          const delay = center
            ? STAGGER * Math.abs(index - (chars.length - 1) / 2)
            : STAGGER * index;
          return (
            <motion.span
              key={`bottom-${index}`}
              className="text-roll-char"
              variants={{
                initial: { y: '100%' },
                hovered: { y: '0%' },
              }}
              transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
                delay,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          );
        })}
      </span>

      <span className="sr-only">{children}</span>
    </motion.span>
  );
}
