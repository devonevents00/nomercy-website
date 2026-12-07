import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { navLinks } from '../data.js';

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className={`nav${solid || open ? ' nav--solid' : ''}`} aria-label="Main">
      <div className="nav__bar">
        <Logo />
        <ul id="nav-links" className={`nav__links${open ? ' is-open' : ''}`}>
          {navLinks.map((l) => (
            <li key={l.href + l.label}>
              <a
                href={l.href}
                className={active === l.href.slice(1) ? 'is-active' : undefined}
                aria-current={active === l.href.slice(1) ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="nav__lang" title="Language: English">En</span>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>
    </nav>
  );
}
