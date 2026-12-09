import { useEffect, useState } from 'react';
import { useActiveSection } from '../hooks';

const items = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'awaaz', label: 'Awaaz-e-Sehat' },
  { id: 'hub', label: 'AI Hub' },
  { id: 'publications', label: 'Publications' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
];
const ids = ['top', ...items.map((i) => i.id)];

export default function Nav() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 40);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="nav-inner">
        <a href="#top" className="nav-mark" aria-label="Maryam Mustafa, back to top" onClick={() => setOpen(false)}>
          <span className="nav-mono">MM</span>
          <span className="nav-name">Maryam Mustafa</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-links">
            {items.map((i) => (
              <li key={i.id}>
                <a
                  href={`#${i.id}`}
                  className={active === i.id ? 'is-active' : ''}
                  aria-current={active === i.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
