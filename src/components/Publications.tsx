import { useMemo, useState } from 'react';
import { publications, themes, links, type ThemeId, type Publication } from '../data/content';
import { Reveal, Eyebrow, ExtLink } from './ui';

export type ThemeFilter = 'all' | ThemeId;

const highlightAuthor = (authors: string) =>
  authors.split(/(Maryam Mustafa)/).map((part, i) => (part === 'Maryam Mustafa' ? <strong key={i}>{part}</strong> : part));

const cite = (p: Publication) => `${p.authors}. ${p.year}. ${p.title}. ${p.venue}.${p.url ? ' ' + p.url : ''}`;

export default function Publications({ theme, setTheme }: { theme: ThemeFilter; setTheme: (t: ThemeFilter) => void }) {
  const [query, setQuery] = useState('');
  const [year, setYear] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const byTheme = useMemo(
    () => publications.filter((p) => theme === 'all' || p.themes.includes(theme)),
    [theme],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return byTheme
      .filter((p) => (year ? p.year === year : true))
      .filter((p) => !q || `${p.title} ${p.authors} ${p.venue} ${p.short}`.toLowerCase().includes(q))
      .sort((a, b) => b.year - a.year);
  }, [byTheme, query, year]);

  const years = useMemo(() => {
    const ys = publications.map((p) => p.year);
    const min = Math.min(...ys);
    const max = Math.max(...ys);
    return Array.from({ length: max - min + 1 }, (_, i) => max - i).reverse();
  }, []);
  const countAll = (y: number) => publications.filter((p) => p.year === y).length;
  const countSel = (y: number) => byTheme.filter((p) => p.year === y).length;
  const peak = Math.max(...years.map(countAll));

  const groups = useMemo(() => {
    const m = new Map<number, Publication[]>();
    filtered.forEach((p) => m.set(p.year, [...(m.get(p.year) ?? []), p]));
    return [...m.entries()];
  }, [filtered]);

  const copy = async (p: Publication) => {
    try {
      await navigator.clipboard.writeText(cite(p));
      setCopied(p.title);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="publications" className="section section--flow" data-no-pulse>
      <div className="container">
        <Reveal>
          <Eyebrow index="06">Publications</Eyebrow>
        </Reveal>
        <Reveal delay={60} className="pub-head">
          <h2 className="h2">
            Sixteen years of <em>papers.</em>
          </h2>
          <p className="muted">
            CHI, CSCW, USENIX Security, SOUPS, CCS, UbiComp, IEEE VR and more. Filter by theme, click a year, or
            search. For the latest list see <ExtLink href={links.scholar}>Google Scholar</ExtLink>.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="pub-chart" role="group" aria-label="Publications per year. Select a year to filter.">
            {years.map((y) => {
              const all = countAll(y);
              const sel = countSel(y);
              return (
                <button
                  key={y}
                  className={`bar ${year === y ? 'is-on' : ''} ${all === 0 ? 'is-empty' : ''}`}
                  onClick={() => setYear(year === y ? null : y)}
                  disabled={all === 0}
                  aria-pressed={year === y}
                  aria-label={`${y}: ${sel} of ${all} papers`}
                  title={`${y}: ${all} item${all === 1 ? '' : 's'}`}
                >
                  <span className="bar-track">
                    <span className="bar-all" style={{ height: `${(all / peak) * 100}%` }} />
                    <span className="bar-sel" style={{ height: `${(sel / peak) * 100}%` }} />
                  </span>
                  <span className="bar-year">{String(y).slice(2)}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="pub-controls">
            <div className="chips" role="group" aria-label="Filter by theme">
              <button className={`chip ${theme === 'all' ? 'is-on' : ''}`} onClick={() => setTheme('all')} aria-pressed={theme === 'all'}>
                All
              </button>
              {(Object.keys(themes) as ThemeId[]).map((t) => (
                <button key={t} className={`chip ${theme === t ? 'is-on' : ''}`} onClick={() => setTheme(t)} aria-pressed={theme === t}>
                  <span className={`theme-dot theme-dot--${t}`} />
                  {themes[t].label}
                </button>
              ))}
            </div>
            <label className="search">
              <span className="sr-only">Search publications</span>
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <input
                type="search"
                placeholder="Search title, co-author, venue"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <p className="pub-count" aria-live="polite">
            Showing {filtered.length} of {publications.length}
            {year && (
              <>
                {' '}from {year} ·{' '}
                <button className="linkish" onClick={() => setYear(null)}>
                  all years
                </button>
              </>
            )}
          </p>
        </Reveal>

        <div className="pub-list">
          {groups.length === 0 && <p className="muted">No matches. Try another word or theme.</p>}
          {groups.map(([y, ps]) => (
            <div key={y} className="pub-year">
              <h3 className="pub-year-label">{y}</h3>
              <ul>
                {ps.map((p) => (
                  <li key={p.title} className="pub">
                    <div className="pub-meta">
                      {p.short && <span className="venue">{p.short}</span>}
                      {p.kind === 'article' && <span className="venue venue--soft">Essay / abstract</span>}
                      {p.themes.map((t) => (
                        <span key={t} className={`theme-dot theme-dot--${t}`} title={themes[t].label} />
                      ))}
                    </div>
                    <p className="pub-title">
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </p>
                    <p className="pub-authors">{highlightAuthor(p.authors)}</p>
                    <p className="pub-venue">
                      {p.venue}
                      <button className="linkish pub-cite" onClick={() => copy(p)}>
                        {copied === p.title ? 'Copied' : 'Copy citation'}
                      </button>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
