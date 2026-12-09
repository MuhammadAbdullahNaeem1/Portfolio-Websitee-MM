import { roles, links, journey } from '../data/content';
import { Reveal, Eyebrow, ExtLink } from './ui';

export function Hero() {
  return (
    <section id="top" className="section hero" data-shape="0" data-side="left">
      <div className="container">
        <div className="col col--left">
          <Reveal>
            <Eyebrow>Associate Professor · Computer Science · LUMS</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="display">
              Maryam
              <br />
              <em>Mustafa</em>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead">
              Human-computer interaction for the people technology usually forgets. From reading brain signals to
              building voice AI for maternal health in Pakistan.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ul className="roles">
              {roles.map((r) => (
                <li key={r.org}>
                  <span className="role-title">{r.title}</span>
                  {r.href ? <ExtLink href={r.href}>{r.org}</ExtLink> : <span>{r.org}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={320} className="hero-cta">
            <a className="btn btn--solid" href="#research">
              Explore the research
            </a>
            <a className="btn" href="#publications">
              Publications
            </a>
          </Reveal>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll. The field follows her work. Click anywhere to send a pulse.</span>
        <i />
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section" data-shape="0" data-side="right">
      <div className="container">
        <div className="col col--right">
          <Reveal>
            <Eyebrow index="01">Where it began</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2">
              Before voice, there were <em>brainwaves.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="about-head">
              <img
                src="/maryam-mustafa.jpg"
                width={288}
                height={288}
                alt="Portrait of Dr. Maryam Mustafa"
                className="portrait"
                loading="lazy"
              />
              <p>
                Her PhD at TU Braunschweig introduced <strong>ElectroEncephaloGraphics</strong>: using EEG to measure
                how people actually perceive rendered images, video artifacts and virtual characters. The lines on
                this screen are a nod to those signals.
              </p>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <p>
              Back home at LUMS the question changed from <em>how people perceive</em> to{' '}
              <em>who technology is built for</em>. Her work now considers the social and technical constraints of
              diverse populations, with a specific focus on gender. It spans maternal and mental health, financial
              inclusion, digital literacy and privacy.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ol className="journey">
              {journey.map((j) => (
                <li key={j.when}>
                  <span className="journey-when">{j.when}</span>
                  <span className="journey-what">
                    {j.title}
                    <small>{j.place}</small>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={300} className="inline-links">
            <ExtLink href={links.lums}>LUMS faculty profile</ExtLink>
            <ExtLink href={links.scholar}>Google Scholar</ExtLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
