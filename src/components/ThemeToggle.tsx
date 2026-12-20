import { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: (event: MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Skiper4-inspired animated Sun/Moon toggle button.
 */
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      id="theme-toggle"
      type="button"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      onClick={onToggle}
    >
      <motion.svg
        className="theme-icon"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
        initial={false}
        animate={{ rotate: isDark ? 0 : -45 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <mask id="theme-toggle-mask">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle
            cx="16"
            cy="8"
            fill="black"
            stroke="none"
            initial={false}
            animate={{ r: isDark ? 0 : 7, cx: isDark ? 20 : 16, cy: isDark ? 4 : 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </mask>

        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          stroke="none"
          mask="url(#theme-toggle-mask)"
          initial={false}
          animate={{ r: isDark ? 4.5 : 8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.g
          stroke="currentColor"
          initial={false}
          animate={{
            opacity: isDark ? 1 : 0,
            scale: isDark ? 1 : 0.4,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '12px 12px' }}
        >
          <line x1="12" y1="2" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
          <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
          <line x1="2" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="22" y2="12" />
          <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
          <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
        </motion.g>
      </motion.svg>
    </button>
  );
}
