import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  GitBranch,
  Mail,
  MapPin,
  Menu,
  Phone,
  Shield,
  Terminal,
  X,
} from 'lucide-react'

const RESUME_PATH = '/Naresh_Prasanna_J_Resume.pdf'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const EXPERIENCES = [
  {
    role: 'Backend Developer',
    company: 'INVESTZA',
    period: 'April 2025 – May 2026',
    location: 'Pune, India',
    metrics: [
      { label: 'Processing Speed', value: '+30%' },
      { label: 'DB Performance', value: '+35%' },
    ],
    achievements: [
      'Developed Python backend services and data-processing workflows, improving processing speed by 30%.',
      'Built REST APIs, automation workflows, and Python-based data pipelines.',
      'Optimized PostgreSQL queries and indexes, improving database performance by 35%.',
      'Deployed applications on AWS EC2 and VPS using Nginx and PM2.',
      'Performed API testing, debugging, and production troubleshooting using Postman.',
      'Collaborated with cross-functional teams to deliver production application features.',
    ],
  },
  {
    role: 'Digital Transformation Intern',
    company: 'ELGI EQUIPMENT LIMITED',
    period: 'February 2023 – September 2023',
    location: 'Coimbatore, India',
    metrics: [
      { label: 'User Engagement', value: '+30%' },
      { label: 'AI Accuracy', value: '+35%' },
    ],
    achievements: [
      'Developed an interactive 3D web application using React, improving user engagement by 30%.',
      'Fine-tuned LLaMA-based models, contributing to a 35% improvement in AI response accuracy.',
      'Designed and tested prompt-based AI workflows, focusing on response reliability and safety.',
      'Conducted AI experiments and evaluations to assess model performance and improve response quality.',
      'Worked on combining frontend application development with AI-based capabilities.',
    ],
  },
]

const EXPERTISE_CATEGORIES = [
  {
    index: '01',
    category: 'AI & LLM ENGINEERING',
    summary: 'Model integration, prompt pipelines, autonomous agents, and parameter-efficient evaluation.',
    skills: [
      'LLM Integration',
      'Prompt Engineering',
      'AI Agents',
      'AI Workflow Automation',
      'LLaMA Fine-tuning and Evaluation',
    ],
  },
  {
    index: '02',
    category: 'BACKEND ENGINEERING',
    summary: 'High-throughput microservices, robust REST APIs, asynchronous queuing, and secure auth.',
    skills: [
      'Python',
      'FastAPI',
      'Flask',
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'Microservices',
    ],
  },
  {
    index: '03',
    category: 'AGENT DEVELOPMENT',
    summary: 'Cyclic state graphs, conditional routing, tool execution boundaries, and human-in-the-loop flows.',
    skills: [
      'LangGraph',
      'Graph-based Agent Orchestration',
      'API-based Workflow Integration',
    ],
  },
  {
    index: '04',
    category: 'FRONTEND ENGINEERING',
    summary: 'Modern reactive interfaces, component architecture, state management, and ergonomic tooling.',
    skills: ['React.js', 'Next.js', 'JavaScript'],
  },
  {
    index: '05',
    category: 'DATABASES',
    summary: 'Relational data modeling, index query optimization, schema migrations, and ORM abstractions.',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM'],
  },
  {
    index: '06',
    category: 'CLOUD & ENGINEERING TOOLS',
    summary: 'Production runtime hosting, reverse proxies, containerization, and automated workflows.',
    skills: [
      'AWS EC2',
      'Docker',
      'Nginx',
      'PM2',
      'Linux',
      'Git',
      'GitHub',
      'Postman',
      'n8n',
    ],
  },
  {
    index: '07',
    category: 'FORWARD DEPLOYED ENGINEERING',
    summary: 'Full-cycle engineering from client requirement mapping to rapid prototype, deployment, and triage.',
    skills: [
      'End-to-End Application Development',
      'System Integration',
      'Backend Automation',
      'Application Deployment',
      'Production Troubleshooting',
      'Cross-functional Collaboration',
    ],
  },
]

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'expertise', 'projects', 'education', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#E8E5DC] text-[#172A3A] selection:bg-[#F06449] selection:text-white font-body">
      {/* Structural Top Rule */}
      <div className="h-1 bg-[#172A3A] w-full" />

      {/* Navigation */}
      <Navigation
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main id="main-content">
        <HeroSection shouldReduceMotion={shouldReduceMotion} />
        <AboutSection />
        <ExperienceSection />
        <ExpertiseSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

function Navigation({ activeSection, menuOpen, setMenuOpen }) {
  return (
    <header className="sticky top-0 z-50 bg-[#E8E5DC] border-b border-[#172A3A]/15">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 flex h-18 items-center justify-between">
        {/* Editorial Brand Monogram */}
        <a
          href="#home"
          className="flex items-center gap-2.5 font-display text-sm tracking-tight text-[#172A3A] group"
          aria-label="Naresh Prasanna, home"
        >
          <span className="font-mono text-xs font-semibold px-2 py-1 bg-[#172A3A] text-[#E8E5DC] tracking-wider">
            NP
          </span>
          <span className="font-bold tracking-tight text-base uppercase">
            NARESH PRASANNA <span className="text-[#F06449] font-mono">//</span> JP
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative font-mono text-xs uppercase tracking-wider transition-colors py-1 ${
                  isActive
                    ? 'text-[#F06449] font-semibold'
                    : 'text-[#172A3A]/80 hover:text-[#172A3A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F06449]" />
                )}
              </a>
            )
          })}
          <a
            href={RESUME_PATH}
            download="Naresh_Prasanna_J_Resume.pdf"
            className="btn-vermilion text-xs !py-2 !px-3.5"
          >
            <Download className="size-3.5" />
            Resume
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden p-2 text-[#172A3A] border border-[#172A3A]/20 hover:border-[#172A3A]"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-b border-[#172A3A]/20 bg-[#E8E5DC] px-4 py-6"
        >
          <div className="max-w-[1320px] mx-auto flex flex-col gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#172A3A]/50">
              Navigation Index
            </span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-lg font-semibold tracking-tight text-[#172A3A] hover:text-[#F06449] transition-colors py-1 border-b border-[#172A3A]/10 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#F06449]">→</span>
              </a>
            ))}
            <div className="pt-2">
              <a
                href={RESUME_PATH}
                download="Naresh_Prasanna_J_Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="btn-vermilion w-full justify-center"
              >
                <Download className="size-4" />
                Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function HeroSection({ shouldReduceMotion }) {
  return (
    <section id="home" className="relative border-b border-[#172A3A]/15 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column: Asymmetric Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Professional Technical Label */}
              <div className="inline-flex items-center gap-2 mb-6 sm:mb-8 font-mono text-xs uppercase tracking-widest text-[#172A3A]/80 border-b border-[#172A3A]/20 pb-2">
                <span className="inline-block size-2 bg-[#F06449]" />
                <span>INDEPENDENT ENGINEER / INDIA</span>
              </div>

              {/* Editorial Large Headline */}
              <h1 className="font-display text-5xl sm:text-7xl xl:text-8xl font-bold tracking-tighter leading-[0.95] text-[#172A3A] uppercase">
                BUILDING
                <br />
                INTELLIGENT
                <br />
                <span className="text-[#172A3A] underline decoration-[#F06449] decoration-4 underline-offset-8">
                  SYSTEMS.
                </span>
              </h1>

              {/* Bio description with controlled line length */}
              <p className="mt-8 sm:mt-10 max-w-xl text-lg sm:text-xl leading-relaxed text-[#172A3A]/85 font-normal">
                I'm Naresh Prasanna, a <strong className="font-semibold text-[#172A3A]">Forward Deployed Engineer</strong> focused on AI integration, backend engineering, and practical software systems.
              </p>
            </div>

            {/* CTAs & Availability Metadata */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-[#172A3A]/15 flex flex-col sm:flex-row sm:items-center gap-4">
              <a href="#projects" className="btn-vermilion">
                <span>Explore My Work</span>
                <ArrowRight className="size-4" />
              </a>
              <a
                href={RESUME_PATH}
                download="Naresh_Prasanna_J_Resume.pdf"
                className="btn-navy-outline"
              >
                <Download className="size-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Technical Metadata Bar */}
            <div className="mt-10 pt-6 border-t border-[#172A3A]/10 grid grid-cols-2 sm:grid-cols-3 gap-6 font-mono text-xs text-[#172A3A]/70">
              <div>
                <span className="block text-[10px] uppercase text-[#172A3A]/50 mb-1">Location</span>
                <span className="font-medium text-[#172A3A]">Salem / Pune, India</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-[#172A3A]/50 mb-1">Focus Area</span>
                <span className="font-medium text-[#172A3A]">AI Agents & Systems</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[10px] uppercase text-[#172A3A]/50 mb-1">Status</span>
                <span className="font-medium text-[#F06449] flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[#F06449] animate-pulse" />
                  Available for Roles
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Engineering Diagram */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#DFDBCF] border border-[#172A3A]/20 p-6 sm:p-7 relative"
            >
              {/* Technical Diagram Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#172A3A]/20">
                <div className="flex items-center gap-2">
                  <Terminal className="size-4 text-[#F06449]" />
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#172A3A]">
                    SYSTEM_ARCH // TOPOLOGY
                  </span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 bg-[#172A3A] text-[#E8E5DC] font-medium uppercase">
                  ACTIVE_SPEC
                </span>
              </div>

              {/* Architectural Visual Blueprint */}
              <div className="mt-6 space-y-4">
                {/* Stage 1: Ingress API Gateway */}
                <div className="bg-[#E8E5DC] border border-[#172A3A]/25 p-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#172A3A]/70 mb-2">
                    <span className="font-semibold text-[#172A3A]">01 // API INGRESS</span>
                    <span className="text-[#F06449]">POST /v1/orchestrate</span>
                  </div>
                  <div className="font-mono text-xs text-[#172A3A] flex items-center justify-between">
                    <span className="truncate">FastAPI · JWT Auth · Rate Limiter</span>
                    <span className="text-[10px] bg-[#172A3A]/10 px-1.5 py-0.5">200 OK</span>
                  </div>
                </div>

                {/* Connection Conduit Line */}
                <div className="flex justify-center -my-2 relative z-10">
                  <div className="w-px h-5 bg-[#172A3A]/40 flex flex-col justify-between items-center">
                    <span className="size-1 bg-[#F06449]" />
                    <span className="size-1 bg-[#172A3A]" />
                  </div>
                </div>

                {/* Stage 2: LangGraph Agent Orchestrator */}
                <div className="bg-[#172A3A] text-[#E8E5DC] p-4 relative overflow-hidden">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#E8E5DC]/70 mb-3 border-b border-[#E8E5DC]/15 pb-2">
                    <span className="text-[#F06449] font-bold">02 // LANGGRAPH STATE GRAPH</span>
                    <span>CYCLES: 04</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                    <div className="border border-[#E8E5DC]/25 p-2 bg-[#E8E5DC]/5">
                      <span className="block text-[9px] text-[#E8E5DC]/60 uppercase">Node A</span>
                      <span className="font-semibold text-[#E8E5DC]">Planner</span>
                    </div>
                    <div className="border border-[#F06449] p-2 bg-[#F06449]/15">
                      <span className="block text-[9px] text-[#F06449] uppercase">Node B</span>
                      <span className="font-semibold text-[#E8E5DC]">Tool Loop</span>
                    </div>
                    <div className="border border-[#E8E5DC]/25 p-2 bg-[#E8E5DC]/5">
                      <span className="block text-[9px] text-[#E8E5DC]/60 uppercase">Node C</span>
                      <span className="font-semibold text-[#E8E5DC]">Verifier</span>
                    </div>
                  </div>
                  <div className="mt-3 font-mono text-[10px] text-[#E8E5DC]/70 flex items-center justify-between">
                    <span>Conditional Edge: Validated</span>
                    <span className="text-[#F06449] font-semibold">PASS</span>
                  </div>
                </div>

                {/* Connection Conduit Line */}
                <div className="flex justify-center -my-2 relative z-10">
                  <div className="w-px h-5 bg-[#172A3A]/40 flex flex-col justify-between items-center">
                    <span className="size-1 bg-[#172A3A]" />
                    <span className="size-1 bg-[#F06449]" />
                  </div>
                </div>

                {/* Stage 3: Data Engine & Asynchronous Worker */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#E8E5DC] border border-[#172A3A]/25 p-3">
                    <span className="block font-mono text-[10px] uppercase text-[#172A3A]/60">Storage Core</span>
                    <span className="font-mono text-xs font-semibold text-[#172A3A] block mt-1">PostgreSQL</span>
                    <span className="font-mono text-[10px] text-[#172A3A]/60 block mt-0.5">Optimized Indexes</span>
                  </div>
                  <div className="bg-[#E8E5DC] border border-[#172A3A]/25 p-3">
                    <span className="block font-mono text-[10px] uppercase text-[#172A3A]/60">Async Worker</span>
                    <span className="font-mono text-xs font-semibold text-[#172A3A] block mt-1">AWS EC2 / PM2</span>
                    <span className="font-mono text-[10px] text-[#172A3A]/60 block mt-0.5">Nginx Reverse Proxy</span>
                  </div>
                </div>
              </div>

              {/* Telemetry Bar */}
              <div className="mt-6 pt-4 border-t border-[#172A3A]/20 flex items-center justify-between font-mono text-[11px] text-[#172A3A]/80">
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 bg-[#F06449]" />
                  TELEMETRY: VERIFIED
                </span>
                <span>P99 &lt; 180MS</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  const highlights = [
    { title: 'AI & LLM Integration', desc: 'Connecting foundational LLMs into resilient operational systems, agents, and verified pipelines.' },
    { title: 'Backend Systems', desc: 'Designing production-ready Python services, FastAPI and Flask architectures, and secure REST endpoints.' },
    { title: 'Workflow Automation', desc: 'Eliminating repetitive friction with deterministic scripts, data processors, and n8n graph automations.' },
    { title: 'Application Deployment', desc: 'Packaging, deploying, and maintaining workloads across AWS EC2 and Linux VPS with Nginx and PM2.' },
  ]

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#172A3A]/15">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Index Marker */}
        <div className="font-mono text-xs text-[#F06449] uppercase tracking-widest mb-4">
          01 / ABOUT
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Headline & Meta */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#172A3A] uppercase leading-[1.05]">
              ENGINEERING
              <br />
              WITH PURPOSE.
            </h2>
            <div className="mt-6 pt-6 border-t border-[#172A3A]/20 font-mono text-xs text-[#172A3A]/70 space-y-2">
              <div className="flex justify-between">
                <span>TOTAL EXPERIENCE</span>
                <span className="font-semibold text-[#172A3A]">1 YEAR & 9 MONTHS</span>
              </div>
              <div className="flex justify-between">
                <span>SPECIALIZATION</span>
                <span className="font-semibold text-[#172A3A]">FORWARD DEPLOYED & AI</span>
              </div>
              <div className="flex justify-between">
                <span>DEGREE</span>
                <span className="font-semibold text-[#172A3A]">B.E. ELECTRONICS & COMM.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Body & Structural Highlights */}
          <div className="lg:col-span-7">
            <div className="space-y-6 text-base sm:text-lg leading-relaxed text-[#172A3A]/90">
              <p>
                Software developer with <strong className="font-semibold text-[#172A3A]">1 year and 9 months</strong> of combined experience in Python backend development, REST APIs, AI/LLM integration, and application deployment.
              </p>
              <p>
                Skilled in building backend services, automating workflows, optimizing databases, and troubleshooting applications.
              </p>
              <p>
                Interested in <strong className="font-semibold text-[#172A3A]">Forward Deployed Engineering</strong>, combining AI integration and practical problem-solving to bridge high-level model capabilities with customer-facing reliability.
              </p>
            </div>

            {/* Editorial Highlights Index (Not generic cards) */}
            <div className="mt-12 pt-8 border-t border-[#172A3A]/20">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#172A3A]/60 mb-6">
                CORE CAPABILITIES // DOMAIN FOCUS
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {highlights.map((item, idx) => (
                  <div key={item.title} className="border-l-2 border-[#172A3A] pl-4">
                    <span className="font-mono text-[11px] text-[#F06449] font-medium block">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display text-base font-bold text-[#172A3A] uppercase mt-0.5">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#172A3A]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-b border-[#172A3A]/15 bg-[#DFDBCF]/40">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="font-mono text-xs text-[#F06449] uppercase tracking-widest mb-4">
          02 / EXPERIENCE
        </div>

        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 pb-8 border-b border-[#172A3A]/20">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#172A3A] uppercase">
            PROFESSIONAL TIMELINE
          </h2>
          <span className="font-mono text-xs text-[#172A3A]/60 uppercase">
            CHRONOLOGICAL PRODUCTION ROLES
          </span>
        </div>

        {/* Professional Editorial Timeline */}
        <div className="divide-y divide-[#172A3A]/20">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.company}
              className="py-12 sm:py-16 grid lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Metadata & Dates */}
              <div className="lg:col-span-4">
                <span className="font-mono text-xs font-semibold px-2 py-1 bg-[#172A3A] text-[#E8E5DC] uppercase tracking-wider inline-block">
                  {exp.period}
                </span>
                <div className="mt-4">
                  <h3 className="font-display text-2xl font-bold text-[#172A3A] uppercase">
                    {exp.role}
                  </h3>
                  <div className="mt-1 font-mono text-sm font-medium text-[#F06449]">
                    {exp.company}
                  </div>
                  <div className="mt-1 font-mono text-xs text-[#172A3A]/60 flex items-center gap-1">
                    <MapPin className="size-3" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Key Metric Highlights */}
                {exp.metrics && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {exp.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="bg-[#E8E5DC] border border-[#172A3A]/20 px-3 py-2 font-mono"
                      >
                        <span className="block text-lg font-bold text-[#172A3A] leading-tight">
                          {m.value}
                        </span>
                        <span className="block text-[10px] uppercase text-[#172A3A]/60">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Achievements */}
              <div className="lg:col-span-8">
                <ul className="space-y-4">
                  {exp.achievements.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 text-base sm:text-lg text-[#172A3A]/90 leading-relaxed"
                    >
                      <span className="font-mono text-xs text-[#F06449] font-bold mt-1.5 shrink-0">
                        //
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExpertiseSection() {
  return (
    <section id="expertise" className="py-20 sm:py-28 border-b border-[#172A3A]/15">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="font-mono text-xs text-[#F06449] uppercase tracking-widest mb-4">
          03 / EXPERTISE
        </div>

        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 pb-8 border-b border-[#172A3A]/20">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#172A3A] uppercase">
              TECHNICAL INDEX
            </h2>
            <p className="mt-2 text-[#172A3A]/70 max-w-xl text-base">
              A structured index of engineered capabilities, languages, frameworks, and deployment practices.
            </p>
          </div>
          <span className="font-mono text-xs text-[#172A3A]/50 uppercase">
            07 CATEGORIES // VERIFIED STACK
          </span>
        </div>

        {/* Structured Technical Index (Not identical cards) */}
        <div className="divide-y divide-[#172A3A]/20 mt-4">
          {EXPERTISE_CATEGORIES.map((cat) => (
            <div
              key={cat.index}
              className="py-8 sm:py-10 grid lg:grid-cols-12 gap-6 items-start group hover:bg-[#DFDBCF]/30 px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors"
            >
              {/* Category Identifier */}
              <div className="lg:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-sm font-bold text-[#F06449]">
                  {cat.index} —
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#172A3A] tracking-tight uppercase">
                    {cat.category}
                  </h3>
                  <p className="mt-1 font-body text-xs text-[#172A3A]/70 leading-normal max-w-sm">
                    {cat.summary}
                  </p>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="lg:col-span-8 flex flex-wrap gap-2 pt-1">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 bg-[#DFDBCF] text-[#172A3A] border border-[#172A3A]/15 font-medium hover:border-[#172A3A] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-[#172A3A]/15 bg-[#DFDBCF]/30">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="font-mono text-xs text-[#F06449] uppercase tracking-widest mb-4">
          04 / SELECTED WORK
        </div>

        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 pb-8 border-b border-[#172A3A]/20">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#172A3A] uppercase">
              CASE STUDIES
            </h2>
            <p className="mt-2 text-[#172A3A]/70 max-w-xl text-base">
              Active engineering systems under continuous research and development.
            </p>
          </div>
          <span className="font-mono text-xs text-[#F06449] uppercase font-semibold flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#F06449]" />
            CURRENTLY IN DEVELOPMENT
          </span>
        </div>

        <div className="space-y-16 sm:space-y-24 mt-12">
          {/* CASE STUDY 01: VAPT */}
          <article className="border border-[#172A3A]/25 bg-[#E8E5DC] p-6 sm:p-10 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left Column: Narrative & Focus Areas */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs px-2.5 py-1 bg-[#172A3A] text-[#E8E5DC] font-semibold uppercase">
                      CASE STUDY // 01
                    </span>
                    <span className="font-mono text-xs text-[#F06449] font-semibold border border-[#F06449] px-2 py-0.5">
                      ● IN DEVELOPMENT
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#172A3A] uppercase mt-6 tracking-tight">
                    VAPT
                  </h3>
                  <p className="font-mono text-xs text-[#172A3A]/70 uppercase tracking-wider mt-1">
                    Vulnerability Assessment and Penetration Testing Platform
                  </p>

                  <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#172A3A]/90">
                    Developing a platform to organize and automate vulnerability assessment workflows, streamlining scan orchestration, vulnerability processing, and reporting.
                  </p>

                  {/* Tech stack badge list */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Python', 'Backend APIs', 'Database Integration', 'Security Testing'].map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 bg-[#DFDBCF] border border-[#172A3A]/20 font-medium text-[#172A3A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Technical Focus Checkpoints */}
                  <div className="mt-8 pt-6 border-t border-[#172A3A]/20">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#172A3A]/60 mb-4">
                      TECHNICAL FOCUS & ARCHITECTURAL SCOPE
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3 text-sm text-[#172A3A]/85 font-mono">
                      {[
                        'Scan orchestration',
                        'Vulnerability processing',
                        'Backend analysis workflows',
                        'Security reporting',
                        'Asynchronous processing',
                        'Authentication & authorization',
                        'Input validation',
                        'Tenant isolation',
                        'Audit logging',
                        'Sensitive-data protection',
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <span className="size-1.5 bg-[#F06449] shrink-0" />
                          <span className="text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#172A3A]/15 flex items-center justify-between font-mono text-xs text-[#172A3A]/60">
                  <span>REPOSITORY: PRIVATE ENGINE</span>
                  <span>STATUS: UNDER ACTIVE BUILD</span>
                </div>
              </div>

              {/* Right Column: Architectural Schematic Diagram */}
              <div className="lg:col-span-6 bg-[#DFDBCF] border border-[#172A3A]/25 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#172A3A]/20 font-mono text-xs">
                    <span className="font-bold text-[#172A3A] flex items-center gap-1.5">
                      <Shield className="size-4 text-[#F06449]" />
                      VAPT PIPELINE TOPOLOGY
                    </span>
                    <span className="text-[10px] text-[#172A3A]/60">v0.4.2_PRE</span>
                  </div>

                  {/* Visual Flow Stages */}
                  <div className="mt-5 space-y-3 font-mono text-xs">
                    <div className="p-3 bg-[#E8E5DC] border border-[#172A3A]/20">
                      <span className="text-[10px] text-[#F06449] uppercase font-bold block">
                        STAGE 01 — TARGET SCOPE & INGESTION
                      </span>
                      <p className="text-[11px] text-[#172A3A]/80 mt-1">
                        Endpoint sanitization, scope boundary check, tenant verification token validation.
                      </p>
                    </div>

                    <div className="text-center font-mono text-[10px] text-[#172A3A]/50">↓ ASYNC DISPATCH</div>

                    <div className="p-3 bg-[#E8E5DC] border border-[#172A3A]/20">
                      <span className="text-[10px] text-[#F06449] uppercase font-bold block">
                        STAGE 02 — WORKFLOW ORCHESTRATOR
                      </span>
                      <p className="text-[11px] text-[#172A3A]/80 mt-1">
                        Parallel test dispatch, port scan queue, passive header probing, rate-limited worker pool.
                      </p>
                    </div>

                    <div className="text-center font-mono text-[10px] text-[#172A3A]/50">↓ PARSING & SCORING</div>

                    <div className="p-3 bg-[#172A3A] text-[#E8E5DC]">
                      <span className="text-[10px] text-[#F06449] uppercase font-bold block">
                        STAGE 03 — SECURITY AUDIT & REPORT ENGINE
                      </span>
                      <p className="text-[11px] text-[#E8E5DC]/80 mt-1">
                        CVSS calculation, false-positive filtering, tenant-isolated encrypted audit log generation.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#172A3A]/20 flex items-center justify-between font-mono text-[11px] text-[#172A3A]/70">
                  <span>SECURITY ISOLATION: STRICT</span>
                  <span className="text-[#F06449] font-medium">CVE_LOOKUP: READY</span>
                </div>
              </div>
            </div>
          </article>

          {/* CASE STUDY 02: LANGGRAPH AI AGENT */}
          <article className="border border-[#172A3A]/25 bg-[#E8E5DC] p-6 sm:p-10 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left Column: Narrative & Focus Areas */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs px-2.5 py-1 bg-[#172A3A] text-[#E8E5DC] font-semibold uppercase">
                      CASE STUDY // 02
                    </span>
                    <span className="font-mono text-xs text-[#F06449] font-semibold border border-[#F06449] px-2 py-0.5">
                      ● IN DEVELOPMENT
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#172A3A] uppercase mt-6 tracking-tight">
                    LANGGRAPH AI AGENT PROJECT
                  </h3>
                  <p className="font-mono text-xs text-[#172A3A]/70 uppercase tracking-wider mt-1">
                    Graph-Based Agent Orchestration Architecture
                  </p>

                  <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#172A3A]/90">
                    Developing a project to gain practical experience with graph-based AI agent orchestration, structured workflows, and deterministic step transitions.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Python', 'LangGraph'].map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 bg-[#DFDBCF] border border-[#172A3A]/20 font-medium text-[#172A3A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#172A3A]/20">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#172A3A]/60 mb-4">
                      TECHNICAL FOCUS & INVESTIGATION
                    </h4>
                    <div className="space-y-3 font-mono text-xs text-[#172A3A]/85">
                      {[
                        'Agent workflow design: Defining cyclic state machines with typed message histories.',
                        'Graph-based orchestration: Managing branch conditions, fallback loops, and tools.',
                        'Structured AI workflows: Enforcing strict schema outputs (Pydantic) from non-deterministic LLMs.',
                        'Connecting processing steps: Seamless state passing between plan, act, and verify stages.',
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <span className="text-[#F06449] font-bold mt-0.5">0{idx + 1}.</span>
                          <span className="leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#172A3A]/15 flex items-center justify-between font-mono text-xs text-[#172A3A]/60">
                  <span>REPOSITORY: LABS / EXPERIMENTS</span>
                  <span>STATUS: ITERATIVE EVALUATION</span>
                </div>
              </div>

              {/* Right Column: LangGraph Cycle Blueprint */}
              <div className="lg:col-span-6 bg-[#DFDBCF] border border-[#172A3A]/25 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#172A3A]/20 font-mono text-xs">
                    <span className="font-bold text-[#172A3A] flex items-center gap-1.5">
                      <GitBranch className="size-4 text-[#F06449]" />
                      CYCLIC STATE GRAPH FLOW
                    </span>
                    <span className="text-[10px] text-[#172A3A]/60">LANGGRAPH_CORE</span>
                  </div>

                  <div className="mt-6 space-y-4 font-mono text-xs">
                    {/* Node 1 */}
                    <div className="p-3 bg-[#E8E5DC] border border-[#172A3A]/20 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-[#F06449] uppercase font-bold block">ENTRYPOINT</span>
                        <span className="font-semibold text-[#172A3A]">User Request State Ingestion</span>
                      </div>
                      <span className="text-[10px] bg-[#172A3A]/10 px-2 py-0.5">__START__</span>
                    </div>

                    <div className="text-center text-[10px] text-[#172A3A]/50">↓ Typed State Transfer</div>

                    {/* Node 2 */}
                    <div className="p-3 bg-[#172A3A] text-[#E8E5DC]">
                      <div className="flex items-center justify-between text-[10px] text-[#E8E5DC]/60 mb-1">
                        <span>PLANNER_NODE</span>
                        <span className="text-[#F06449]">REASONING</span>
                      </div>
                      <p className="text-[11px] text-[#E8E5DC]/90">
                        Evaluates tool requirements. Emits next action or terminates if goal reached.
                      </p>
                    </div>

                    {/* Conditional routing split */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-[#E8E5DC] border border-[#F06449] text-center">
                        <span className="text-[9px] uppercase text-[#F06449] font-bold block">CONDITIONAL EDGE</span>
                        <span className="font-semibold text-xs text-[#172A3A]">Tool Execution</span>
                        <span className="block text-[9px] text-[#172A3A]/60 mt-0.5">Loops back to Planner</span>
                      </div>
                      <div className="p-3 bg-[#E8E5DC] border border-[#172A3A]/25 text-center">
                        <span className="text-[9px] uppercase text-[#172A3A]/60 font-bold block">VERIFICATION</span>
                        <span className="font-semibold text-xs text-[#172A3A]">Format Assertion</span>
                        <span className="block text-[9px] text-[#172A3A]/60 mt-0.5">Emits to __END__</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#172A3A]/20 flex items-center justify-between font-mono text-[11px] text-[#172A3A]/70">
                  <span>CHECKPOINTER: IN-MEMORY</span>
                  <span className="text-[#F06449] font-medium">RECURSION_LIMIT: 25</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28 border-b border-[#172A3A]/15">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="font-mono text-xs text-[#F06449] uppercase tracking-widest mb-4">
          05 / EDUCATION
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#172A3A] uppercase leading-[1.05]">
              ACADEMIC
              <br />
              FOUNDATIONS.
            </h2>
            <p className="mt-4 text-[#172A3A]/70 text-base">
              Rigorous fundamentals in electronic systems, digital communications, and analytical problem-solving.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8">
            {/* Degree Record */}
            <div className="border-l-2 border-[#172A3A] pl-6 py-1">
              <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-[#172A3A] text-[#E8E5DC] uppercase tracking-wider inline-block">
                2020 – 2024
              </span>
              <h3 className="font-display text-2xl font-bold text-[#172A3A] uppercase mt-3">
                Bachelor of Engineering
              </h3>
              <p className="font-body text-base font-medium text-[#F06449] mt-0.5">
                Electronics and Communication Engineering
              </p>
              <p className="font-mono text-xs text-[#172A3A]/70 mt-2">
                Jansons Institute of Technology · Coimbatore, Tamil Nadu
              </p>
            </div>

            {/* Linguistic Capabilities */}
            <div className="pt-6 border-t border-[#172A3A]/20">
              <span className="font-mono text-xs uppercase tracking-widest text-[#172A3A]/60 block mb-3">
                COMMUNICATION LANGUAGES
              </span>
              <div className="flex flex-wrap gap-3 font-mono text-xs">
                <span className="bg-[#DFDBCF] px-3 py-1.5 border border-[#172A3A]/15 text-[#172A3A]">
                  Tamil <span className="text-[#172A3A]/50">(Native)</span>
                </span>
                <span className="bg-[#DFDBCF] px-3 py-1.5 border border-[#172A3A]/15 text-[#172A3A]">
                  English <span className="text-[#172A3A]/50">(Professional)</span>
                </span>
                <span className="bg-[#DFDBCF] px-3 py-1.5 border border-[#172A3A]/15 text-[#172A3A]">
                  Kannada <span className="text-[#172A3A]/50">(Conversational)</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [formStatus, setFormStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const subject = encodeURIComponent(String(formData.get('subject') || '').trim())
    const message = String(formData.get('message') || '').trim()

    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`)
    window.location.href = `mailto:nareshprasanna965@gmail.com?subject=${subject}&body=${body}`

    setFormStatus('Prefilled draft opened in your default email client. No background data is stored on this site.')
  }

  return (
    <section id="contact" className="py-20 sm:py-28 border-b border-[#172A3A]/15 bg-[#DFDBCF]/30">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="font-mono text-xs text-[#F06449] uppercase tracking-widest mb-4">
          06 / CONTACT
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Inquiries */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#172A3A] uppercase leading-[0.98]">
              HAVE A TECHNICAL
              <br />
              CHALLENGE IN MIND?
            </h2>
            <p className="mt-6 text-lg text-[#172A3A]/85">
              Let's connect. I'm actively interested in Forward Deployed Engineering, AI agent development, and robust backend roles.
            </p>

            {/* Direct Contact Links */}
            <div className="mt-8 space-y-4 font-mono text-xs">
              <a
                href="mailto:nareshprasanna965@gmail.com"
                className="flex items-center justify-between p-3.5 bg-[#E8E5DC] border border-[#172A3A]/20 hover:border-[#172A3A] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="size-4 text-[#F06449]" />
                  <span className="font-semibold text-[#172A3A]">nareshprasanna965@gmail.com</span>
                </div>
                <ArrowUpRight className="size-4 text-[#172A3A]/50 group-hover:text-[#172A3A]" />
              </a>

              <a
                href="tel:9751523487"
                className="flex items-center justify-between p-3.5 bg-[#E8E5DC] border border-[#172A3A]/20 hover:border-[#172A3A] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Phone className="size-4 text-[#F06449]" />
                  <span className="font-semibold text-[#172A3A]">+91 9751523487</span>
                </div>
                <ArrowUpRight className="size-4 text-[#172A3A]/50 group-hover:text-[#172A3A]" />
              </a>

              <a
                href="https://linkedin.com/in/naresh-prasanna51636a222"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 bg-[#E8E5DC] border border-[#172A3A]/20 hover:border-[#172A3A] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#F06449]">in</span>
                  <span className="font-semibold text-[#172A3A]">linkedin.com/in/naresh-prasanna</span>
                </div>
                <ArrowUpRight className="size-4 text-[#172A3A]/50 group-hover:text-[#172A3A]" />
              </a>

              <a
                href="https://github.com/Nareshprasana"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 bg-[#E8E5DC] border border-[#172A3A]/20 hover:border-[#172A3A] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#F06449]">gh</span>
                  <span className="font-semibold text-[#172A3A]">github.com/Nareshprasana</span>
                </div>
                <ArrowUpRight className="size-4 text-[#172A3A]/50 group-hover:text-[#172A3A]" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7 bg-[#E8E5DC] border border-[#172A3A]/25 p-6 sm:p-10">
            <div className="pb-4 border-b border-[#172A3A]/20">
              <span className="font-mono text-xs uppercase tracking-wider text-[#172A3A]/60 block">
                MESSAGE DISPATCH // EMAIL DRAFT
              </span>
              <p className="font-body text-xs text-[#172A3A]/70 mt-1">
                Fill the fields below to launch a pre-populated inquiry draft in your system mail client.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-mono text-xs uppercase tracking-wider text-[#172A3A] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="e.g. Alex Mercer"
                    className="w-full bg-[#DFDBCF]/60 border border-[#172A3A]/25 p-3 text-sm text-[#172A3A] focus:border-[#F06449] focus:outline-none placeholder:text-[#172A3A]/40 font-body"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-xs uppercase tracking-wider text-[#172A3A] mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    placeholder="alex@domain.com"
                    className="w-full bg-[#DFDBCF]/60 border border-[#172A3A]/25 p-3 text-sm text-[#172A3A] focus:border-[#F06449] focus:outline-none placeholder:text-[#172A3A]/40 font-body"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block font-mono text-xs uppercase tracking-wider text-[#172A3A] mb-1.5">
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={150}
                  placeholder="Forward Deployed Engineering Inquiry"
                  className="w-full bg-[#DFDBCF]/60 border border-[#172A3A]/25 p-3 text-sm text-[#172A3A] focus:border-[#F06449] focus:outline-none placeholder:text-[#172A3A]/40 font-body"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wider text-[#172A3A] mb-1.5">
                  Project / Role Scope *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  minLength={10}
                  maxLength={5000}
                  placeholder="Describe your architecture requirements, role timeline, or technical inquiry..."
                  className="w-full bg-[#DFDBCF]/60 border border-[#172A3A]/25 p-3 text-sm text-[#172A3A] focus:border-[#F06449] focus:outline-none placeholder:text-[#172A3A]/40 font-body resize-y"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button type="submit" className="btn-vermilion">
                  <span>Dispatch Email Draft</span>
                  <ArrowRight className="size-4" />
                </button>
                <span className="font-mono text-[11px] text-[#172A3A]/60">
                  Direct recipient: nareshprasanna965@gmail.com
                </span>
              </div>

              {formStatus && (
                <div className="p-3 bg-[#DFDBCF] border border-[#F06449] text-xs font-mono text-[#172A3A]">
                  {formStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const currentYear = useMemo(() => new Date().getFullYear(), [])

  return (
    <footer className="bg-[#172A3A] text-[#E8E5DC] py-16 sm:py-20 border-t border-[#172A3A]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 items-baseline pb-12 border-b border-[#E8E5DC]/15">
          {/* Identity */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase text-[#F06449] tracking-widest block mb-2">
              ENGINEERING PUBLICATION // PORTFOLIO
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#E8E5DC] uppercase">
              NARESH PRASANNA J
            </h3>
            <p className="mt-2 font-mono text-xs text-[#E8E5DC]/70">
              Forward Deployed Engineer · Python Backend · AI Agent Systems
            </p>
          </div>

          {/* Quick links & Back to top */}
          <div className="lg:col-span-6 flex flex-wrap items-center justify-between lg:justify-end gap-6 font-mono text-xs">
            <a
              href="https://github.com/Nareshprasana"
              target="_blank"
              rel="noreferrer"
              className="text-[#E8E5DC]/80 hover:text-[#F06449] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/naresh-prasanna51636a222"
              target="_blank"
              rel="noreferrer"
              className="text-[#E8E5DC]/80 hover:text-[#F06449] transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:nareshprasanna965@gmail.com"
              className="text-[#E8E5DC]/80 hover:text-[#F06449] transition-colors"
            >
              Email ↗
            </a>
            <a
              href="#home"
              className="px-3 py-1.5 border border-[#E8E5DC]/30 text-[#E8E5DC] hover:border-[#F06449] hover:text-[#F06449] transition-colors"
            >
              Back to Top ↑
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#E8E5DC]/60">
          <p>© {currentYear} Naresh Prasanna J. All rights reserved.</p>
          <p className="text-[11px]">Architectural Swiss Editorial Standard · Built with React & Vite</p>
        </div>
      </div>
    </footer>
  )
}
