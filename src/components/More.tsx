import { useState } from 'react';
import { recognition, people, teaching, talks, press, links } from '../data/content';
import { Reveal, Eyebrow, ExtLink } from './ui';

export function Recognition() {
  return (
    <section id="recognition" className="section section--flow" data-shape="4" data-side="center">
      <div className="container">
        <Reveal>
          <Eyebrow index="05">Recognition</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="h2 h2--center">
            Work that travelled from Lahore <em>to the UN.</em>
          </h2>
        </Reveal>
        <div className="awards">
          {recognition.map((r, i) => (
            <Reveal key={r.title} delay={100 + i * 60} className="award">
              <span className="award-when">{r.when || '·'}</span>
              <h3>{r.title}</h3>
              <p>{r.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Lab() {
  const destinations = people.alumni.filter((a) => a.next);
  return (
    <section id="lab" className="section section--flow">
      <div className="container">
        <Reveal>
          <Eyebrow index="07">Interactive Media Lab</Eyebrow>
        </Reveal>
        <Reveal delay={60} className="split">
          <h2 className="h2">
            The people <em>behind the work.</em>
          </h2>
          <p className="muted">
            Students and researchers from the lab co-author most of these papers, then go on to graduate programmes
            around the world.
          </p>
        </Reveal>

        <div className="lab-grid">
          <Reveal delay={100} className="lab-col">
            <h3 className="lab-h">PhD student</h3>
            <ul className="names">{people.phd.map((n) => <li key={n}>{n}</li>)}</ul>
            <h3 className="lab-h">Research associates</h3>
            <ul className="names">{people.associates.map((n) => <li key={n}>{n}</li>)}</ul>
            <h3 className="lab-h">Research assistants</h3>
            <ul className="names">{people.assistants.map((n) => <li key={n}>{n}</li>)}</ul>
          </Reveal>
          <Reveal delay={160} className="lab-col lab-col--alumni">
            <h3 className="lab-h">Where alumni went next</h3>
            <ul className="alumni">
              {destinations.map((a) => (
                <li key={a.name}>
                  <span>{a.name}</span>
                  <span className="alumni-next">{a.next}</span>
                </li>
              ))}
            </ul>
            <p className="fine">
              Also: {people.alumni.filter((a) => !a.next).map((a) => a.name).join(', ')}.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <h3 className="sub-h">Teaching</h3>
          <div className="courses">
            {teaching.map((c) => (
              <div key={c.code + c.where} className="course">
                <span className="course-code">{c.code}</span>
                <span className="course-name">{c.name}</span>
                <span className="course-meta">
                  {c.level} · {c.where} · {c.when}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VideoCard({ id, title, host }: { id: string; title: string; host: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="video">
      <div className="video-frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="video-poster" onClick={() => setPlay(true)} aria-label={`Play: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="video-play" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22">
                <path d="M7 4.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <p className="video-host">{host}</p>
      <p className="video-title">{title}</p>
    </div>
  );
}

export function Media() {
  const videos = talks.filter((t) => t.youtube);
  const otherTalks = talks.filter((t) => !t.youtube);
  return (
    <section id="talks" className="section section--flow">
      <div className="container">
        <Reveal>
          <Eyebrow index="08">Talks &amp; press</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="h2">
            In her <em>own words,</em> and others'.
          </h2>
        </Reveal>
        <div className="videos">
          {videos.map((v, i) => (
            <Reveal key={v.youtube} delay={100 + i * 80}>
              <VideoCard id={v.youtube!} title={v.title} host={v.host} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <ul className="talk-list">
            {otherTalks.map((t) => (
              <li key={t.title}>
                <span className="talk-host">{t.host}</span>
                {t.href ? <ExtLink href={t.href}>{t.title}</ExtLink> : <span>{t.title}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={160}>
          <ul className="press">
            {press.map((p) => (
              <li key={p.href}>
                <a href={p.href} target="_blank" rel="noopener noreferrer">
                  <span className="press-outlet">{p.outlet}</span>
                  <span className="press-title">{p.title}</span>
                  <span className="press-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  // Assembled at runtime so the address is not sitting in the HTML for scrapers.
  const email = () => ['maryam_mustafa', 'lums.edu.pk'].join('@');
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <Eyebrow index="09">Contact</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="display display--sm">
            Let's build technology <em>that listens.</em>
          </h2>
        </Reveal>
        <Reveal delay={120} className="contact-row">
          <button
            className="btn btn--solid"
            onClick={() => {
              window.location.href = `mailto:${email()}`;
            }}
          >
            Email Dr. Mustafa
          </button>
          <button
            className="btn"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(email());
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              } catch {
                /* ignore */
              }
            }}
          >
            {copied ? 'Copied' : 'Copy address'}
          </button>
          <span className="muted">maryam_mustafa [at] lums [dot] edu [dot] pk</span>
        </Reveal>
        <Reveal delay={180} className="contact-grid">
          <div>
            <h3 className="lab-h">Office</h3>
            <p>
              <ExtLink href={links.department}>Department of Computer Science</ExtLink>
              <br />
              Syed Babar Ali School of Science and Engineering
              <br />
              LUMS, DHA Lahore Cantt. 54792, Pakistan
            </p>
          </div>
          <div>
            <h3 className="lab-h">Elsewhere</h3>
            <p className="stack">
              <ExtLink href={links.scholar}>Google Scholar</ExtLink>
              <ExtLink href={links.lums}>LUMS profile</ExtLink>
              <ExtLink href={links.awaaz}>Awaaz-e-Sehat</ExtLink>
              <ExtLink href={links.hub}>National AI Hub</ExtLink>
            </p>
          </div>
        </Reveal>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Maryam Mustafa</span>
        <span>Particles: EEG → community → voice → Pakistan. Built with Three.js.</span>
      </footer>
    </section>
  );
}
