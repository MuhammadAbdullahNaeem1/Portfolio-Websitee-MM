import { useCallback, useState } from 'react';
import { Hero, TopBar } from './components/Masthead';
import { Archive, Awaaz, Hub, Work } from './components/Journal';
import PaperIndex, { type ThemeFilter } from './components/Index';
import { Colophon, Lab, Press } from './components/Back';
import { useScrollInk } from './hooks';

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
        . Not yet Dr. Mustafa’s official site.
      </span>
      <button type="button" onClick={() => setOpen(false)} aria-label="Dismiss note">
        ×
      </button>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeFilter>('all');
  useScrollInk();

  const openPapers = useCallback((t: ThemeFilter) => {
    setTheme(t);
    document.getElementById('papers')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <a className="skip" href="#work">
        Skip to content
      </a>
      <TopBar />
      <main>
        <Hero />
        <Work onPapers={openPapers} />
        <Awaaz />
        <Hub />
        <Archive />
        <PaperIndex theme={theme} setTheme={setTheme} />
        <Lab />
        <Press />
      </main>
      <Colophon />
      <ProposalNote />
    </>
  );
}
