import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TextRoll } from './TextRoll';

const NAV_ITEMS = [
  { label: 'home', to: '/', external: false },
  { label: 'work', to: '/work', external: false },
  { label: 'enys', to: '/enys', external: false },
  { label: 'quotes', to: '/quotes', external: false },
  { label: 'blog', to: '/blog/', external: true, sameTab: true },
  {
    label: 'linkedin',
    to: 'https://www.linkedin.com/in/roberto-zanolli-2003-bo/',
    external: true,
    sameTab: false,
  },
  {
    label: 'github',
    to: 'https://github.com/RobertoZanolli',
    external: true,
    sameTab: false,
  },
] as const;

export function CurtainNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('curtain-open', isOpen);
    return () => {
      document.body.classList.remove('curtain-open');
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <button
        className={`nav-toggle${isOpen ? ' is-open' : ''}`}
        id="nav-toggle"
        type="button"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="curtain-nav"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="hamburger" aria-hidden="true">
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </span>
      </button>

      <nav
        className={`curtain-nav${isOpen ? ' active' : ''}`}
        id="curtain-nav"
        aria-hidden={!isOpen}
      >
        <div className="curtain-nav-links">
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                target={item.sameTab ? undefined : '_blank'}
                rel={item.sameTab ? undefined : 'noopener noreferrer'}
                onClick={close}
              >
                <TextRoll>{item.label}</TextRoll>
              </a>
            ) : (
              <Link key={item.label} to={item.to} onClick={close}>
                <TextRoll>{item.label}</TextRoll>
              </Link>
            )
          )}
        </div>
      </nav>
    </>
  );
}
