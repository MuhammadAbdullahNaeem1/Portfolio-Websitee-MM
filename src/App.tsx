import { Component, lazy, Suspense, useCallback, useState, type ReactNode } from 'react';
import Nav from './components/Nav';
import { Hero, About } from './components/Hero';
import { Research, Awaaz, Hub } from './components/Story';
import Publications, { type ThemeFilter } from './components/Publications';
import { Recognition, Lab, Media, Contact } from './components/More';
import { usePointer, useScrollMorph } from './hooks';

const Scene = lazy(() => import('./scene/Scene'));

/** If WebGL or the 3D chunk fails, drop the background and keep the content. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function ProposalNote() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="proposal" role="note">
      <span>
        <strong>Design proposal</strong> by{' '}
        <a href="https://github.com/MuhammadAbdullahNaeem1" target="_blank" rel="noopener noreferrer">
          Muhammad Abdullah Naeem
        </a>
        . Not yet Dr. Mustafa's official site.
      </span>
      <button onClick={() => setOpen(false)} aria-label="Dismiss note">
        ×
      </button>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeFilter>('all');
  useScrollMorph();
  usePointer();

  const pickTheme = useCallback((t: ThemeFilter) => {
    setTheme(t);
    document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden="true" />
      <SceneBoundary>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </SceneBoundary>
      <Nav />
      <main>
        <Hero />
        <About />
        <Research onTheme={pickTheme} />
        <Awaaz />
        <Hub />
        <Recognition />
        <Publications theme={theme} setTheme={setTheme} />
        <Lab />
        <Media />
        <Contact />
      </main>
      <ProposalNote />
    </>
  );
}
