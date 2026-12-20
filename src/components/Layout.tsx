import { ReactNode, useEffect } from 'react';
import { CurtainNav } from './CurtainNav';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from '../hooks/useTheme';

interface LayoutProps {
  title: string;
  isHomepage?: boolean;
  children: ReactNode;
}

export function Layout({ title, isHomepage = false, children }: LayoutProps) {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    document.title = title;
  }, [title]);

  useEffect(() => {
    document.body.classList.toggle('homepage', isHomepage);
    return () => {
      document.body.classList.remove('homepage');
    };
  }, [isHomepage]);

  return (
    <>
      <CurtainNav />
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <main>{children}</main>
      {!isHomepage && (
        <footer>&copy; 2026 roberto zanolli | all rights reserved.</footer>
      )}
    </>
  );
}
