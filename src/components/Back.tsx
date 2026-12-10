import { useState } from 'react';
import { journey, links, people, press, recognition, talks, teaching, voices } from '../data/content';
import { Ext, Kicker, PrintBand, PullQuote, Reveal } from './ui';

export function Lab() {
  const moved = people.alumni.filter((a) => a.next);
  return (
    <section id="lab" className="section">
      <PullQuote quote={voices[2].quote} source={voices[2].source} />
      <div className="wrap">
        <Reveal className="section-head">
          <Kicker>The masthead</Kicker>
          <h2 className="section-title">
            The Interactive Media <em>Lab.</em>
          </h2>
          <p className="section-dek">
            Students and researchers co-author most of this work, then carry it on to graduate programmes around the
            world.
          </p>
        </Reveal>

        <div className="masthead">
          <Reveal className="masthead-col">
            <h3>PhD</h3>
            <ul>{people.phd.map((n) => <li key={n}>{n}</li>)}</ul>
            <h3>Research associates</h3>
            <ul>{people.associates.map((n) => <li key={n}>{n}</li>)}</ul>
          </Reveal>
          <Reveal delay={60} className="masthead-col">
            <h3>Research assistants</h3>
            <ul>{people.assistants.map((n) => <li key={n}>{n}</li>)}</ul>
          </Reveal>
          <Reveal delay={120} className="masthead-col masthead-col--wide">
            <h3>Dispatches: where alumni went</h3>
            <ul className="dispatch">
              {moved.map((a) => (
                <li key={a.name}>
                  <span>{a.name}</span>
                  <span className="dispatch-to">{a.next}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Video({ id, title, host }: { id: string; title: string; host: string }) {
  const [play, setPlay] = useState(false);
  return (
    <figure className="video">
      <div className="video-frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-poster" onClick={() => setPlay(true)} aria-label={`Play: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="video-play" aria-hidden="true">
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span className="mini-label">{host}</span>
        {title}
      </figcaption>
    </figure>
  );
}

export function Press() {
  const videos = talks.filter((t) => t.youtube);
  return (
    <section id="press" className="section press-section">
      <div className="wrap">
        <Reveal className="section-head">
          <Kicker>In print & on stage</Kicker>
          <h2 className="section-title">
            Talks, press <em>and recognition.</em>
          </h2>
        </Reveal>

        <div className="press-grid">
          <div>
            <div className="videos">
              {videos.map((v, i) => (
                <Reveal key={v.youtube} delay={i * 80}>
                  <Video id={v.youtube!} title={v.title} host={v.host} />
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mini-label">Recognition</p>
              <ul className="honours">
                {recognition.map((r) => (
                  <li key={r.title}>
                    <span className="honour-when">{r.when || '·'}</span>
                    <span>
                      <strong>{r.title}</strong> {r.note}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={80} className="clippings">
            <p className="mini-label">Clippings</p>
            <ul>
              {press.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    <span className="clip-outlet">{p.outlet}</span>
                    <span className="clip-title">{p.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="lower-grid">
          <Reveal>
            <p className="mini-label">Teaching</p>
            <table className="courses">
              <tbody>
                {teaching.map((c) => (
                  <tr key={c.code + c.where}>
                    <th scope="row">{c.code}</th>
                    <td>
                      {c.name}
                      <small>
                        {c.level}, {c.where} · {c.when}
                      </small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal delay={80}>
            <p className="mini-label">The path here</p>
            <ol className="path">
              {journey.map((j) => (
                <li key={j.when}>
                  <span>{j.when}</span>
                  <span>
                    {j.title}
                    <small>{j.place}</small>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Colophon() {
  const [copied, setCopied] = useState(false);
  // Put together at runtime, so the address isn't sitting in the HTML for scrapers.
  const email = () => ['maryam_mustafa', 'lums.edu.pk'].join('@');
  return (
    <footer id="contact" className="colophon">
      <PrintBand segments={16} />
      <div className="wrap colophon-grid">
        <Reveal>
          <Kicker>Correspondence</Kicker>
          <h2 className="colophon-title">
            Write to <em>Dr. Mustafa.</em>
          </h2>
          <div className="colophon-actions">
            <button type="button" className="btn btn-ink" onClick={() => (window.location.href = `mailto:${email()}`)}>
              Send an email
            </button>
            <button
              type="button"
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
          </div>
          <p className="fine">maryam_mustafa [at] lums [dot] edu [dot] pk</p>
        </Reveal>
        <Reveal delay={80} className="colophon-cols">
          <div>
            <p className="mini-label">Office</p>
            <p>
              <Ext href={links.department}>Department of Computer Science</Ext>
              <br />
              Syed Babar Ali School of Science and Engineering
              <br />
              LUMS, DHA Lahore Cantt. 54792, Pakistan
            </p>
          </div>
          <div>
            <p className="mini-label">Elsewhere</p>
            <p className="stack">
              <Ext href={links.scholar}>Google Scholar</Ext>
              <Ext href={links.lums}>LUMS profile</Ext>
              <Ext href={links.awaaz}>Awaaz-e-Sehat</Ext>
              <Ext href={links.hub}>National AI Hub</Ext>
            </p>
          </div>
        </Reveal>
      </div>
      <div className="wrap colophon-foot">
        <span>© {new Date().getFullYear()} Maryam Mustafa</span>
        <span>Set in Newsreader and Instrument Sans. Patterns after Ajrak, the block-printed cloth of Sindh.</span>
      </div>
    </footer>
  );
}
