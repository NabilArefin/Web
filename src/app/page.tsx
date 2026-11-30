'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Particles from '@/components/starry-canvas'

const navigation = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const projects = [
  {
    title: 'Expense Tracker Application',
    description:
      'A productivity-focused application designed to help users efficiently manage and monitor their daily expenses.',
    tags: ['UI/UX', 'Productivity', 'Performance'],
    details: [
      'Developed a system to record, categorize, and analyze financial transactions',
      'Implemented user-friendly interfaces for seamless data entry and tracking',
      'Focused on performance optimization and clean UI/UX for better usability',
      'Designed to improve financial awareness and decision-making',
    ],
  },
  {
    title: 'Random Graph Generation & Handshaking Theorem Verification',
    description:
      'A computational project that generates random undirected graphs and verifies a fundamental principle of graph theory, the Handshaking Theorem.',
    tags: ['C', 'Graph Theory', 'Algorithm', 'Memory Management'],
    details: [
      'Developed a C-based program to construct random undirected graphs using an adjacency matrix representation',
      'Implemented dynamic memory allocation to efficiently handle large graph sizes (e.g., 1000+ vertices)',
      'Generated edges probabilistically to simulate random graph structures',
      'Calculated vertex degrees and total edge count to validate the theorem (sum of degrees = 2 x number of edges)',
      'Integrated execution time measurement using system clock functions to analyze computational performance',
      'Ensured proper memory management through allocation and deallocation of dynamic data structures',
    ],
  },
  {
    title: 'Ceremony Seat Management System',
    description:
      'A structured console-based application developed to manage seating arrangements efficiently for events and ceremonies through systematic booking and data handling.',
    tags: ['C', 'Data Structures', 'File Handling', 'System Simulation'],
    details: [
      'Designed and implemented a seat management system using structured programming in C with a 2D array-based layout',
      'Developed functionalities for seat booking, cancellation, and updating guest information (name and phone number)',
      'Implemented dynamic seat allocation with validation to prevent duplicate bookings and invalid inputs',
      'Integrated file handling mechanisms to persist and retrieve seating data using binary file operations',
      'Created a real-time visual representation of seating arrangements for improved usability and clarity',
      'Applied modular logic and input validation techniques to ensure system reliability and data integrity',
    ],
  },
]

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/nabilarefin',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/NabilPial',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nabil-arefin/',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/nabil_arefin_pial',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@NabilArefin-g2k',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/8801850525005',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Signal',
    href: 'https://signal.me/#p/8801850525005',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3c-4.97 0-9 4.03-9 9 0 1.42.33 2.76.92 3.95L2 22l6.05-1.92A8.95 8.95 0 0 0 12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9z" />
        <path d="M8 12h.01" />
        <path d="M12 12h.01" />
        <path d="M16 12h.01" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:arefin.nabil.988@gmail.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
]

const skills = [
  {
    title: 'Programming Proficiency',
    desc: 'Strong foundation in languages such as C, C++, Java, or Python, with the ability to write efficient and maintainable code',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
    ),
  },
  {
    title: 'Data Structures & Algorithms',
    desc: 'Solid understanding of core concepts like arrays, linked lists, stacks, queues, trees, and algorithmic problem-solving techniques',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" /><line x1="12" y1="8" x2="5" y2="16" /><line x1="12" y1="8" x2="19" y2="16" /></svg>
    ),
  },
  {
    title: 'Problem-Solving Ability',
    desc: 'Analytical thinking and the ability to design logical solutions to computational and real-world problems',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><line x1="9" y1="18" x2="15" y2="18" /><line x1="10" y1="21" x2="14" y2="21" /></svg>
    ),
  },
  {
    title: 'Software Development Fundamentals',
    desc: 'Knowledge of software design principles, debugging, testing, and version control practices',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
    ),
  },
  {
    title: 'Database Management',
    desc: 'Basic understanding of relational databases, SQL, and data organization techniques',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>
    ),
  },
  {
    title: 'Web Development',
    desc: 'Familiarity with frontend and/or backend technologies for building responsive web applications',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
    ),
  },
  {
    title: 'Operating Systems Concepts',
    desc: 'Understanding of processes, memory management, and system-level operations',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v2" /><path d="M9 20v2" /><path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 9h2" /><path d="M2 15h2" /><path d="M20 9h2" /><path d="M20 15h2" /></svg>
    ),
  },
  {
    title: 'Computer Networks Basics',
    desc: 'Knowledge of networking concepts such as protocols, client-server architecture, and data communication',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /><path d="M12 12V8" /></svg>
    ),
  },
  {
    title: 'UI/UX Awareness',
    desc: 'Ability to design user-friendly and intuitive interfaces',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /><path d="m15 5 3 3" /></svg>
    ),
  },
  {
    title: 'Version Control Systems',
    desc: 'Experience with tools like Git for collaboration and code management',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><path d="M6 21V9a9 9 0 0 0 9 9" /></svg>
    ),
  },
  {
    title: 'Debugging & Testing',
    desc: 'Ability to identify, analyze, and fix errors efficiently',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
    ),
  },
  {
    title: 'Time Management & Organization',
    desc: 'Capability to manage multiple projects and meet deadlines',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    ),
  },
  {
    title: 'Teamwork & Collaboration',
    desc: 'Experience working in teams, contributing to group projects, and communicating technical ideas clearly',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    ),
  },
  {
    title: 'Adaptability & Continuous Learning',
    desc: 'Willingness to learn new technologies and stay updated with industry trends',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
    ),
  },
]

function ChevronRight({ className = '' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function SectionHeading({
  title,
  subtitle,
  className = '',
}: {
  title: string
  subtitle?: string
  className?: string
}) {
  return (
    <header
      data-reveal
      className={`mx-auto mb-14 max-w-2xl text-center md:mb-20 ${className}`}
    >
      <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white md:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-zinc-500 md:text-lg">
          {subtitle}
        </p>
      )}
    </header>
  )
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    // Frosted nav state + active section highlighting
    const sectionIds = navigation.map((item) => item.href.slice(1))
    const onScroll = () => {
      setScrolled(window.scrollY > 16)

      const probe = window.scrollY + window.innerHeight * 0.4
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probe) current = id
      }
      setActiveSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Scroll-reveal animations
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    let observer: IntersectionObserver | null = null
    if (!reducedMotion) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-visible')
              observer?.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px -60px 0px', threshold: 0 }
      )
      document
        .querySelectorAll('[data-reveal]')
        .forEach((el) => observer?.observe(el))
    } else {
      document
        .querySelectorAll('[data-reveal]')
        .forEach((el) => el.classList.add('reveal-visible'))
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer?.disconnect()
    }
  }, [])

  return (
    <div className="w-full text-white">
      {/* Skip link for keyboard users */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-zinc-900 focus:px-4 focus:py-2 focus:text-sm focus:text-zinc-100"
      >
        Skip to content
      </a>

      <noscript>
        <style>{'[data-reveal]{opacity:1!important}'}</style>
      </noscript>

      {/* ===== FIXED FROSTED NAV ===== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-black/70 backdrop-blur-xl'
            : 'border-b border-transparent bg-black/20 backdrop-blur-md'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6 opacity-0 animate-[fadeIn_1s_ease-out_0.4s_forwards] md:px-8"
        >
          <Link
            href="#top"
            className="text-sm font-medium tracking-tight text-white transition-opacity hover:opacity-70"
          >
            Nabil Arefin
          </Link>
          <ul className="flex items-center gap-5 md:gap-7">
            {navigation.map((item) => {
              const id = item.href.slice(1)
              const isActive = activeSection === id
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`text-sm transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      {/* ===== FULL-SCREEN INTRO ===== */}
      <div
        id="top"
        className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-tl from-black via-zinc-600/20 to-black"
      >
        {/* Starfield — scoped to the hero, above the gradient, below the content */}
        <Particles
          className="absolute inset-0 z-0 animate-[fadeIn_3s_ease-in-out_forwards]"
          quantity={100}
          staticity={50}
          ease={50}
        />

        <div className="relative z-10 flex w-full flex-col items-center justify-center">
          <div
            aria-hidden="true"
            className="mt-16 hidden h-px w-full animate-bar-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/60 to-zinc-300/0 md:block"
          />

          <h1 className="cursor-default whitespace-nowrap bg-white bg-clip-text px-0.5 py-3.5 font-display text-4xl font-medium text-transparent text-edge-outline animate-[title_3s_ease-out_forwards] sm:text-6xl md:text-9xl">
            Nabil Arefin
          </h1>

          <div
            aria-hidden="true"
            className="hidden h-px w-full animate-bar-right bg-gradient-to-r from-zinc-300/0 via-zinc-300/60 to-zinc-300/0 md:block"
          />

          <div className="my-14 px-6 text-center animate-[fadeIn_3s_ease-in-out_forwards] md:my-16">
            <p className="text-sm text-zinc-500 md:text-base">
              Building practical, performance-driven software — from algorithms
              in C to interactive web apps.
            </p>

            {/* Apple-style text links with chevrons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-1.5 text-sm text-zinc-200 transition-colors hover:text-white md:text-base"
              >
                View projects
                <ChevronRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#contact"
                className="group inline-flex items-center gap-1.5 text-sm text-zinc-200 transition-colors hover:text-white md:text-base"
              >
                Get in touch
                <ChevronRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#about"
          aria-label="Scroll to the about section"
          className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-zinc-600 transition-colors hover:text-zinc-300 animate-[fadeIn_3s_ease-in-out_forwards]"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span
            aria-hidden="true"
            className="h-8 w-px bg-gradient-to-b from-current to-transparent animate-[scrollCue_2.5s_ease-in-out_infinite]"
          />
        </a>
      </div>

      {/* ===== ABOUT SECTION ===== */}
      <section
        id="about"
        className="mx-auto w-full max-w-4xl scroll-mt-20 px-6 py-28 md:py-40 md:px-8"
      >
        <SectionHeading title="About" />
        <p
          data-reveal
          className="mx-auto -mt-8 max-w-2xl text-center text-xl leading-snug tracking-[-0.01em] text-zinc-300 md:-mt-10 md:text-2xl"
        >
          I am a Computer Science and Engineering student dedicated to
          developing practical, performance-driven software — from expense
          trackers to interactive web applications.
        </p>
        <p
          data-reveal
          className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-zinc-500 md:text-lg"
        >
          I enjoy working with modern technologies, with a strong emphasis on
          clean, intuitive UI/UX, while honing my problem-solving skills through
          mathematics and programming. My goal is to design and deliver
          efficient, user-focused software that streamlines and optimizes
          everyday tasks.
        </p>

        {/* Skill pills */}
        <div
          data-reveal
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {[
            'Software Development',
            'UI/UX Design',
            'C Programming',
            'Web Applications',
            'Problem Solving',
            'Data Structures',
            'Algorithm Design',
            'Memory Management',
          ].map((skill) => (
            <span
              key={skill}
              className="cursor-default rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-zinc-400 transition-colors duration-300 hover:border-white/25 hover:text-zinc-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section
        id="skills"
        className="mx-auto w-full max-w-4xl scroll-mt-20 px-6 py-28 md:py-40 md:px-8"
      >
        <SectionHeading
          title="Skills"
          subtitle="Core strengths across languages, algorithms, systems, and interface design."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {skills.map((skill, index) => (
            <div
              key={skill.title}
              data-reveal
              style={{ transitionDelay: `${(index % 2) * 70}ms` }}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.14] hover:bg-white/[0.04]"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-zinc-400 transition-colors duration-300 group-hover:bg-white/[0.1] group-hover:text-zinc-200">
                {skill.icon}
              </div>
              <h3 className="text-sm font-medium tracking-tight text-zinc-200">
                {skill.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROJECTS SECTION ===== */}
      <section
        id="projects"
        className="mx-auto w-full max-w-4xl scroll-mt-20 px-6 py-28 md:py-40 md:px-8"
      >
        <SectionHeading
          title="Selected work"
          subtitle="A few things I’ve built — with a focus on clarity, performance, and usability."
        />
        <div className="space-y-6">
          {projects.map((project, index) => (
            <article
              key={project.title}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
              className="group rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.14] hover:bg-white/[0.04] md:p-12"
            >
              <div className="flex items-start gap-4 md:gap-5">
                <span className="mt-1.5 flex-shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] leading-none text-zinc-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-medium tracking-[-0.01em] text-zinc-100 md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-500 md:text-base">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Details */}
                  <ul className="mt-6 space-y-2.5">
                    {project.details.map((detail, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs text-zinc-500 md:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 flex-shrink-0 text-zinc-600"
                        >
                          &bull;
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section
        id="contact"
        className="mx-auto w-full max-w-4xl scroll-mt-20 px-6 py-28 md:py-40 md:px-8"
      >
        <SectionHeading
          title="Let’s connect"
          subtitle="Open to connecting — reach me through any of the platforms below."
        />

        {/* Primary pill CTA */}
        <div data-reveal className="mb-14 -mt-8 text-center md:mb-16 md:-mt-10">
          <a
            href="mailto:arefin.nabil.988@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium tracking-tight text-black transition-all duration-300 hover:bg-zinc-200 hover:shadow-[0_0_24px_rgba(255,255,255,0.15)]"
          >
            Email me
            <ChevronRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
          {socialLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ transitionDelay: `${(index % 4) * 60}ms` }}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.14] hover:bg-white/[0.04]"
            >
              <span className="text-zinc-500 transition-colors duration-300 group-hover:text-zinc-200">
                {link.icon}
              </span>
              <span className="text-xs text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300">
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row md:px-8">
          <span className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} Nabil Arefin
          </span>
          <a
            href="#top"
            className="text-xs text-zinc-500 transition-colors duration-300 hover:text-white"
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </div>
  )
}
