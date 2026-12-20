import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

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
          <Link to="/" onClick={close}>
            home
          </Link>
          <Link to="/work" onClick={close}>
            work
          </Link>
          <Link to="/enys" onClick={close}>
            enys
          </Link>
          <Link to="/quotes" onClick={close}>
            quotes
          </Link>
          <a href="/blog/" onClick={close}>
            blog
          </a>
          <a
            href="https://www.linkedin.com/in/roberto-zanolli-2003-bo/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            linkedin
          </a>
          <a
            href="https://github.com/RobertoZanolli"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            github
          </a>
        </div>
      </nav>
    </>
  );
}
