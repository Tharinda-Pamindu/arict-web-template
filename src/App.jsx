import { lazy, Suspense, useEffect, useState } from 'react'
import arictLogo from './assets/ARICT.png'
import './App.css'

const MatrixScene = lazy(() => import('./components/MatrixScene'))

function App() {
  const [showScene, setShowScene] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [preloaderExit, setPreloaderExit] = useState(false)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    setShowScene(true)
  }, [])

  useEffect(() => {
    const minDuration = 1300
    const startAt = performance.now()
    let releaseTimer

    const finishLoading = () => {
      const elapsed = performance.now() - startAt
      const remaining = Math.max(0, minDuration - elapsed)

      releaseTimer = window.setTimeout(() => {
        setPreloaderExit(true)

        window.setTimeout(() => {
          setIsLoading(false)
        }, 460)
      }, remaining)
    }

    if (document.readyState === 'complete') {
      finishLoading()
    } else {
      window.addEventListener('load', finishLoading, { once: true })
    }

    return () => {
      if (releaseTimer) {
        window.clearTimeout(releaseTimer)
      }
      window.removeEventListener('load', finishLoading)
    }
  }, [])

  useEffect(() => {
    if (isLoading) {
      document.body.classList.add('is-preloading')
    } else {
      document.body.classList.remove('is-preloading')
    }

    return () => {
      document.body.classList.remove('is-preloading')
    }
  }, [isLoading])

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('arict-theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme)
      return
    }

    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setTheme(systemPrefersDark ? 'dark' : 'light')
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('arict-theme', theme)
  }, [theme])

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Achievement', href: '#achievement' },
    { label: 'Events', href: '#events' },
    { label: 'About Us', href: '#about' },
    { label: 'For You', href: '#for-you' },
    { label: 'Contact', href: '#contact' },
  ]

  const achievements = [
    {
      tag: 'Hackathon',
      title: 'DEFCON 2023 - Capture The Flag 1st Place',
      date: 'Oct 2023',
      tone: 'tone-hackathon',
    },
    {
      tag: 'Robotics',
      title: 'National RoboBrawl Champion',
      date: 'Aug 2023',
      tone: 'tone-robotics',
    },
    {
      tag: 'Coding',
      title: 'Google Hash Code Finalists',
      date: 'Apr 2023',
      tone: 'tone-coding',
    },
    {
      tag: 'Design',
      title: 'Awwwards Site Of The Day',
      date: 'Jul 2023',
      tone: 'tone-design',
    },
    {
      tag: 'Coding',
      title: 'Top Open Source Contributor',
      date: 'Jan 2023',
      tone: 'tone-oss',
    },
  ]

  const members = [
    { name: 'Alex Mercer', role: 'President // System Admin', avatar: 'avatar-one' },
    { name: 'Sarah Chen', role: 'VP // Lead Architect', avatar: 'avatar-two' },
    { name: 'Marcus Rae', role: 'Sec Op // Head Of Cyber', avatar: 'avatar-three' },
    { name: 'Elara Voss', role: 'UI/UX // Visual Engineer', avatar: 'avatar-four' },
  ]

  const events = [
    {
      day: 'Oct 24',
      name: 'Web3 Workshop',
      summary: 'Introduction to decentralized applications and smart contracts.',
      cover: 'event-blue',
    },
    {
      day: 'Oct 26',
      name: 'AI Seminar: Neural Networks',
      summary: 'Deep dive into modern machine learning architectures.',
      cover: 'event-red',
    },
  ]

  const assets = [
    { type: 'Document', title: 'The ARICT Guide to Hackathon Winning...', meta: '2.4 MB' },
    { type: 'Repository', title: 'NextJS Boilerplate v4.0 - Society Standard', meta: 'Updated 2d ago' },
    { type: 'Recording', title: 'Workshop: Intro to Docker & Cloud Build', meta: '1h 45m' },
    { type: 'Design File', title: 'Cyberpunk UI Kit - ARICT Official Assets', meta: 'Figma' },
  ]

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="site-shell">
      {isLoading ? (
        <div className={`preloader ${preloaderExit ? 'is-exiting' : ''}`} role="status" aria-live="polite" aria-label="Loading ARICT website">
          <div className="preloader-content">
            <img className='brand-img' src={arictLogo} alt="ARICT logo" />
            <h2>Booting ARICT Grid</h2>
            <p>Initializing secure protocol...</p>
            <div className="preloader-progress" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      ) : null}

      {showScene ? (
        <Suspense fallback={null}>
          <MatrixScene />
        </Suspense>
      ) : null}

      <header className="topbar">
        <a className="brand" href="#home" aria-label="ARICT home">
          <div>
            <img className="brand-img" src={arictLogo} alt="ARICT logo" />
          </div>
        </a>

        <nav className="nav-grid" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <a className="cta-mini" href="#contact">
            Join The Core
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <p className="eyebrow">Initiating protocol v2.0</p>
          <h1 className="glitch-title">
            <span>Innovate.</span>
            <span>Disrupt.</span>
            <span>Build.</span>
          </h1>
          <p className="hero-copy">
            A high-energy, cyberpunk-inspired digital hub for the ARICT IT Society. Join the frontier of technological advancement.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              Join The Core
            </a>
            <a href="#for-you" className="btn-ghost">
              Explore Matrix
            </a>
          </div>
        </section>

        <section className="directory-section">
          <h2>System Directories</h2>
          <div className="directory-grid">
            <article className="directory-card">
              <h3>Events Protocol</h3>
              <p>Access the glowing calendar interface. Register for upcoming workshops, seminars, and exclusive tech meetups.</p>
            </article>
            <article className="directory-card">
              <h3>Core Archives</h3>
              <p>High-impact grid showcasing hackathon wins, major projects, and academic milestones achieved by the collective.</p>
            </article>
            <article className="directory-card">
              <h3>Resource Hub</h3>
              <p>Curated learning paths, external tutorials, and society-driven notes. Personalized dashboard available upon authentication.</p>
            </article>
          </div>
        </section>

        <section className="achievement-section" id="achievement">
          <div className="section-head split-head">
            <div>
              <h2>Archive Of Excellence</h2>
              <p>System records indicating major society milestones and victories.</p>
            </div>
            <div className="stats-pair">
              <div>
                <span>Hackathon Wins</span>
                <strong>14</strong>
              </div>
              <div>
                <span>Global Awards</span>
                <strong>5</strong>
              </div>
            </div>
          </div>

          <div className="achievement-grid">
            {achievements.map((item) => (
              <article className={`achievement-card ${item.tone}`} key={item.title}>
                <span>{item.tag}</span>
                <h3>{item.title}</h3>
                <small>{item.date}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="events-section" id="events">
          <div className="section-head">
            <h2>Upcoming Protocols</h2>
            <p>Select a date to view scheduled events.</p>
          </div>

          <div className="events-layout">
            <aside className="calendar-card">
              <h3>October 2023</h3>
              <div className="calendar-grid">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                  <span key={day}>{day}</span>
                ))}
                {Array.from({ length: 31 }, (_, i) => (
                  <button key={i + 1} className={i + 1 === 5 ? 'active-day' : ''} type="button">
                    {i + 1}
                  </button>
                ))}
              </div>
            </aside>

            <div className="event-list">
              {events.map((event) => (
                <article key={event.name} className="event-card">
                  <div className="event-copy">
                    <span>{event.day}</span>
                    <h3>{event.name}</h3>
                    <p>{event.summary}</p>
                    <button type="button">RSVP</button>
                  </div>
                  <div className={`event-cover ${event.cover}`} aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-head">
            <p className="eyebrow">System Manifesto</p>
            <h2>
              We engineer the future. ARICT IT Society is a collective of disruptors, builders, and innovators dedicated to pushing the boundaries of digital possibility.
            </h2>
          </div>

          <h3 className="sub-title">Core Committee_</h3>
          <div className="member-grid">
            {members.map((member) => (
              <article className="member-card" key={member.name}>
                <div className={`member-avatar ${member.avatar}`} aria-hidden="true" />
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="for-you-section" id="for-you">
          <aside className="dashboard-menu">
            <div className="profile-block">
              <h3>ARICT</h3>
              <span>sys_admin</span>
            </div>
            <a href="#for-you" className="menu-active">
              Learning Paths
            </a>
            <a href="#for-you">Society Notes</a>
            <a href="#for-you">Exclusive Perks</a>
            <a href="#for-you">Settings</a>
          </aside>

          <div className="dashboard-main">
            <h2>
              Initiating protocol: <span>[alex_dev]</span>
            </h2>
            <p>Accessing secure archive... connection stable.</p>

            <div className="directive-grid">
              <article>
                <span>Active Node</span>
                <h3>Advanced Web3 Architecture</h3>
                <p>Module 4: Smart Contract Auditing</p>
                <div className="progress-wrap">
                  <div style={{ width: '68%' }} />
                </div>
              </article>
              <article>
                <span>Queued</span>
                <h3>UI/UX Systems Engineering</h3>
                <p>Module 1: Component Architecture</p>
                <div className="progress-wrap muted-progress">
                  <div style={{ width: '12%' }} />
                </div>
              </article>
            </div>

            <h3 className="sub-title">Curated Assets</h3>
            <div className="asset-grid">
              {assets.map((asset) => (
                <article key={asset.title}>
                  <span>{asset.type}</span>
                  <h4>{asset.title}</h4>
                  <small>{asset.meta}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-form-wrap">
            <h2>Initiate Contact</h2>
            <p>Secure channel open. Awaiting transmission from operative.</p>

            <form>
              <label htmlFor="name">Designation (Name)</label>
              <input id="name" type="text" placeholder="Enter your handle..." />

              <label htmlFor="email">Comms Link (Email)</label>
              <input id="email" type="email" placeholder="you.name@domain.com" />

              <label htmlFor="message">Payload (Message)</label>
              <textarea id="message" rows="6" placeholder="Enter transmission data here..." />

              <button type="submit">Transmit Message</button>
            </form>
          </div>

          <aside className="contact-terminal">
            <p className="term-line">[+] Establishing secure connection... OK</p>
            <p className="term-line">[+] Decrypting coordinates... OK</p>
            <p className="term-line">[+] Retrieving comms logs... OK</p>

            <div>
              <h3>HQ Location</h3>
              <p>Computer Science Department, Building C, Sector 7G</p>
            </div>

            <div className="map-wrap">
              <iframe
                title="University location map"
                src="https://www.google.com/maps?q=Computer+Science+Department+Tech+University+Campus&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a href="https://www.google.com/maps?q=Computer+Science+Department+Tech+University+Campus" target="_blank" rel="noreferrer">
                Open In Google Maps
              </a>
            </div>

            <div>
              <h3>Direct Comms</h3>
              <p>ping@arictsociety.tech</p>
              <p>+1 (555) 019-8472</p>
            </div>
          </aside>
        </section>
      </main>

      <footer className="site-footer">
        <p>Privacy Protocol</p>
        <p>Terms Of Service</p>
        <small>© 2026 ARICT IT Society. All Systems Operational.</small>
      </footer>
    </div>
  )
}

export default App
