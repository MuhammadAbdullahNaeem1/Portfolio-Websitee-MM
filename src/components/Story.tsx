import { themes, awaaz, hub, links, type ThemeId } from '../data/content';
import { Reveal, Eyebrow, Counter, ExtLink } from './ui';
import { useMicLevel } from '../hooks';
import { pulseAt, pulseAtLocal, sceneStore } from '../scene/store';
import { projectCity, MAP_TILT } from '../scene/shapes';

const themeOrder: ThemeId[] = ['health', 'privacy', 'gender', 'finance', 'ai', 'perception'];

export function Research({ onTheme }: { onTheme: (t: ThemeId) => void }) {
  const ping = () => pulseAt(sceneStore.groupX + (Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 2.5);
  return (
    <section id="research" className="section" data-shape="1" data-side="left">
      <div className="container">
        <div className="col col--left col--wide">
          <Reveal>
            <Eyebrow index="02">Research</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2">
              Designing <em>with</em> communities, not just for them.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead lead--sm">
              Her lab studies how gender, religion, family and infrastructure shape the way people in Pakistan and
              beyond use, avoid or are harmed by technology, then builds systems that fit those realities.
            </p>
          </Reveal>
          <div className="theme-grid">
            {themeOrder.map((id, i) => (
              <Reveal key={id} delay={160 + i * 60}>
                <button className="theme-card" onMouseEnter={ping} onFocus={ping} onClick={() => onTheme(id)}>
                  <span className={`theme-dot theme-dot--${id}`} />
                  <span className="theme-label">{themes[id].label}</span>
                  <span className="theme-blurb">{themes[id].blurb}</span>
                  <span className="theme-go">See papers →</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Awaaz() {
  const mic = useMicLevel();
  return (
    <section id="awaaz" className="section" data-shape="2" data-side="right">
      <div className="container">
        <div className="col col--right col--wide">
          <Reveal>
            <Eyebrow index="03">Founder · Awaaz-e-Sehat</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2">
              <span lang="ur" className="urdu" dir="rtl">
                آوازِ صحت
              </span>
              The voice of health.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead lead--sm">
              A speech-first AI assistant for maternal health workers. Records that used to be skipped or scribbled
              are spoken instead, in the language of the consultation, and risks are flagged while there is still
              time to act.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <ol className="steps">
              {awaaz.steps.map((s, i) => (
                <li key={s.k}>
                  <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="step-k">{s.k}</span>
                  <span className="step-d">{s.d}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={200}>
            <div className="stats">
              {awaaz.stats.map((s) => (
                <div key={s.label} className="stat">
                  <Counter value={s.value} suffix={s.suffix} />
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <p className="fine">{awaaz.statsNote}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mic" data-no-pulse>
              {mic.state === 'on' ? (
                <button className="btn btn--solid mic-btn is-live" onClick={mic.stop}>
                  <span className="mic-dot" /> Listening. Tap to stop
                </button>
              ) : (
                <button className="btn mic-btn" onClick={mic.start} disabled={mic.state === 'starting'}>
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <rect x="5.5" y="1.5" width="5" height="9" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M3 8a5 5 0 0 0 10 0M8 13v2" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  Speak to the waveform
                </button>
              )}
              <p className="fine">
                {mic.state === 'denied'
                  ? 'Microphone access was blocked, so the waveform keeps its own rhythm.'
                  : mic.state === 'unsupported'
                    ? 'This browser cannot share a microphone here.'
                    : 'Say anything, in any language. Audio is analysed in your browser and never recorded or sent.'}
              </p>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p className="funders">
              <span>Supported by</span> {awaaz.funders.join(' · ')}
            </p>
            <div className="inline-links">
              <ExtLink href={links.awaaz}>awaazesehat.com</ExtLink>
              <ExtLink href="https://doi.org/10.1145/3790115">UbiComp 2026 paper</ExtLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Hub() {
  return (
    <section id="hub" className="section" data-shape="3" data-side="left">
      <div className="container">
        <div className="col col--left col--wide">
          <Reveal>
            <Eyebrow index="04">Director · National AI Hub</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2">
              From one pilot to a <em>national</em> network.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead lead--sm">
              Pakistan's first nationally coordinated AI Hub, a partnership between LUMS and Aga Khan University
              supported by the Gates Foundation. Its flagship focus is maternal, newborn and child health: moving AI
              past pilots and into national care pathways, in {hub.languages.slice(0, -1).join(', ')} and{' '}
              {hub.languages.at(-1)}.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <ul className="places" aria-label="Places on the map">
              {hub.places.map((p) => {
                const ping = () => {
                  const [x, y] = projectCity(p.name);
                  pulseAtLocal(x, y, MAP_TILT);
                };
                return (
                  <li key={p.name}>
                    <button onMouseEnter={ping} onFocus={ping} onClick={ping}>
                      <span className="place-name">{p.name}</span>
                      <span className="place-note">{p.note}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal delay={200}>
            <ol className="milestones">
              {hub.milestones.map((m) => (
                <li key={m.when}>
                  <span className="ms-when">{m.when}</span>
                  <span className="ms-what">{m.what}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={240} className="inline-links">
            <ExtLink href={links.hub}>thenationalaihub.com</ExtLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
