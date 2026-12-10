import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Cloud,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Server,
  Sparkles,
  Sun,
  Terminal,
  Users,
  X,
  Calendar,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

const Linkedin = ({ className = 'h-4 w-4', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/**
 * Portfolio Data Configuration
 * Pre-populated with Rishi Shrivastava's exact engineering experience,
 * cloud certifications, and creator/mentorship footprint.
 */
const PORTFOLIO_DATA = {
  profile: {
    name: 'Rishi Shrivastava',
    badge: 'Open to Brand Collaborations, Advisory & Speaking',
    subtitle:
      'Senior Software Engineer & AI/Full-Stack Architect (9+ Yrs) • LinkedIn Tech Creator (30k+ Followers) • Career Mentor',
    bio: 'Building scalable distributed systems and AI-powered applications at Deloitte in Hyderabad, while helping 30,000+ developers navigate system design, frontend architecture, and AI engineering.',
    location: 'Hyderabad, India',
    email: 'rishi.shrivastava.tech@gmail.com',
    links: {
      topmate: 'https://topmate.io/rishi_shrivastava',
      linkedin: 'https://www.linkedin.com/in/rishi-shrivastava-tech',
      unstop: 'https://unstop.com/mentor/rishishrivastava'
    }
  },
  metrics: [
    {
      value: '9+ Years',
      label: 'Engineering Experience',
      icon: Terminal
    },
    {
      value: '30,000+',
      label: 'LinkedIn Followers',
      icon: Users
    },
    {
      value: '2x Certified',
      label: 'Cloud Certified (AWS & GCP)',
      icon: Cloud
    },
    {
      value: '100+',
      label: 'Developers Mentored',
      icon: Sparkles
    }
  ],
  projects: [
    {
      id: 'enterprise-micro-frontend',
      title: 'Enterprise Distributed Micro-Frontend & Cloud Platform',
      badge: 'Flagship Architecture',
      category: 'Full-Stack & Cloud',
      description:
        'High-throughput modular web architecture designed for enterprise-scale resilience, multi-region availability, and sub-second API responsiveness.',
      architecture:
        'Modular Angular & React micro-frontends backed by distributed Node.js & TypeScript services, PostgreSQL relational persistence, and Redis low-latency caching.',
      tags: ['Angular', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
      featured: true
    },
    {
      id: 'cloud-media-gallery',
      title: 'Cloud Media Gallery & Asset Pipeline',
      badge: 'Cloud Architecture',
      category: 'Full-Stack & Cloud',
      description:
        'Scalable web application engineered for seamless photo and video ingestion, cloud storage lifecycle management, and responsive gallery rendering.',
      architecture:
        'Built with Angular and TypeScript, integrated directly with AWS S3 buckets for secure media uploads, signed URL delivery, and responsive grid rendering.',
      tags: ['Angular', 'TypeScript', 'AWS S3', 'SCSS'],
      featured: false
    },
    {
      id: 'genai-explainer-studio',
      title: 'Generative AI Technical Explainer Pipeline',
      badge: 'AI Workflow',
      category: 'AI & Frontend',
      description:
        'Automated content generation workflows combining AI video synthesis, stylized visual rendering, and custom audio pipelines for technical storytelling and developer education.',
      architecture:
        'Orchestrated multi-step prompt pipelines and automated asset rendering workflows powering high-engagement developer explainers.',
      tags: ['Generative AI', 'Prompt Engineering', 'AI Video Pipelines', 'TypeScript'],
      featured: false
    },
    {
      id: 'ai-developer-workbench',
      title: 'Interactive AI Engineering & System Design Workbench',
      badge: 'Developer Experience',
      category: 'AI & Frontend',
      description:
        'Modern frontend workspace built to showcase interactive system design blueprints, AI prompt patterns, and cloud architecture reference guides for 30k+ community developers.',
      architecture: null,
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Generative AI'],
      featured: false
    }
  ],
  experience: {
    role: 'Senior Consultant / Senior Software Engineer',
    company: 'Deloitte',
    location: 'Hyderabad, India',
    period: 'Enterprise Architecture & Delivery',
    summary:
      'Leading full-stack web architecture, frontend engineering, and AI/cloud solution delivery across enterprise engagements. Over 9 years of hands-on experience designing resilient web applications and distributed backends.',
    highlights: [
      'Architecting modular, high-throughput frontend ecosystems and microservices for global enterprise clients.',
      'Driving cloud-native modernization, performance optimization, and Generative AI integration workflows.',
      'Mentoring engineering squads on TypeScript best practices, clean architecture, and scalable system design.'
    ]
  },
  certifications: [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      badge: 'Cloud Foundations & Architecture',
      accent: 'amber'
    },
    {
      title: 'Google Cloud Digital Leader',
      issuer: 'Google Cloud',
      badge: 'Cloud Strategy & AI Transformation',
      accent: 'sky'
    }
  ],
  techStack: [
    {
      category: 'Frontend & Mobile',
      subtitle: 'Interfaces, design systems & cross-platform apps',
      icon: Layers,
      skills: [
        'Angular',
        'React',
        'React Native',
        'Expo',
        'TypeScript',
        'JavaScript (ES6+)',
        'HTML5',
        'SCSS',
        'Tailwind CSS'
      ]
    },
    {
      category: 'Backend & Databases',
      subtitle: 'Distributed APIs, relational data & low-latency caching',
      icon: Server,
      skills: ['Node.js', 'REST APIs', 'Distributed Systems', 'PostgreSQL', 'Redis']
    },
    {
      category: 'Cloud, DevOps & AI',
      subtitle: 'Infrastructure, deployment & generative pipelines',
      icon: Cpu,
      skills: [
        'AWS (EC2, RDS, S3)',
        'Google Cloud Platform (GCP)',
        'Docker',
        'Generative AI Engineering',
        'OpenSSH'
      ]
    }
  ]
};

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Creator & Mentorship', href: '#creator' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' }
];

const PROJECT_TABS = ['All', 'Full-Stack & Cloud', 'AI & Frontend'];

export default function App() {
  // Default to dark mode for Linear/Vercel editorial aesthetic
  const [darkMode, setDarkMode] = useState(true);
  const [followerCount, setFollowerCount] = useState('30k+');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    company: '',
    email: '',
    type: 'Sponsored LinkedIn Campaign',
    message: ''
  });

  // Sync smooth scrolling behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  // Dynamically fetch LinkedIn follower count from /stats.json with cache-busting & fallback
  useEffect(() => {
    let isMounted = true;
    fetch(`/stats.json?t=${Date.now()}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Stats unavailable'))))
      .then((data) => {
        if (isMounted && data?.linkedinFollowers) {
          setFollowerCount(String(data.linkedinFollowers));
        }
      })
      .catch(() => {
        // Keep '30k+' default fallback silently when offline or before stats.json is created
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter projects based on active tab
  const filteredProjects =
    activeTab === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project) => project.category === activeTab);

  // Copy email helper without using alert()
  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch (err) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  // Handle Sponsor / Partner Inquiry Form submission
  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setPartnerModalOpen(false);
      setInquiryForm({
        name: '',
        company: '',
        email: '',
        type: 'Sponsored LinkedIn Campaign',
        message: ''
      });
    }, 2200);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 ${
        darkMode ? 'bg-[#09090B] text-zinc-100' : 'bg-[#FAFAFA] text-zinc-900'
      }`}
    >
      {/* Subtle Geometric Grid Background Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className={`absolute inset-0 ${
            darkMode
              ? 'bg-[linear-gradient(to_right,#ffffff07_1px,transparent_1px),linear-gradient(to_bottom,#ffffff07_1px,transparent_1px)]'
              : 'bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)]'
          } bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]`}
        />
        {/* Ambient Top Glow */}
        <div
          className={`absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full blur-3xl opacity-25 ${
            darkMode
              ? 'bg-gradient-to-tr from-indigo-600/40 via-sky-500/30 to-emerald-400/20'
              : 'bg-gradient-to-tr from-indigo-400/30 via-sky-300/30 to-emerald-200/20'
          }`}
        />
      </div>

      {/* Sticky Glassmorphic Navigation Bar */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          darkMode
            ? 'bg-[#09090B]/80 border-zinc-800/80'
            : 'bg-white/80 border-zinc-200/80'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Monogram & Wordmark */}
          <a
            href="#about"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-bold tracking-tighter transition-transform group-hover:scale-105 ${
                darkMode
                  ? 'border-zinc-700 bg-zinc-900 text-zinc-100 shadow-inner'
                  : 'border-zinc-300 bg-zinc-100 text-zinc-900'
              }`}
            >
              RS
            </div>
            <span className="text-sm font-semibold tracking-tight">
              Rishi Shrivastava
            </span>
          </a>

          {/* Desktop Quick Links */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-xs font-medium transition-colors ${
                  darkMode
                    ? 'text-zinc-400 hover:text-zinc-100'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Theme Toggle + Topmate CTA + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900'
              }`}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={PORTFOLIO_DATA.profile.links.topmate}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all shadow-sm ${
                darkMode
                  ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800'
              }`}
            >
              <span>Book 1:1 on Topmate</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className={`flex md:hidden h-9 w-9 items-center justify-center rounded-lg border ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                  : 'border-zinc-200 bg-white text-zinc-700'
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-t px-4 py-4 space-y-3 ${
              darkMode
                ? 'border-zinc-800 bg-[#09090B]'
                : 'border-zinc-200 bg-white'
            }`}
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    darkMode
                      ? 'text-zinc-300 hover:bg-zinc-900'
                      : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href={PORTFOLIO_DATA.profile.links.topmate}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
                darkMode
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'bg-zinc-900 text-white'
              }`}
            >
              <span>Book 1:1 on Topmate</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. HERO SECTION */}
        <section id="about" className="pt-14 pb-16 sm:pt-24 sm:pb-20">
          <div className="max-w-4xl">
            {/* Status Pill Badge */}
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium mb-7 ${
                darkMode
                  ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-700'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{PORTFOLIO_DATA.profile.badge}</span>
            </div>

            {/* Editorial Headline */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-[64px] lg:leading-[1.08]">
              {PORTFOLIO_DATA.profile.name}
            </h1>

            {/* Subtitle */}
            <p
              className={`mt-5 text-base sm:text-xl font-medium leading-relaxed ${
                darkMode ? 'text-zinc-200' : 'text-zinc-800'
              }`}
            >
              Senior Software Engineer &amp; AI/Full-Stack Architect (9+ Yrs) • LinkedIn Tech Creator ({followerCount} Followers) • Career Mentor
            </p>

            {/* Bio */}
            <p
              className={`mt-4 max-w-2xl text-sm sm:text-base leading-relaxed ${
                darkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              Building scalable distributed systems and AI-powered applications at Deloitte in Hyderabad, while helping {followerCount} developers navigate system design, frontend architecture, and AI engineering.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PORTFOLIO_DATA.profile.links.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all shadow-lg ${
                  darkMode
                    ? 'bg-zinc-100 text-zinc-950 hover:bg-white shadow-indigo-500/10'
                    : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-zinc-900/10'
                }`}
              >
                <Calendar className="h-4 w-4" />
                <span>Book Free 1:1 Mentorship</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PORTFOLIO_DATA.profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900/70 text-zinc-100 hover:border-zinc-700 hover:bg-zinc-800/80'
                    : 'border-zinc-300 bg-white text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50'
                }`}
              >
                <Linkedin className="h-4 w-4 text-sky-500" />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href="#projects"
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  darkMode
                    ? 'text-zinc-400 hover:text-zinc-100'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <span>Explore Work</span>
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Key Metrics Strip */}
          <div
            className={`mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-4 ${
              darkMode
                ? 'border-zinc-800/90 bg-zinc-800/90'
                : 'border-zinc-200 bg-zinc-200'
            }`}
          >
            {PORTFOLIO_DATA.metrics.map((metric) => {
              const IconComponent = metric.icon;
              const displayValue =
                metric.label === 'LinkedIn Followers' ? followerCount : metric.value;
              return (
                <div
                  key={metric.label}
                  className={`flex flex-col justify-between p-6 transition-colors ${
                    darkMode
                      ? 'bg-[#0C0C0F] hover:bg-zinc-900/90'
                      : 'bg-white hover:bg-zinc-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                        darkMode ? 'text-zinc-100' : 'text-zinc-900'
                      }`}
                    >
                      {displayValue}
                    </span>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-900 text-indigo-400'
                          : 'border-zinc-200 bg-zinc-50 text-indigo-600'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" />
                    </div>
                  </div>
                  <p
                    className={`mt-2 text-xs font-medium uppercase tracking-wider ${
                      darkMode ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    {metric.label}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Divider */}
        <div className={`h-px w-full ${darkMode ? 'bg-zinc-800/80' : 'bg-zinc-200'}`} />

        {/* 2. FEATURED PROJECTS */}
        <section id="projects" className="py-16 sm:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-400">
                <Code2 className="h-3.5 w-3.5" />
                <span>Selected Engineering Work</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                Featured Projects & Architecture
              </h2>
              <p
                className={`mt-2 max-w-2xl text-sm sm:text-base ${
                  darkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                Enterprise-grade web platforms, cloud-native media pipelines, and generative AI engineering workflows.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className={`inline-flex flex-wrap rounded-xl border p-1 ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900/90'
                  : 'border-zinc-200 bg-zinc-100'
              }`}
            >
              {PROJECT_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? darkMode
                          ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                          : 'bg-white text-zinc-950 shadow-sm'
                        : darkMode
                        ? 'text-zinc-400 hover:text-zinc-200'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-all duration-200 ${
                  project.featured
                    ? darkMode
                      ? 'border-indigo-500/40 bg-gradient-to-b from-indigo-950/20 via-[#0E0E12] to-[#0E0E12] hover:border-indigo-400/60'
                      : 'border-indigo-300 bg-gradient-to-b from-indigo-50/70 via-white to-white hover:border-indigo-400'
                    : darkMode
                    ? 'border-zinc-800/90 bg-[#0E0E12] hover:border-zinc-700'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 shadow-sm'
                }`}
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-mono font-medium ${
                        project.featured
                          ? darkMode
                            ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                            : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                          : darkMode
                          ? 'bg-zinc-900 text-zinc-300 border border-zinc-800'
                          : 'bg-zinc-100 text-zinc-700 border border-zinc-200'
                      }`}
                    >
                      {project.featured && <Zap className="h-3 w-3" />}
                      {project.badge}
                    </span>

                    <span
                      className={`text-xs font-mono ${
                        darkMode ? 'text-zinc-500' : 'text-zinc-400'
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Project Title & Description */}
                  <h3 className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
                    {project.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      darkMode ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {project.description}
                  </p>

                  {/* Architecture Highlights Callout */}
                  {project.architecture && (
                    <div
                      className={`mt-5 rounded-xl border p-4 ${
                        darkMode
                          ? 'border-zinc-800/90 bg-zinc-950/80'
                          : 'border-zinc-200/90 bg-zinc-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-500">
                        <Server className="h-3.5 w-3.5" />
                        <span>Architecture Highlights</span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                          darkMode ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                      >
                        {project.architecture}
                      </p>
                    </div>
                  )}
                </div>

                {/* Tech Tags */}
                <div className="mt-6 pt-4 border-t border-dashed border-zinc-800/50 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                        darkMode
                          ? 'bg-zinc-900 text-zinc-300 border border-zinc-800'
                          : 'bg-zinc-100 text-zinc-700 border border-zinc-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className={`h-px w-full ${darkMode ? 'bg-zinc-800/80' : 'bg-zinc-200'}`} />

        {/* 3. EXPERIENCE & CERTIFICATIONS */}
        <section id="experience" className="py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Experience Column */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-400">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Career Track</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Enterprise Leadership & Delivery
              </h2>

              <div
                className={`mt-6 rounded-2xl border p-6 sm:p-8 ${
                  darkMode
                    ? 'border-zinc-800 bg-[#0E0E12]'
                    : 'border-zinc-200 bg-white shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span className="text-lg font-bold tracking-tight">
                        {PORTFOLIO_DATA.experience.company}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-mono ${
                          darkMode
                            ? 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        {PORTFOLIO_DATA.experience.location}
                      </span>
                    </div>
                    <h3
                      className={`mt-1.5 text-base sm:text-lg font-semibold ${
                        darkMode ? 'text-indigo-300' : 'text-indigo-700'
                      }`}
                    >
                      {PORTFOLIO_DATA.experience.role}
                    </h3>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-mono ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                    }`}
                  >
                    9+ Years Total Experience
                  </span>
                </div>

                <p
                  className={`mt-4 text-sm sm:text-base leading-relaxed ${
                    darkMode ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  {PORTFOLIO_DATA.experience.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {PORTFOLIO_DATA.experience.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                        darkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Certifications Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-400">
                <Award className="h-3.5 w-3.5" />
                <span>Verified Credentials</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Cloud Certifications
              </h2>

              <div className="mt-6 space-y-4">
                {PORTFOLIO_DATA.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className={`rounded-2xl border p-6 transition-all ${
                      darkMode
                        ? 'border-zinc-800 bg-[#0E0E12] hover:border-zinc-700'
                        : 'border-zinc-200 bg-white hover:border-zinc-300 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          cert.accent === 'amber'
                            ? darkMode
                              ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                              : 'border-amber-200 bg-amber-50 text-amber-600'
                            : darkMode
                            ? 'border-sky-500/30 bg-sky-500/10 text-sky-400'
                            : 'border-sky-200 bg-sky-50 text-sky-600'
                        }`}
                      >
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <span
                          className={`text-xs font-mono font-medium ${
                            darkMode ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          {cert.issuer}
                        </span>
                        <h3 className="mt-0.5 text-base font-bold tracking-tight">
                          {cert.title}
                        </h3>
                        <p
                          className={`mt-1 text-xs ${
                            darkMode ? 'text-zinc-400' : 'text-zinc-600'
                          }`}
                        >
                          {cert.badge}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className={`h-px w-full ${darkMode ? 'bg-zinc-800/80' : 'bg-zinc-200'}`} />

        {/* 4. CREATOR & MENTORSHIP HUB */}
        <section id="creator" className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Community, Mentorship & Partnerships</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              Creator & Mentorship Hub
            </h2>
            <p
              className={`mt-2 text-sm sm:text-base ${
                darkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              Bridging real-world enterprise software architecture with actionable developer education, 1:1 career coaching, and high-trust technical brand partnerships.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Column: Career Mentorship */}
            <div
              className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                darkMode
                  ? 'border-zinc-800 bg-[#0E0E12]'
                  : 'border-zinc-200 bg-white shadow-sm'
              }`}
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono font-medium text-emerald-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>100+ Engineers & Students Guided</span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight sm:text-2xl">
                  1:1 Mentorship & Resume Reviews
                </h3>

                <p
                  className={`mt-3 text-sm sm:text-base leading-relaxed ${
                    darkMode ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  Helping students, freshers, and working engineers break into product & consulting roles, master frontend/system design, and refine their resumes.
                </p>

                <div
                  className={`mt-6 rounded-xl border p-4 space-y-2.5 ${
                    darkMode
                      ? 'border-zinc-800/80 bg-zinc-950/60'
                      : 'border-zinc-200 bg-zinc-50'
                  }`}
                >
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Popular Session Tracks
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium">
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Resume & Portfolio Audits</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Frontend & System Design</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Product & Consulting Prep</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>AI Engineering Roadmaps</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mentorship Action Links */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href={PORTFOLIO_DATA.profile.links.topmate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold transition-all ${
                    darkMode
                      ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800'
                  }`}
                >
                  <span>Book on Topmate</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={PORTFOLIO_DATA.profile.links.unstop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold transition-all ${
                    darkMode
                      ? 'border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800'
                      : 'border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50'
                  }`}
                >
                  <span>Mentor Profile on Unstop</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: LinkedIn Creator & Brand Partnerships */}
            <div
              className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                darkMode
                  ? 'border-indigo-500/30 bg-gradient-to-br from-indigo-950/20 via-[#0E0E12] to-[#0E0E12]'
                  : 'border-indigo-200 bg-gradient-to-br from-indigo-50/60 via-white to-white shadow-sm'
              }`}
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-mono font-medium text-sky-400">
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>{followerCount} Organic Developer Audience</span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight sm:text-2xl">
                  {followerCount} Tech Community &amp; Brand Collaborations
                </h3>

                <ul className="mt-4 space-y-3.5">
                  <li className="flex items-start gap-3">
                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        darkMode
                          ? 'bg-indigo-500/20 text-indigo-300'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}
                    >
                      1
                    </span>
                    <span
                      className={`text-sm leading-relaxed ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Led a comprehensive <strong>30-Day AI Engineering Educational Series</strong> for developers.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        darkMode
                          ? 'bg-indigo-500/20 text-indigo-300'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}
                    >
                      2
                    </span>
                    <span
                      className={`text-sm leading-relaxed ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Executed sponsored developer & AI tool campaigns (including <strong>Uplers / Be10X</strong>).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        darkMode
                          ? 'bg-indigo-500/20 text-indigo-300'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}
                    >
                      3
                    </span>
                    <span
                      className={`text-sm leading-relaxed ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Curating high-signal system design breakdowns, AI roadmaps, and curated tech hiring alerts.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Partner / Sponsor Inquiry Trigger */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setPartnerModalOpen(true)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-indigo-500 shadow-md shadow-indigo-600/20"
                >
                  <Mail className="h-4 w-4" />
                  <span>Partner / Sponsor Inquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium transition-all ${
                    darkMode
                      ? 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                      : 'border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className={`h-px w-full ${darkMode ? 'bg-zinc-800/80' : 'bg-zinc-200'}`} />

        {/* 5. TECHNICAL STACK MATRIX */}
        <section id="stack" className="py-16 sm:py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-400">
              <Layers className="h-3.5 w-3.5" />
              <span>Core Capabilities</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              Technical Stack Matrix
            </h2>
            <p
              className={`mt-2 text-sm sm:text-base ${
                darkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              Production-tested technologies spanning modern web & mobile interfaces, distributed backends, and cloud-native AI infrastructure.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PORTFOLIO_DATA.techStack.map((group) => {
              const IconComponent = group.icon;
              return (
                <div
                  key={group.category}
                  className={`rounded-2xl border p-6 sm:p-7 ${
                    darkMode
                      ? 'border-zinc-800 bg-[#0E0E12]'
                      : 'border-zinc-200 bg-white shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-900 text-indigo-400'
                          : 'border-zinc-200 bg-zinc-50 text-indigo-600'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold tracking-tight">
                        {group.category}
                      </h3>
                      <p
                        className={`text-xs ${
                          darkMode ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-zinc-700'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-300'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* 6. FOOTER & CONTACT CTA */}
      <footer
        id="contact"
        className={`relative z-10 border-t ${
          darkMode
            ? 'border-zinc-800/90 bg-[#070709]'
            : 'border-zinc-200 bg-zinc-100/70'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                <span>{PORTFOLIO_DATA.profile.location}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Let’s build, collaborate, or mentor together.
              </h2>
              <p
                className={`mt-2 max-w-xl text-sm ${
                  darkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                Reach out for 1:1 engineering mentorship, sponsored developer campaigns, technical advisory, or speaking engagements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PORTFOLIO_DATA.profile.links.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                  darkMode
                    ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                    : 'bg-zinc-900 text-white hover:bg-zinc-800'
                }`}
              >
                <span>Topmate 1:1</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PORTFOLIO_DATA.profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900 text-zinc-100 hover:border-zinc-700'
                    : 'border-zinc-300 bg-white text-zinc-900 hover:border-zinc-400'
                }`}
              >
                <Linkedin className="h-4 w-4 text-sky-500" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={() => setPartnerModalOpen(true)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all ${
                  darkMode
                    ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20'
                    : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                <Mail className="h-4 w-4" />
                <span>Sponsor Inquiry</span>
              </button>
            </div>
          </div>

          <div
            className={`mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs sm:flex-row ${
              darkMode
                ? 'border-zinc-800/80 text-zinc-500'
                : 'border-zinc-200 text-zinc-500'
            }`}
          >
            <p>© {new Date().getFullYear()} Rishi Shrivastava. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a
                href={PORTFOLIO_DATA.profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                linkedin.com/in/rishi-shrivastava-tech
              </a>
              <a
                href={PORTFOLIO_DATA.profile.links.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                topmate.io/rishi_shrivastava
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* PARTNER / SPONSOR INQUIRY MODAL */}
      {partnerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <div
            className={`relative w-full max-w-lg rounded-2xl border p-6 sm:p-8 shadow-2xl ${
              darkMode
                ? 'border-zinc-800 bg-[#0E0E12] text-zinc-100'
                : 'border-zinc-200 bg-white text-zinc-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setPartnerModalOpen(false)}
              aria-label="Close modal"
              className={`absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-lg border ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-100'
                  : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-xs font-mono text-indigo-400">
              <Sparkles className="h-3 w-3" />
              <span>{followerCount} Developer Reach</span>
            </div>

            <h3
              id="partner-modal-title"
              className="mt-3 text-xl font-bold tracking-tight sm:text-2xl"
            >
              Partner / Sponsor Inquiry
            </h3>
            <p
              className={`mt-1.5 text-xs sm:text-sm ${
                darkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              Collaborate with Rishi Shrivastava for sponsored developer content, AI product launches, advisory, or speaking sessions.
            </p>

            {/* Quick Direct Email Copy Bar */}
            <div
              className={`mt-4 flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-950'
                  : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <span className="font-mono text-xs truncate">
                {PORTFOLIO_DATA.profile.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="ml-3 inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {inquirySubmitted ? (
              <div className="my-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <Check className="mx-auto h-8 w-8 text-emerald-400" />
                <h4 className="mt-2 text-base font-bold text-emerald-300">
                  Partnership Brief Prepared!
                </h4>
                <p className="mt-1 text-xs text-zinc-300">
                  Thank you for reaching out. You can also connect directly via LinkedIn DM for immediate turnaround.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, name: e.target.value })
                      }
                      placeholder="Alex Verma"
                      className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition-colors ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-900 text-zinc-100 focus:border-indigo-500'
                          : 'border-zinc-300 bg-white text-zinc-900 focus:border-indigo-500'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Company / Brand
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.company}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, company: e.target.value })
                      }
                      placeholder="DevTools Inc."
                      className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition-colors ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-900 text-zinc-100 focus:border-indigo-500'
                          : 'border-zinc-300 bg-white text-zinc-900 focus:border-indigo-500'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={inquiryForm.email}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, email: e.target.value })
                      }
                      placeholder="alex@company.com"
                      className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition-colors ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-900 text-zinc-100 focus:border-indigo-500'
                          : 'border-zinc-300 bg-white text-zinc-900 focus:border-indigo-500'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Collaboration Type
                    </label>
                    <select
                      value={inquiryForm.type}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, type: e.target.value })
                      }
                      className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition-colors ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-900 text-zinc-100 focus:border-indigo-500'
                          : 'border-zinc-300 bg-white text-zinc-900 focus:border-indigo-500'
                      }`}
                    >
                      <option>Sponsored LinkedIn Campaign</option>
                      <option>AI / DevTool Product Review</option>
                      <option>Technical Advisory / Consulting</option>
                      <option>Workshop / Speaking Engagement</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">
                    Campaign / Project Details
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={inquiryForm.message}
                    onChange={(e) =>
                      setInquiryForm({ ...inquiryForm, message: e.target.value })
                    }
                    placeholder="Share timeline, campaign goals, or deliverables..."
                    className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition-colors ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-900 text-zinc-100 focus:border-indigo-500'
                        : 'border-zinc-300 bg-white text-zinc-900 focus:border-indigo-500'
                    }`}
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setPartnerModalOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-semibold ${
                      darkMode
                        ? 'text-zinc-400 hover:text-zinc-200'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 shadow-md"
                  >
                    <span>Send Partnership Inquiry</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}