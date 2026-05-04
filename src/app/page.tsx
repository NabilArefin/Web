'use client'

import Link from 'next/link'
import Particles from '@/components/starry-canvas'
import TiltCard from '@/components/tilt-card'
import Ripple from '@/components/ripple'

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
    href: '#',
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
    href: '#',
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
    href: '#',
  },
]

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/nabilarefin',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: 'https://x.com/NabilPial',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nabil-arefin/',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/the_unrelatable_schrodinger',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/8801850525005',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Signal',
    href: 'https://signal.me/#p/8801850525005',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
]

export default function Home() {
  return (
    <div className="w-full text-white">
      {/* ===== FULL-SCREEN INTRO ===== */}
      <div className="flex flex-col items-center justify-center w-screen h-screen overflow-hidden bg-gradient-to-tl from-black via-zinc-600/20 to-black">
        <nav className="my-16 animate-[fadeIn_3s_ease-in-out_forwards]">
          <ul className="flex items-center justify-center gap-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm duration-500 text-zinc-500 hover:text-zinc-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden w-screen h-px md:block bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 animate-bar-left" />

        <Particles
          className="absolute inset-0 -z-10 animate-[fadeIn_3s_ease-in-out_forwards]"
          quantity={100}
          staticity={50}
          ease={50}
        />

        <h1 className="py-3.5 px-0.5 z-10 text-4xl text-transparent duration-1000 bg-white cursor-default text-edge-outline animate-[title_3s_ease-out_forwards] font-display sm:text-6xl md:text-9xl whitespace-nowrap bg-clip-text">
          Nabil Arefin
        </h1>

        <div className="hidden w-screen h-px md:block bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 animate-bar-right" />

        <div className="my-16 text-center animate-[fadeIn_3s_ease-in-out_forwards]">
          <h2 className="text-sm text-zinc-500">
            Making some interesting projects in different languages.
          </h2>
        </div>
      </div>

      {/* ===== ABOUT SECTION ===== */}
      <section
        id="about"
        className="relative max-w-4xl mx-auto px-8 py-28 w-full"
      >
        <h3 className="text-xs uppercase tracking-widest text-zinc-600 mb-10">
          About
        </h3>
        <div className="relative border border-zinc-700/20 bg-zinc-950/30 p-8 md:p-12">
          {/* Decorative corner accents */}
          <span className="absolute top-0 left-0 w-8 h-px bg-gradient-to-r from-zinc-500 to-transparent" />
          <span className="absolute top-0 left-0 w-px h-8 bg-gradient-to-b from-zinc-500 to-transparent" />
          <span className="absolute bottom-0 right-0 w-8 h-px bg-gradient-to-l from-zinc-500 to-transparent" />
          <span className="absolute bottom-0 right-0 w-px h-8 bg-gradient-to-t from-zinc-500 to-transparent" />

          <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
            I am a Computer Science student with a strong focus on developing practical and performance-oriented solutions. My primary interests lie in software development and the creation of tools that enhance productivity, such as expense tracking systems and interactive web applications. I am particularly engaged in working with modern technologies, emphasizing clean and effective UI/UX design, while continuously strengthening my problem-solving abilities through mathematics and programming. My objective is to design and develop efficient, user-centric software that simplifies and optimizes everyday tasks.
          </p>

          {/* Skill badges */}
          <div className="mt-8 flex flex-wrap gap-2">
            {['Software Development', 'UI/UX Design', 'C Programming', 'Web Applications', 'Problem Solving', 'Data Structures', 'Algorithm Design', 'Memory Management'].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-xs border border-zinc-700/30 text-zinc-500 bg-zinc-900/50 hover:text-zinc-300 hover:border-zinc-600/50 transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section
        id="skills"
        className="max-w-4xl mx-auto px-8 py-28 w-full"
      >
        <h3 className="text-xs uppercase tracking-widest text-zinc-600 mb-12">
          Skills
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Programming Proficiency',
              desc: 'Strong foundation in languages such as C, C++, Java, or Python, with the ability to write efficient and maintainable code',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
              ),
            },
            {
              title: 'Data Structures & Algorithms',
              desc: 'Solid understanding of core concepts like arrays, linked lists, stacks, queues, trees, and algorithmic problem-solving techniques',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" /><line x1="12" y1="8" x2="5" y2="16" /><line x1="12" y1="8" x2="19" y2="16" /></svg>
              ),
            },
            {
              title: 'Problem-Solving Ability',
              desc: 'Analytical thinking and the ability to design logical solutions to computational and real-world problems',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><line x1="9" y1="18" x2="15" y2="18" /><line x1="10" y1="21" x2="14" y2="21" /></svg>
              ),
            },
            {
              title: 'Software Development Fundamentals',
              desc: 'Knowledge of software design principles, debugging, testing, and version control practices',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
              ),
            },
            {
              title: 'Database Management',
              desc: 'Basic understanding of relational databases, SQL, and data organization techniques',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>
              ),
            },
            {
              title: 'Web Development',
              desc: 'Familiarity with frontend and/or backend technologies for building responsive web applications',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
              ),
            },
            {
              title: 'Operating Systems Concepts',
              desc: 'Understanding of processes, memory management, and system-level operations',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /><path d="M6 8h.01" /><path d="M10 8h.01" /></svg>
              ),
            },
            {
              title: 'Computer Networks Basics',
              desc: 'Knowledge of networking concepts such as protocols, client-server architecture, and data communication',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
              ),
            },
            {
              title: 'UI/UX Awareness',
              desc: 'Ability to design user-friendly and intuitive interfaces',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /><path d="m15 5 3 3" /></svg>
              ),
            },
            {
              title: 'Version Control Systems',
              desc: 'Experience with tools like Git for collaboration and code management',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><path d="M6 21V9a9 9 0 0 0 9 9" /></svg>
              ),
            },
            {
              title: 'Debugging & Testing',
              desc: 'Ability to identify, analyze, and fix errors efficiently',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
              ),
            },
            {
              title: 'Time Management & Organization',
              desc: 'Capability to manage multiple projects and meet deadlines',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              ),
            },
            {
              title: 'Teamwork & Collaboration',
              desc: 'Experience working in teams, contributing to group projects, and communicating technical ideas clearly',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
              ),
            },
            {
              title: 'Adaptability & Continuous Learning',
              desc: 'Willingness to learn new technologies and stay updated with industry trends',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
              ),
            },
          ].map((skill) => (
            <TiltCard key={skill.title} tiltStrength={5} glareOpacity={0.05}>
              <Ripple color="rgba(255, 255, 255, 0.06)">
                <div className="border border-zinc-700/20 bg-zinc-950/30 p-6 hover:bg-zinc-900/30 hover:border-zinc-600/30 transition-all duration-500 group h-full">
                  <div className="flex items-start gap-4">
                    <span className="text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300 mt-0.5 flex-shrink-0">
                      {skill.icon}
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100 transition-colors duration-300 mb-1.5">
                        {skill.title}
                      </h4>
                      <p className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300 leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Ripple>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* ===== PROJECTS SECTION ===== */}
      <section
        id="projects"
        className="max-w-4xl mx-auto px-8 py-28 w-full"
      >
        <h3 className="text-xs uppercase tracking-widest text-zinc-600 mb-12">
          Projects
        </h3>
        <div className="space-y-6">
          {projects.map((project, index) => (
            <TiltCard key={project.title} tiltStrength={4} glareOpacity={0.04}>
              <Ripple color="rgba(255, 255, 255, 0.06)">
                <div className="border border-zinc-700/20 bg-zinc-950/30 p-8 md:p-10 hover:bg-zinc-900/30 hover:border-zinc-600/30 transition-all duration-500 group">
                  {/* Project number & title */}
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-xs text-zinc-700 font-mono mt-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <h4 className="text-base md:text-lg font-medium text-zinc-100 group-hover:text-white transition-colors duration-300">
                        {project.title}
                        <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1 opacity-0 group-hover:opacity-100">
                          &rarr;
                        </span>
                      </h4>
                      <p className="text-sm text-zinc-500 mt-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4 ml-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs border border-zinc-700/30 text-zinc-600 bg-zinc-900/30 group-hover:text-zinc-400 group-hover:border-zinc-600/30 transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Details */}
                  <ul className="mt-6 ml-8 space-y-2">
                    {project.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-xs md:text-sm text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300 flex items-start gap-2"
                      >
                        <span className="text-zinc-700 mt-1.5 flex-shrink-0">
                          &bull;
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Ripple>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section
        id="contact"
        className="max-w-4xl mx-auto px-8 py-28 w-full"
      >
        <h3 className="text-xs uppercase tracking-widest text-zinc-600 mb-4">
          Get in Touch
        </h3>
        <p className="text-sm text-zinc-500 mb-12 max-w-md">
          Feel free to reach out through any of the platforms below. I&apos;m always open to connecting.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
          {socialLinks.map((link) => (
            <TiltCard key={link.label} tiltStrength={8} glareOpacity={0.1}>
              <Ripple color="rgba(255, 255, 255, 0.1)">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-3 bg-zinc-950/50 border border-zinc-700/20 p-6 hover:bg-zinc-900/50 hover:border-zinc-600/40 transition-all duration-300"
                >
                  <span className="text-zinc-500 group-hover:text-zinc-300 transition-colors duration-300">
                    {link.icon}
                  </span>
                  <span className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300">
                    {link.label}
                  </span>
                </a>
              </Ripple>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-700/20 py-8 flex justify-center gap-8">
        <span className="text-xs text-zinc-700">
          &copy; {new Date().getFullYear()} Nabil Arefin
        </span>
      </footer>

      {/* Global Keyframes & Styles */}
      <style jsx global>{`
        /* Title animation from the repo */
        @keyframes title {
          0% {
            line-height: 0%;
            letter-spacing: 0.25em;
            opacity: 0;
          }
          25% {
            line-height: 0%;
            opacity: 0%;
          }
          80% {
            opacity: 100%;
          }
          100% {
            line-height: 100%;
            opacity: 100%;
          }
        }

        /* Fade-in with delay */
        @keyframes fadeIn {
          0% {
            opacity: 0%;
          }
          75% {
            opacity: 0%;
          }
          100% {
            opacity: 100%;
          }
        }

        /* Fade left — slides in from right and stays visible */
        @keyframes fadeLeft {
          0% {
            transform: translateX(100%);
            opacity: 0%;
          }
          100% {
            transform: translateX(0%);
            opacity: 100%;
          }
        }

        /* Fade right — slides in from left and stays visible */
        @keyframes fadeRight {
          0% {
            transform: translateX(-100%);
            opacity: 0%;
          }
          100% {
            transform: translateX(0%);
            opacity: 100%;
          }
        }

        @keyframes glow {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes rippleAnim {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 0;
          }
        }

        /* Bar animations — entrance slide + continuous glow */
        .animate-bar-left {
          animation: fadeLeft 1.5s ease-out forwards, glow 3s ease-in-out 1.5s infinite;
        }

        .animate-bar-right {
          animation: fadeRight 1.5s ease-out forwards, glow 3s ease-in-out 1.5s infinite;
        }

        /* Text edge outline from the repo's global.css */
        .text-edge-outline {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
        }

        /* Display font from the repo */
        .font-display {
          font-family: var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, sans-serif;
          font-weight: 500;
          letter-spacing: -0.02em;
        }

        /* Custom scrollbar for dark theme */
        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: #000;
        }

        ::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 3px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  )
}
