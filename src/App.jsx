import { useCallback, useEffect, useState } from 'react';
import { Icon } from './Icons.jsx';
import {
  CustomCursor,
  Lightbox,
  ParticleField,
  RotatingText,
  ScrollProgress,
  usePointerEffects,
} from './effects.jsx';
import {
  profile,
  stats,
  skills,
  experience,
  projects,
  education,
  languages,
  gallery,
  rotatingWords,
  marquee,
} from './data.js';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    // 'top' (the hero) is observed too, so no link is highlighted at the top of the page.
    ['top', ...ids].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || getSystemTheme(),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!localStorage.getItem('theme')) setTheme(getSystemTheme());
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = () => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  };

  return [theme, toggleTheme];
}

function Nav() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" onClick={() => setOpen(false)}>
          <span className="nav__logo-mark">ON</span>
          <span>{profile.name}</span>
        </a>
        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
          <button
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <ParticleField />
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">Hello, I'm</p>
          <h1 className="hero__name">{profile.name}</h1>
          <h2 className="hero__role">
            {profile.title}
          </h2>
          <p className="hero__tagline">
            I design and build <RotatingText words={rotatingWords} />
            <br />
            end to end, from the systems behind them to the interfaces people use.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#projects" data-magnetic>
              View my work <Icon name="arrow" size={16} />
            </a>
          </div>
          <div className="hero__meta">
            <span>
              <Icon name="pin" size={16} /> {profile.location}
            </span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github" size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={18} />
            </a>
            <a href={profile.phoneLink} aria-label={`Call ${profile.phone}`}>
              <Icon name="phone" size={18} />
            </a>
          </div>
        </div>
        <div className="hero__photo">
          <div className="hero__photo-frame" data-tilt="14">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            <span className="hero__photo-glare" aria-hidden="true" />
          </div>
          <div className="hero__badge">
            <span className="dot" /> Open to new opportunities
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title }) {
  return (
    <div className="section__head reveal">
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <SectionHead kicker="About me" title="Building complete products, from interface to infrastructure" />
        <div className="about__body reveal">
          {profile.about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <div className="stats reveal">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section--tint" id="skills">
      <div className="container">
        <SectionHead kicker="Skills" title="What I bring to a team" />
        <div className="skills">
          {skills.map((g) => (
            <div className="card skill-card reveal" key={g.group} data-tilt="6">
              <h3>{g.group}</h3>
              <div className="tags">
                {g.items.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead kicker="Experience" title="Where I've worked" />
        <ol className="timeline">
          {experience.map((job) => (
            <li className="timeline__item reveal" key={job.company}>
              <div className="timeline__dot" />
              <div className="card job">
                <div className="job__head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="job__company">{job.company}</p>
                  </div>
                  <span className="job__period">{job.period}</span>
                </div>
                <ul>
                  {job.points.map((p) => (
                    <li key={p.slice(0, 30)}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section--tint" id="projects">
      <div className="container">
        <SectionHead kicker="Projects" title="Selected work" />
        <div className="projects">
          {projects.map((p) => (
            <article className="card project reveal" key={p.name} data-tilt="6">
              <div className="project__cover">
                <img src={p.image} alt="" loading="lazy" />
              </div>
              <div className="project__body">
                <div className="project__icon">
                  <Icon name={p.icon} size={22} />
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((m, i) => (
          <span className="marquee__item" key={i}>
            {m}
            <span className="marquee__star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Gallery() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback(
    (step) => setOpen((i) => (i === null ? i : (i + step + gallery.length) % gallery.length)),
    [],
  );
  return (
    <section className="section" id="gallery">
      <div className="container">
        <SectionHead kicker="Gallery" title="A little more about me" />
        <div className="gallery">
          {gallery.map((g, i) => (
            <button
              type="button"
              className="gallery__item reveal"
              key={g.src}
              onClick={() => setOpen(i)}
              data-cursor="View"
              data-tilt="6"
              aria-label={`Open photo: ${g.caption}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
              <span className="gallery__caption">{g.caption}</span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox items={gallery} index={open} onClose={close} onNav={nav} />
    </section>
  );
}

function EducationLanguages() {
  return (
    <section className="section" id="education">
      <div className="container edu">
        <div className="card edu__card reveal">
          <div className="edu__icon">
            <Icon name="cap" size={22} />
          </div>
          <div>
            <p className="eyebrow">Education</p>
            <h3>{education.degree}</h3>
            <p className="edu__school">{education.school}</p>
            <p className="muted">{education.period}</p>
          </div>
        </div>
        <div className="card edu__card reveal">
          <div className="edu__icon">
            <Icon name="globe" size={22} />
          </div>
          <div>
            <p className="eyebrow">Languages</p>
            <ul className="langs">
              {languages.map((l) => (
                <li key={l.name}>
                  <span>{l.name}</span>
                  <span className="tag">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner reveal">
        <p className="eyebrow eyebrow--light">Contact</p>
        <h2>Let's build something together</h2>
        <p>
          I'm interested in senior and AI-focused engineering roles. You can reach me by email or
          phone — I'll get back to you soon.
        </p>
        <div className="contact__actions">
          <a className="btn btn--light" data-magnetic href={`mailto:${profile.email}`}>
            <Icon name="mail" size={18} /> {profile.email}
          </a>
          <a className="btn btn--outline-light" data-magnetic href={profile.phoneLink}>
            <Icon name="phone" size={18} /> {profile.phone}
          </a>
          <a className="btn btn--outline-light" data-magnetic href={profile.linkedin} target="_blank" rel="noreferrer">
            <Icon name="linkedin" size={18} /> LinkedIn
          </a>
          <a className="btn btn--outline-light" data-magnetic href={profile.github} target="_blank" rel="noreferrer">
            <Icon name="github" size={18} /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  usePointerEffects();
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Gallery />
        <EducationLanguages />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </>
  );
}
