import { useMemo, useState, type CSSProperties } from 'react';
import { links, publications, themes, type Publication, type ThemeId } from '../data/content';
import { Ext, Kicker, Reveal } from './ui';

export type ThemeFilter = 'all' | ThemeId;

const cite = (p: Publication) => `${p.authors}. ${p.year}. ${p.title}. ${p.venue}.${p.url ? ' ' + p.url : ''}`;

const mark = (authors: string) =>
  authors.split(/(Maryam Mustafa)/).map((part, i) => (part === 'Maryam Mustafa' ? <strong key={i}>{part}</strong> : part));

/** The publication list as a library card catalogue: tabs per theme, one card per paper. */
export default function PaperIndex({ theme, setTheme }: { theme: ThemeFilter; setTheme: (t: ThemeFilter) => void }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications
      .filter((p) => theme === 'all' || p.themes.includes(theme))
      .filter((p) => !q || `${p.title} ${p.authors} ${p.venue} ${p.short} ${p.year}`.toLowerCase().includes(q))
      .sort((a, b) => b.year - a.year);
  }, [theme, query]);

  const count = (t: ThemeFilter) => (t === 'all' ? publications.length : publications.filter((p) => p.themes.includes(t)).length);

  const copy = async (p: Publication) => {
    try {
      await navigator.clipboard.writeText(cite(p));
      setCopied(p.title);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const tabs: ThemeFilter[] = ['all', 'health', 'privacy', 'gender', 'finance', 'ai', 'perception'];

  return (
    <section id="papers" className="section index">
      <div className="wrap">
        <Reveal className="section-head">
          <Kicker>The index</Kicker>
          <h2 className="section-title">
            {publications.length} papers, <em>catalogued.</em>
          </h2>
          <p className="section-dek">
            CHI, CSCW, USENIX Security, SOUPS, CCS, UbiComp, IEEE VR and more. Pick a drawer, or search. For the latest
            list see <Ext href={links.scholar}>Google Scholar</Ext>.
          </p>
        </Reveal>

        <div className="drawers" role="tablist" aria-label="Filter papers by theme">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={theme === t}
              className={`drawer ${theme === t ? 'is-open' : ''}`}
              onClick={() => setTheme(t)}
            >
              <span>{t === 'all' ? 'All papers' : themes[t].label}</span>
              <small>{count(t)}</small>
            </button>
          ))}
        </div>

        <div className="index-tools">
          <label className="search">
            <span className="sr-only">Search papers</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, co-author, venue or year"
            />
          </label>
          <p className="index-count" aria-live="polite">
            {list.length} {list.length === 1 ? 'card' : 'cards'}
          </p>
        </div>

        {list.length === 0 && <p className="empty">No cards in this drawer match. Try another word.</p>}
        <ul className="cards">
          {list.map((p, i) => (
            <li key={p.title} className="card" style={{ '--i': Math.min(i, 8) } as CSSProperties}>
              <div className="card-top">
                <span className="card-call">
                  {p.short} · {p.year}
                </span>
                {p.kind === 'article' && <span className="card-kind">Essay</span>}
              </div>
              <h3 className="card-title">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              <p className="card-authors">{mark(p.authors)}</p>
              <p className="card-venue">{p.venue}</p>
              <div className="card-foot">
                <span className="card-tags">{p.themes.map((t) => themes[t].label).join(' · ')}</span>
                <button type="button" className="text-btn" onClick={() => copy(p)}>
                  {copied === p.title ? 'Copied' : 'Cite'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
