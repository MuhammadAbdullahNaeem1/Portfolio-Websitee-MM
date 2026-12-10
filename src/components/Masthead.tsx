import { useEffect, useState } from 'react';
import { roles } from '../data/content';
import { useActiveSection, usePointerVars } from '../hooks';
import { Ext, PrintBand, Reveal } from './ui';

const nav = [
  { id: 'work', label: 'The work' },
  { id: 'awaaz', label: 'Awaaz-e-Sehat' },
  { id: 'hub', label: 'AI Hub' },
  { id: 'papers', label: 'Papers' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
];
const ids = ['top', ...nav.map((n) => n.id)];

export function TopBar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return undefined;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <header className={`top ${open ? 'is-open' : ''}`}>
      <div className="top-inner">
        <a className="top-name" href="#top" onClick={() => setOpen(false)}>
          Maryam Mustafa
        </a>
        <nav aria-label="Sections" className="top-nav">
          <ul>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="top-menu"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div className="top-ink" aria-hidden="true" />
    </header>
  );
}

export function Hero() {
  const field = usePointerVars<HTMLDivElement>();
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <Reveal className="hero-meta">
          <span>The Interactive Media Lab</span>
          <span>Lahore University of Management Sciences</span>
          <span>Field Journal · 2026</span>
        </Reveal>
        <div className="hero-rule" aria-hidden="true" />

        <div className="hero-grid">
          <div className="hero-text">
            <Reveal delay={80}>
              <h1 className="hero-title">
                Maryam
                <br />
                <em>Mustafa</em>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="hero-dek">
                Associate Professor of Computer Science at LUMS. She designs technology <em>with</em>, not for, the
                women and communities it is meant to serve.
              </p>
            </Reveal>
            <Reveal delay={240} className="hero-roles">
              {roles.map((r) => (
                <div key={r.org} className="hero-role">
                  <span className="hero-role-title">{r.title}</span>
                  {r.href ? <Ext href={r.href}>{r.org}</Ext> : <span className="hero-role-org">{r.org}</span>}
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delay={200} className="hero-portrait">
            <figure>
              <div className="portrait-frame">
                <img src="/maryam-mustafa.jpg" width={288} height={288} alt="Dr. Maryam Mustafa" />
              </div>
              <figcaption>
                PhD, TU Braunschweig · MS, Cornell (Fulbright) · BSc, LUMS
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      {/* The printed field: hovering re-prints the cloth in madder red under the pointer. */}
      <div ref={field} className="hero-field" aria-hidden="true">
        <div className="hero-field-red" />
      </div>
      <PrintBand segments={16} />
    </section>
  );
}
