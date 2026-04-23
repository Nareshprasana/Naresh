import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Download,
  GitBranch,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Rocket,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'

const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

const strengths = [
  'Pixel-perfect UI',
  'Performance optimization',
  'Scalable frontend architecture',
  'Fast iteration using AI tools',
]

const skills = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Performance',
    icon: Rocket,
    items: ['Page Speed Optimization', 'Efficient Rendering', 'API Optimization'],
  },
  {
    title: 'Tools',
    icon: BriefcaseBusiness,
    items: ['Git', 'GitHub', 'Docker'],
  },
  {
    title: 'Development',
    icon: CheckCircle2,
    items: ['REST APIs', 'Component-Based Architecture', 'Cross-Browser Compatibility'],
  },
  {
    title: 'AI Tools',
    icon: Bot,
    items: ['ChatGPT', 'GitHub Copilot'],
  },
]

const experiences = [
  {
    role: 'Backend Developer',
    company: 'Investza',
    period: 'Apr 2025 - Present',
    location: 'Pune',
    points: [
      'Built APIs and improved performance by 30%',
      'Collaborated with frontend teams',
      'Automated workflows',
    ],
  },
  {
    role: 'Digital Transformation Developer',
    company: 'ELGI Equipment Limited',
    period: 'Feb 2023 - Sep 2023',
    location: 'Coimbatore',
    points: [
      'Built React app with responsive UI',
      'Improved engagement by 30%',
      'Translated design to code',
    ],
  },
]

const projects = [
  {
    title: 'AI-Powered Lead Management Web App',
    category: 'Next.js',
    description: 'A dashboard-first lead platform for teams that need fast handoffs and role-aware workflows.',
    highlights: [
      'Next.js app with dashboards',
      'Role-based UI',
      '30% performance improvement',
      'Reusable components',
    ],
  },
  {
    title: 'Wealth Tracker Web App',
    category: 'React',
    description: 'A secure finance interface with clear portfolio views, backend integration, and optimized data flows.',
    highlights: [
      'React + Spring Boot',
      'Data visualization dashboards',
      'Secure authentication',
      'Optimized API performance',
    ],
  },
]

const filters = ['All', 'React', 'Next.js']

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.theme === 'dark' || window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 800)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredProjects = useMemo(
    () => projects.filter((project) => activeFilter === 'All' || project.category === activeFilter),
    [activeFilter],
  )

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-zinc-50 text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-white">
        <div className="flex flex-col items-center gap-5">
          <div className="relative grid size-16 place-items-center rounded-full border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-900">
            <Sparkles className="size-7 animate-pulse text-teal-500" />
            <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-teal-500 motion-safe:animate-spin" />
          </div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Preparing portfolio</p>
        </div>
      </main>
    )
  }

  return (
    <div className="min-h-screen scroll-smooth bg-zinc-50 text-zinc-950 antialiased transition-colors dark:bg-zinc-950 dark:text-white">
      <Navbar
        isDark={isDark}
        menuOpen={menuOpen}
        setIsDark={setIsDark}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects
          activeFilter={activeFilter}
          filteredProjects={filteredProjects}
          setActiveFilter={setActiveFilter}
        />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

function Navbar({ isDark, menuOpen, setIsDark, setMenuOpen }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200/70 bg-zinc-50/85 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/80">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="grid size-10 place-items-center rounded-lg bg-zinc-950 text-sm font-bold text-white dark:bg-white dark:text-zinc-950">
            NP
          </span>
          <span className="hidden text-sm font-semibold sm:block">Naresh Prasanna J</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-white hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle dark mode"
            onClick={() => setIsDark((value) => !value)}
            className="grid size-10 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-700 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 lg:hidden dark:border-white/10 dark:bg-zinc-950">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-zinc-700 hover:bg-white dark:text-zinc-200 dark:hover:bg-white/10"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.16),transparent_32%),radial-gradient(circle_at_80%_12%,rgba(244,63,94,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.8),rgba(244,244,245,0))] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.18),transparent_32%),radial-gradient(circle_at_80%_12%,rgba(244,63,94,0.12),transparent_28%),linear-gradient(180deg,rgba(9,9,11,0.65),rgba(9,9,11,0))]" />
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-medium text-teal-700 shadow-sm dark:border-teal-400/20 dark:bg-white/5 dark:text-teal-300">
            <Sparkles className="size-4" />
            Frontend Developer
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-950 sm:text-5xl lg:text-7xl dark:text-white">
            Naresh Prasanna J
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-medium text-zinc-700 sm:text-2xl dark:text-zinc-200">
            Frontend Developer (React.js & Next.js) | AI-Powered Web Builder
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg dark:text-zinc-400">
            Frontend Developer with 1+ year of experience building responsive, high-performance web
            applications using React.js and Next.js.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight className="size-4" />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
              <Mail className="size-4" />
            </a>
            <a href="/Naresh_Prasanna_J_Resume.txt" download className="btn-ghost">
              <Download className="size-4" />
              Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: 'easeOut' }}
          className="relative"
        >
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-4 shadow-2xl shadow-zinc-200/70 dark:border-white/10 dark:bg-white/5 dark:shadow-black/30">
            <div className="rounded-[1.5rem] bg-zinc-950 p-5 text-white">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex gap-2">
                  <span className="size-3 rounded-full bg-rose-400" />
                  <span className="size-3 rounded-full bg-amber-300" />
                  <span className="size-3 rounded-full bg-teal-400" />
                </div>
                <span className="text-xs text-zinc-400">portfolio.jsx</span>
              </div>
              <pre className="overflow-hidden text-sm leading-7 text-zinc-300">
                <code>{`const developer = {
  name: 'Naresh Prasanna J',
  stack: ['React', 'Next.js', 'Tailwind'],
  focus: 'fast, polished web apps',
  superpower: 'AI-assisted iteration'
}`}</code>
              </pre>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {['30%', '1+', '5'].map((value, index) => (
                  <div key={value} className="rounded-xl bg-white/10 p-4">
                    <p className="text-2xl font-semibold">{value}</p>
                    <p className="mt-1 text-xs text-zinc-400">
                      {['faster apps', 'year exp.', 'skill areas'][index]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-300">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-950 sm:text-4xl dark:text-white">
            {title}
          </h2>
        </div>
        {children}
      </motion.div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="Building interfaces that feel fast, clear, and reliable.">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/5">
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            I focus on UI development, performance optimization, API integration, and AI-assisted
            development tools to ship polished frontend experiences with practical engineering discipline.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((strength) => (
            <div
              key={strength}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:border-teal-400/40"
            >
              <CheckCircle2 className="mb-4 size-6 text-teal-500" />
              <h3 className="font-semibold text-zinc-950 dark:text-white">{strength}</h3>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="A focused toolkit for modern product frontends.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ title, icon: Icon, items }) => (
          <article key={title} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
            <div className="mb-5 grid size-11 place-items-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300">
              <Icon className="size-5" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">{title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-md border border-zinc-200 px-3 py-1.5 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-300">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Practical delivery across APIs, automation, and React UI.">
      <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:h-full before:w-px before:bg-zinc-200 md:before:left-1/2 dark:before:bg-white/10">
        {experiences.map((item, index) => (
          <motion.article
            key={item.company}
            initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className={`relative pl-14 md:w-1/2 md:pl-0 ${index % 2 === 0 ? 'md:pr-10' : 'md:ml-auto md:pl-10'}`}
          >
            <span
              className={`absolute left-2 top-7 grid size-7 place-items-center rounded-full border-4 border-zinc-50 bg-teal-500 dark:border-zinc-950 ${
                index % 2 === 0 ? 'md:left-auto md:right-[-14px]' : 'md:left-[-14px]'
              }`}
            >
              {index % 2 !== 0 && <span className="hidden md:absolute md:left-0" />}
            </span>
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
              <p className="text-sm font-medium text-teal-600 dark:text-teal-300">{item.period} · {item.location}</p>
              <h3 className="mt-2 text-xl font-semibold text-zinc-950 dark:text-white">{item.role} - {item.company}</h3>
              <ul className="mt-5 space-y-3 text-zinc-600 dark:text-zinc-300">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

function Projects({ activeFilter, filteredProjects, setActiveFilter }) {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work with dashboards, secure flows, and reusable UI.">
      <div className="mb-7 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition ${
              activeFilter === filter
                ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-teal-300 hover:text-teal-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.title}
            layout
            className="group rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl dark:border-white/10 dark:bg-white/5 dark:hover:border-teal-400/40"
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <span className="rounded-md bg-teal-50 px-3 py-1 text-xs font-bold uppercase text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                  {project.category}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-zinc-950 dark:text-white">{project.title}</h3>
              </div>
              <ArrowRight className="mt-1 size-5 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-teal-500" />
            </div>
            <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-300">{project.description}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <div key={highlight} className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="size-5 shrink-0 text-teal-500" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic foundation in engineering and systems thinking.">
      <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-300">
          2020 - 2024
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-zinc-950 dark:text-white">
          B.E. Electronics and Communication Engineering
        </h3>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">Jansons Institute of Technology</p>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build a fast, polished web experience.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/5">
          <h3 className="text-xl font-semibold text-zinc-950 dark:text-white">Available for frontend work</h3>
          <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-300">
            Reach out for React.js, Next.js, Tailwind CSS, API integration, and performance-focused UI development.
          </p>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="btn-primary mt-7 w-fit">
            LinkedIn
            <BriefcaseBusiness className="size-4" />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ContactCard icon={Mail} label="Email" value="nareshprasanna965@gmail.com" href="mailto:nareshprasanna965@gmail.com" />
          <ContactCard icon={Phone} label="Phone" value="9751523487" href="tel:9751523487" />
          <ContactCard icon={MapPin} label="Location" value="Pune" />
          <ContactCard icon={BriefcaseBusiness} label="LinkedIn" value="Connect on LinkedIn" href="https://www.linkedin.com/" />
        </div>
      </div>
    </Section>
  )
}

function ContactCard({ icon: Icon, label, value, href }) {
  const content = (
    <div className="h-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 dark:border-white/10 dark:bg-white/5">
      <Icon className="mb-4 size-6 text-teal-500" />
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
      <p className="mt-1 break-words font-semibold text-zinc-950 dark:text-white">{value}</p>
    </div>
  )

  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  )
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
        <p>Copyright 2026 Naresh Prasanna J. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub" className="footer-icon">
            <GitBranch className="size-4" />
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="footer-icon">
            <BriefcaseBusiness className="size-4" />
          </a>
          <a href="mailto:nareshprasanna965@gmail.com" aria-label="Email" className="footer-icon">
            <Mail className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default App
