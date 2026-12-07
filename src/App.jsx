import { useEffect, useMemo, useState } from 'react';
import { Icon } from './Icons.jsx';
import HeroCarousel from './HeroCarousel.jsx';
import {
  CustomCursor,
  ParticleField,
  RotatingText,
  ScrollProgress,
  usePointerEffects,
} from './effects.jsx';
import {
  profile,
  skills,
  experience,
  projects,
  education,
  languages,
  heroSlides,
  rotatingWords,
  marquee,
} from './data.js';

const YEAR = new Date().getFullYear();

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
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

/* Where the nav is: 'top' (transparent over the hero), 'hero' (dark glass while
   still over the hero) or 'page' (light glass over the light sections). */
function useNavMode() {
  const [mode, setMode] = useState('top');
  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const heroEnd = (document.getElementById('top')?.offsetHeight ?? 0) - 76;
      setMode(y <= 10 ? 'top' : y < heroEnd ? 'hero' : 'page');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return mode;
}

function Nav() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const mode = useNavMode();
  const active = useActiveSection(useMemo(() => NAV.map((n) => n.id), []));

  return (
    <header className={`nav nav--${mode}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" onClick={() => setOpen(false)}>
          <span className="nav__logo-mark">ON</span>
          <span>{profile.name}</span>
        </a>
        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`} aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'active' : ''}
              aria-current={active === n.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero board" id="top">
      <ParticleField />
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__hello">Hi, I'm</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">{profile.title}</p>
          <p className="hero__tagline">
            I design and build <RotatingText words={rotatingWords} />
            <br />
            end to end, from the systems behind them to the interfaces people use.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects" data-magnetic>
              View my work <Icon name="arrow" size={17} />
            </a>
            <a className="btn btn--ghost" href="#contact" data-magnetic>
              Get in touch
            </a>
          </div>
          <div className="hero__meta">
            <span className="hero__place">
              <Icon name="pin" size={17} /> {profile.location}
            </span>
            <span className="hero__social">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" size={17} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Icon name="github" size={17} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Icon name="mail" size={17} />
              </a>
              <a href={profile.phoneLink} aria-label={`Call ${profile.phone}`}>
                <Icon name="phone" size={17} />
              </a>
            </span>
          </div>
        </div>
        <div className="hero__photo">
          <div className="hero__photo-frame" data-tilt="10">
            <HeroCarousel slides={heroSlides} />
          </div>
          <div className="hero__chip" aria-hidden="true">
            <strong>10+</strong>
            <span>
              years building
              <br />
              software
            </span>
          </div>
          <div className="hero__badge">
            <span className="dot" /> Open to new opportunities
          </div>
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
            <span className="marquee__text">{m}</span>
            <span className="marquee__star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ kicker, title, lead }) {
  return (
    <div className={`section__head reveal ${lead ? 'section__head--split' : ''}`}>
      <div>
        <p className="section__kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {lead && <p className="section__lead">{lead}</p>}
    </div>
  );
}

/* Current time where Oana lives, so visitors in other time zones can plan a call. */
function LocalTime({ timeZone = 'Europe/Bucharest' }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const time = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(now);
  const zone = new Intl.DateTimeFormat('en-GB', { timeZone, timeZoneName: 'shortOffset' })
    .formatToParts(now)
    .find((p) => p.type === 'timeZoneName')?.value;
  return (
    <time className="clock" dateTime={now.toISOString()}>
      {time}
      {zone && <small>{zone}</small>}
    </time>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead kicker="About me" title="Building complete products, from interface to infrastructure" />
        <div className="bento">
          <article className="tile tile--about reveal">
            <div>
              {profile.about.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="tile__foot">
              <span className="status">
                <span className="dot" /> Open to new opportunities
              </span>
              <a className="link-arrow" href="#contact">
                Get in touch <Icon name="arrow" size={16} />
              </a>
            </div>
          </article>

          <article className="tile tile--years board reveal" data-tilt="8">
            <span className="tile__label">Experience</span>
            <strong>
              10<span>+</span>
            </strong>
            <p>years designing, building and shipping software</p>
          </article>

          <article className="tile reveal">
            <div className="tile__icon">
              <Icon name="cap" size={22} />
            </div>
            <span className="tile__label">Education · {education.period}</span>
            <h3>{education.degree}</h3>
            <p className="tile__accent">{education.school}</p>
          </article>

          <article className="tile reveal">
            <div className="tile__icon">
              <Icon name="globe" size={22} />
            </div>
            <span className="tile__label">Languages</span>
            <ul className="langs">
              {languages.map((l) => (
                <li key={l.name}>
                  <span>{l.name}</span>
                  <span className="pill">{l.level}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="tile reveal">
            <div className="tile__icon">
              <Icon name="clock" size={22} />
            </div>
            <span className="tile__label">My local time</span>
            <LocalTime />
            <p className="muted">{profile.location}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section--tint" id="skills">
      <div className="container skills-wrap">
        <SectionHead
          kicker="Skills"
          title="What I bring to a team"
          lead="The areas I work across, from the first idea to running in production."
        />
        <ul className="skill-list">
          {skills.map((g) => (
            <li className="skill-row reveal" key={g.group}>
              <h3 className="skill-row__name">
                <span className="skill-row__icon">
                  <Icon name={g.icon} size={20} />
                </span>
                {g.group}
              </h3>
              <div className="tags">
                {g.items.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead kicker="Experience" title="Where I've worked" />
        <ol className="xp">
          {experience.map((job) => {
            const [from, to] = job.period.match(/\d{4}/g) ?? [];
            return (
              <li className="xp__item reveal" key={job.company}>
                <div className="xp__when">
                  <span className="xp__years" aria-hidden="true">
                    {from}
                    <span>–</span>
                    {to}
                  </span>
                  <span className="xp__period">{job.period}</span>
                </div>
                <div>
                  <h3 className="xp__role">{job.role}</h3>
                  <p className="xp__company">{job.company}</p>
                  <ul className="xp__points">
                    {job.points.map((p) => (
                      <li key={p.slice(0, 30)}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section--tint" id="projects">
      <div className="container">
        <SectionHead
          kicker="Projects"
          title="Selected work"
          lead="A few of the kinds of products I build, from AI assistants to the platforms that keep them running."
        />
        <div className="projects">
          {projects.map((p) => (
            <article className="project reveal" key={p.name} data-tilt="6">
              <div className="project__cover">
                <img src={p.image} alt="" loading="lazy" />
              </div>
              <div className="project__body">
                <span className="project__icon">
                  <Icon name={p.icon} size={20} />
                </span>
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

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard not available (e.g. insecure context): the address stays selectable.
    }
  };
  return (
    <button
      type="button"
      className={`copy-btn ${copied ? 'is-copied' : ''}`}
      onClick={copy}
      aria-label={`Copy ${label.toLowerCase()}`}
    >
      <Icon name={copied ? 'check' : 'copy'} size={15} />
      <span className="copy-btn__text">{copied ? 'Copied' : 'Copy'}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied` : ''}
      </span>
    </button>
  );
}

function Contact() {
  return (
    <section className="contact board" id="contact">
      <div className="container contact__inner">
        <div className="reveal">
          <p className="section__kicker">Contact</p>
          <h2>Let's build something together</h2>
          <p className="contact__lead">
            I'm interested in senior and AI-focused engineering roles. Reach me by email or phone and
            I'll get back to you soon.
          </p>
        </div>
        <div className="contact__card reveal">
          <span className="contact__label">Email</span>
          <div className="contact__row">
            <a className="contact__value" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <CopyButton text={profile.email} label="Email address" />
          </div>
          <span className="contact__label">Phone</span>
          <div className="contact__row">
            <a className="contact__value" href={profile.phoneLink}>
              {profile.phone}
            </a>
            <CopyButton text={profile.phone} label="Phone number" />
          </div>
          <div className="contact__actions">
            <a className="btn btn--primary" data-magnetic href={`mailto:${profile.email}`}>
              <Icon name="mail" size={17} /> Email me
            </a>
            <a className="btn btn--ghost" data-magnetic href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={17} /> LinkedIn
            </a>
            <a className="btn btn--ghost" data-magnetic href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" size={17} /> GitHub
            </a>
          </div>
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
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>
            © {YEAR} {profile.name}
          </span>
          <a href="#top">
            Back to top <Icon name="arrowUp" size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}
