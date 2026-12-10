import { awaaz, chapters, edgeLab, hub, hubLanguages, links, publications, voices, type Chapter } from '../data/content';
import { useInView } from '../hooks';
import { Ext, Kicker, PrintBand, PullQuote, Reveal } from './ui';
import type { CSSProperties } from 'react';

function ChapterBlock({ c, index, onPapers }: { c: Chapter; index: number; onPapers: (t: Chapter['themes'][number]) => void }) {
  const related = publications
    .filter((p) => p.kind !== 'article' && p.themes.some((t) => c.themes.includes(t)))
    .sort((a, b) => b.year - a.year)
    .slice(0, 3);
  return (
    <article id={c.id} className={`chapter ${index % 2 ? 'chapter--flip' : ''}`}>
      <Reveal className="chapter-numeral" as="div">
        <span aria-hidden="true">{c.numeral}</span>
      </Reveal>
      <div className="chapter-body">
        <Reveal>
          <p className="chapter-kicker">Chapter {c.numeral}</p>
          <h3 className="chapter-title">{c.title}</h3>
          <p className="chapter-dek">{c.dek}</p>
        </Reveal>
        <Reveal delay={80}>
          <p className="chapter-text dropcap">{c.body}</p>
        </Reveal>
        <Reveal delay={140} className="chapter-papers">
          <p className="mini-label">From the papers</p>
          <ul>
            {related.map((p) => (
              <li key={p.title}>
                <span className="paper-venue">
                  {p.short} {p.year}
                </span>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                ) : (
                  <span>{p.title}</span>
                )}
              </li>
            ))}
          </ul>
          <button type="button" className="text-btn" onClick={() => onPapers(c.themes[0])}>
            All {c.title.toLowerCase()} papers in the index →
          </button>
        </Reveal>
      </div>
    </article>
  );
}

export function Work({ onPapers }: { onPapers: (t: Chapter['themes'][number]) => void }) {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <Kicker>The work</Kicker>
          <h2 className="section-title">
            Four chapters of <em>human-centred</em> computing.
          </h2>
          <p className="section-dek">
            Her research sits in human-computer interaction and HCI for development, with a focus on gender: how the
            social and technical realities of a place shape what technology can do for the people in it.
          </p>
        </Reveal>
        {chapters.slice(0, 2).map((c, i) => (
          <ChapterBlock key={c.id} c={c} index={i} onPapers={onPapers} />
        ))}
      </div>
      <PullQuote quote={voices[0].quote} source={voices[0].source} href={voices[0].href} />
      <div className="wrap">
        {chapters.slice(2).map((c, i) => (
          <ChapterBlock key={c.id} c={c} index={i + 2} onPapers={onPapers} />
        ))}
      </div>
    </section>
  );
}

function Figure({ value, suffix, label, pct, tone }: { value: number; suffix: string; label: string; pct: number; tone: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className={`fig ${seen ? 'is-in' : ''}`} style={{ '--pct': pct, '--tone': tone } as CSSProperties}>
      <span className="fig-value">
        {value}
        <small>{suffix}</small>
      </span>
      <span className="fig-bar" aria-hidden="true">
        <i />
      </span>
      <span className="fig-label">{label}</span>
    </div>
  );
}

export function Awaaz() {
  return (
    <section id="awaaz" className="feature">
      <PrintBand segments={16} tone="red" />
      <div className="wrap feature-grid">
        <div className="feature-lead">
          <Reveal>
            <Kicker>Feature · Founder</Kicker>
            <h2 className="feature-title">
              <span lang="ur" dir="rtl" className="urdu">
                آوازِ صحت
              </span>
              Awaaz-e-Sehat, <em>the voice of health.</em>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="feature-dek dropcap">
              A speech-first AI assistant for maternal health workers. A consultation is spoken in the language it
              happens in; the system turns it into a structured medical record and flags risks such as pre-eclampsia
              and gestational diabetes while there is still time to act.
            </p>
          </Reveal>
          <Reveal delay={140} className="feature-figs">
            <Figure value={500} suffix="+" label="medical records created" pct={1} tone="var(--indigo)" />
            <Figure value={96} suffix="%" label="record accuracy" pct={0.96} tone="var(--madder)" />
            <Figure value={300} suffix="+" label="clinical red flags caught" pct={0.6} tone="var(--ochre)" />
          </Reveal>
          <p className="fine">{awaaz.statsNote}</p>
        </div>

        <aside className="feature-side">
          <Reveal delay={120}>
            <p className="mini-label">How it works</p>
            <ol className="steps">
              {awaaz.steps.map((s, i) => (
                <li key={s.k}>
                  <span className="step-n">{i + 1}</span>
                  <span>
                    <strong>{s.k}.</strong> {s.d}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={180}>
            <p className="mini-label">Supported by</p>
            <p className="funders">{awaaz.funders.join(' · ')}</p>
            <div className="link-row">
              <Ext href={links.awaaz}>awaazesehat.com</Ext>
              <Ext href="https://doi.org/10.1145/3790115">UbiComp 2026 paper</Ext>
            </div>
          </Reveal>
        </aside>
      </div>
      <PullQuote quote={voices[1].quote} source={voices[1].source} href={voices[1].href} />
    </section>
  );
}

export function Hub() {
  return (
    <section id="hub" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <Kicker>Director</Kicker>
          <h2 className="section-title">
            The National <em>AI Hub.</em>
          </h2>
          <p className="section-dek">
            Pakistan’s first nationally coordinated AI Hub: a partnership between LUMS and Aga Khan University,
            supported by the Gates Foundation, starting with maternal, newborn and child health.
          </p>
        </Reveal>

        <div className="hub-grid">
          <Reveal className="ledger" as="div">
            <p className="mini-label">The ledger, 2026</p>
            <table>
              <tbody>
                {hub.milestones.map((m) => (
                  <tr key={m.when}>
                    <th scope="row">{m.when}</th>
                    <td>{m.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <div className="hub-side">
            <Reveal delay={80}>
              <p className="mini-label">Working in four languages</p>
              <ul className="langs">
                {hubLanguages.map((l) => (
                  <li key={l.name}>
                    <span lang={l.name === 'Pashto' ? 'ps' : l.name === 'Sindhi' ? 'sd' : l.name === 'Punjabi' ? 'pnb' : 'ur'} dir="rtl">
                      {l.native}
                    </span>
                    <small>{l.name}</small>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={140}>
              <p className="mini-label">Partners across the provinces</p>
              <ul className="places">
                {hub.places.map((p) => (
                  <li key={p.name}>
                    <strong>{p.name}</strong>
                    <span>{p.note}</span>
                  </li>
                ))}
              </ul>
              <div className="link-row">
                <Ext href={links.hub}>thenationalaihub.com</Ext>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="edge-lab">
          <div className="edge-lab-head">
            <p className="mini-label">Also leading</p>
            <h3 className="edge-lab-title">
              The {edgeLab.name}
            </h3>
            <p className="edge-lab-line">{edgeLab.line}</p>
          </div>
          <div className="edge-lab-body">
            <p>{edgeLab.body}</p>
            <ul className="edge-conditions" aria-label="Conditions models are tested under">
              {edgeLab.conditions.map((c, i) => (
                <li key={c.k}>
                  <span className="edge-icon" aria-hidden="true">
                    {i === 0 ? <ThermoIcon /> : i === 1 ? <BatteryIcon /> : <SignalIcon />}
                  </span>
                  <strong>{c.k}</strong>
                  <span>{c.d}</span>
                </li>
              ))}
            </ul>
            <p className="edge-team">
              With {edgeLab.team.slice(0, -1).join(', ')} and {edgeLab.team.at(-1)}.{' '}
              <Ext href={edgeLab.href}>Global Edge AI Lab</Ext>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const ThermoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z" />
    <path d="M12 9v7" />
  </svg>
);
const BatteryIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <rect x="2" y="7" width="17" height="10" rx="2" />
    <path d="M22 11v2M5 10v4" />
  </svg>
);
const SignalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M4 20v-2M9 20v-6" />
    <path d="M14 20v-9M19 20V7" opacity="0.3" />
  </svg>
);

export function Archive() {
  const eeg = publications.filter((p) => p.themes.includes('perception')).sort((a, b) => a.year - b.year);
  return (
    <section className="archive">
      <div className="wrap archive-grid">
        <Reveal>
          <Kicker>From the archive</Kicker>
          <h2 className="archive-title">
            Before HCI4D, <em>brain signals.</em>
          </h2>
          <p className="archive-text">
            Her PhD at TU Braunschweig introduced <strong>ElectroEncephaloGraphics</strong>: using EEG to measure how
            people actually perceive rendered images, video artifacts and virtual characters. The habit it left is the
            one that runs through everything since: measure what people experience, not what systems assume.
          </p>
        </Reveal>
        <Reveal delay={100} className="archive-list">
          <ul>
            {eeg.slice(0, 6).map((p) => (
              <li key={p.title}>
                <span className="paper-venue">
                  {p.short} {p.year}
                </span>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
