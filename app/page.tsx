"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence
} from "framer-motion";
import { Smartphone, ArrowUpRight, Code2, Menu, X, Globe } from "lucide-react";
import { useSystemSound } from "@/hooks/useSystemSound";
import ExperienceItem from "@/components/experience-item";
import ProjectLandscapeCard from "@/components/projects-and-landscape-card";
import HeroResumeButton from "@/components/hero-resume-button";
import ExpertiseCard from "@/components/expertise-card";
import EngineeringSkills from "@/components/engineering-skills-section";

// --- DATA ---
const MOBILE_PROJECTS = [
  {
    title: "MVP TAP",
    desc: "Built multiple Flutter modules for MVP TAP, a U.S. sports app where fans tip and follow athletes. I built the iOS and Android versions for a U.S. client and helped deploy both.",
    tags: ["Flutter", "Dart", "iOS", "Android"],
    featuredTag: "Flutter",
    image: "/images/MVP-TAP-Discover.webp",
    imageAlt: "MVP TAP athlete discovery and news feed",
    secondaryScreenshot: {
      src: "/images/MVP-TAP-Profile.webp",
      alt: "MVP TAP profile setup with fan, athlete, and business roles",
    },
    link: "https://mvptap.com/download/",
    linkLabel: "Get the app",
  },
  {
    title: "FaceMe Live",
    desc: "Real-time video calling mobile app with VOIP and PayPal integration.",
    tags: ["React Native", "Firebase", "Zego", "Stripe", "Pubnub", "AWS SDK"],
    image: "/images/FaceMe-Website-Screenshot.png",
    link: "https://faceme.live/",
    linkLabel: "Visit app website",
  },
  {
    title: "Restaurant Manager",
    desc: "Real-time restaurant order tracking mobile app.",
    tags: ["React Native", "TypeScript", "Firebase"],
    image: "/images/RestroManager-Website-Screenshot.png",
    link: "https://play.google.com/store/apps/details?id=com.cyberace.restromanagerplus",
    linkLabel: "View on Google Play",
  },
];

const WEB_PROJECTS = [
  {
    title: "Muschio",
    desc: "A UAE e-commerce storefront for niche and designer fragrances, with an English and Arabic catalog, scent discovery tools, and customizable sample sets.",
    tags: ["E-commerce", "English & Arabic", "Fragrance Discovery"],
    image: "/images/Muschio-Storefront-Screenshot.jpg",
    imageAlt: "Muschio storefront with its navigation and featured fragrances",
    link: "https://www.muschio.ae/en",
    linkLabel: "Visit Muschio",
  },
  {
    title: "Route Wave",
    desc: "A website for a UAE commercial transport company, showcasing its truck fleet, haulage services, and quote request process.",
    tags: ["Logistics", "Commercial Transport", "Quote Requests"],
    image: "/images/Route-Wave-Transport.jpg",
    imageAlt: "Commercial trucks on a highway near the Dubai skyline",
    link: "https://routewave.ae/",
    linkLabel: "Visit Route Wave",
  },
  {
    title: "T-Bros Appointment Booking",
    desc: "Car detailing booking system with Stripe payments and advanced scheduling.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Material UI"],
    image: "/images/T-Bros-Website-Screenshot.png",
    link: "https://t-bros.ca/booking",
    linkLabel: "Open booking site",
  },
  {
    title: "AI Image Platform",
    desc: "AI background removal & generation platform using Photoroom API.",
    tags: ["React", "Tailwind", "Redux", "AI"],
    image: "/images/Tsour-Website-Screenshot.png",
  },
  {
    title: "Travel CRM",
    desc: "Role-based CRM for travel agencies with MySQL & Firebase.",
    tags: ["React", "TypeScript", "Firebase", "Tailwind"],
    image: "/images/Millwoods-CRM-Website-Screenshot.png",
    link: "http://mwcrmdev.cyberace.site/login",
    linkLabel: "Open CRM",
  },
];

const PROJECT_GROUPS = [
  { id: "mobile-projects", title: "Mobile apps", projects: MOBILE_PROJECTS },
  { id: "web-projects", title: "Web projects", projects: WEB_PROJECTS },
];

const EXPERIENCES = [
  {
    company: "GoOrder",
    employmentType: "Full-time",
    location: "United Arab Emirates · On-site",
    role: "AI Automation and Digital Operations Manager",
    period: "Feb 2026 — Present",
    summary: "Build AI-assisted systems and improve day-to-day digital workflows for GoOrder’s restaurant technology platform.",
    points: [
      "Build and maintain automation workflows with OpenClaw and Hermes.",
      "Develop full-stack tools with the MERN stack, React Native, and Python, and maintain API integrations and backend services.",
      "Manage operational dashboards, monitor systems in real time, and troubleshoot issues.",
      "Manage restaurant onboarding and operational data, and improve customer support workflows through automation.",
      "Use AI to generate images and videos and support social media and marketing automation.",
    ],
    skills: ["OpenClaw", "Hermes", "AI Automation", "MERN Stack", "React Native", "Python", "API Integrations"],
  },
  {
    company: "Ditinus Technology Pvt. Ltd",
    location: "Mohali, Punjab",
    role: "MERN Stack Developer",
    period: "Dec 2023 — Sep 2025",
    points: [
      "Led end-to-end development of scalable MERN stack applications with Stripe/Razorpay integration.",
      "Project Lead for a U.S.-based React Native real-time communication app, managing delivery timelines.",
      "Optimized AWS environments and handled CI/CD pipelines for high-availability deployment.",
      "Mentored junior developers and enforced high code quality through rigorous reviews."
    ],
    skills: ["Flutter", "React Native", "AWS", "Firebase", "Stripe", "Redux", "Next.js"]
  },
  {
    company: "Bridgeon Solutions LLP",
    location: "Calicut, Kerala",
    role: "Software Developer",
    period: "Oct 2022 — Nov 2023",
    points: [
      "Developed responsive MERN applications, transitioning from Intern to Full-Time due to performance.",
      "Designed RESTful APIs using Node.js/Express with MongoDB architecture.",
      "Built internal HRM and tracking tools focusing on modular components and clean code."
    ],
    skills: ["Node.js", "Express", "MongoDB", "React", "React Native", "MERN Stack"]
  }
];

function StatItem({ Number, Label }: { Number: string; Label: string }) {
  return (
    <div className="group">
      <h4 className="text-4xl md:text-6xl font-black tracking-tighter group-hover:text-indigo-500 transition-colors duration-300">
        {Number}
      </h4>
      <p className="text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] text-white/40 mt-1">
        {Label}
      </p>
    </div>
  );
}
const RoleSwitcher = () => {
  const roles = ["Flutter", "MERN Stack", "React Native", "Next.js", "Node.js", "Full Stack", "React"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 overflow-hidden h-[24px]">
      <span className="font-bold text-sm md:text-base">MUHAMMAD<span className="hidden sm:inline"> NASEEF</span></span>
      <span className="text-white/30">|</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: "circOut" }}
          className="text-indigo-400 font-mono text-[10px] md:text-xs font-bold uppercase tracking-tighter truncate"
        >
          {roles[index]} Developer
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default function PortfolioPage() {
  const containerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const yHeroText = useTransform(smoothY, [0, 0.2], [0, -100]);
  const yBgShape = useTransform(smoothY, [0, 1], [0, -300]);
  const playClick = useSystemSound('/sounds/robo.mp3');
  return (
    <main ref={containerRef} className="bg-[#030303] text-white selection:bg-indigo-500/40 overflow-x-hidden">

      {/* --- 1. RESPONSIVE FLOATING HEADER --- */}
      <nav className="fixed top-4 md:top-6 inset-x-0 z-[100] px-4 md:px-6">
        <div className="max-w-5xl mx-auto backdrop-blur-xl bg-black/60 border border-white/10 rounded-full px-5 md:px-8 py-3 md:py-4 flex items-center justify-between shadow-2xl">
          <RoleSwitcher />

          <div className="hidden lg:flex gap-8 text-[10px] font-bold uppercase tracking-widest text-white/50">
            <a href="#projects" onClick={playClick} className="hover:text-white transition-colors">Work</a>
            <a href="#expertise" onClick={playClick} className="hover:text-white transition-colors">Skills</a>
            <a href="#contact" onClick={playClick} className="hover:text-white transition-colors text-indigo-400">Hire Me</a>
          </div>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-2 text-white/80 hover:text-white"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* --- 2. FULLSCREEN MOBILE MENU --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-black/95 z-[200] flex flex-col items-center justify-center gap-8 p-6 backdrop-blur-2xl"
          >
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 p-3 bg-white/5 rounded-full border border-white/10"
            >
              <X size={24} />
            </button>
            {['Home', 'Projects', 'Expertise', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                whileHover={{ scale: 1.1 }}
                className="text-4xl font-black tracking-tighter"
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- 3. ENHANCED RESPONSIVE HERO --- */}
      <section id="home" className="relative min-h-screen flex items-center px-6 md:px-20 overflow-hidden pt-24">

        {/* --- PARALLAX BACKGROUND ELEMENTS --- */}
        <motion.div
          style={{ y: yBgShape }}
          className="absolute top-[-5%] right-[-10%] w-[70vw] h-[70vw] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none z-0"
        />
        <motion.div
          style={{ y: useTransform(smoothY, [0, 1], [0, 200]) }}
          className="absolute bottom-[10%] left-[-5%] w-[40vw] h-[40vw] bg-blue-600/5 blur-[80px] rounded-full pointer-events-none z-0"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y: yHeroText }}
          >
            {/* 1. TOP LABEL */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-indigo-500" />
              <p className="font-mono text-indigo-500 tracking-[0.3em] uppercase text-[10px] md:text-sm">
                Availability: Open for Projects
              </p>
            </div>

            {/* 2. MAIN HEADLINE WITH INTEGRATED DATA */}
            <h1 className="text-[13vw] sm:text-[11vw] lg:text-[8.5vw] font-black leading-[0.85] tracking-tighter uppercase mb-8">
              Crafting<br />
              <span className="text-white/20">High-End</span><br />
              <div className="flex items-center flex-wrap gap-x-4">
                <span>Digital</span>
                {/* Subtle accent color for 'Experiences' */}
                <span className="text-indigo-600">.</span>
              </div>
            </h1>

            <p className="mb-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              I build iOS and Android apps with <strong className="text-indigo-300">Flutter</strong> and full-stack web applications with MERN.
            </p>

            {/* 3. DYNAMIC TECH PILLS */}
            <div className="flex flex-wrap gap-2 md:gap-4 mb-16">
              {["Flutter", "Dart", "React Native", "MERN Stack", "Next.js 14", "Node.js", "Cloud Architecture"].map((tech, i) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i }}
                  className="px-4 md:px-6 py-2 md:py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] md:text-xs font-mono font-bold hover:bg-white/10 hover:border-indigo-500/50 transition-all cursor-default"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
            <HeroResumeButton playClick={playClick} />

            {/* 4. DATA COUNTERS (The Experience Stats) */}
            <div className="grid grid-cols-2 md:flex md:gap-20 gap-8 border-t border-white/10 pt-12">
              <StatItem Number="03+" Label="Years of Experience" />
              <StatItem Number="25+" Label="Projects Delivered" />
              <StatItem Number="100%" Label="Client Satisfaction" />
            </div>
          </motion.div>
        </div>
      </section>
      <EngineeringSkills />
      {/* --- 4. EXPERTISE SECTION --- */}
      <section id="expertise" className="py-12 md:py-32 px-6 md:px-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tighter uppercase">Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ExpertiseCard icon={<Smartphone />} title="Mobile App Development" desc="Build cross-platform features with Flutter and Dart, create React Native apps, and support iOS and Android releases." />
            <ExpertiseCard icon={<Code2 />} title="Full Stack" desc="MERN stack specialist. Scalable backends with optimized React/Next.js frontends." />
            <ExpertiseCard icon={<Globe />} title="SEO & Scale" desc="Next.js architectures designed for high search visibility and user conversion." />
          </div>
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-24 bg-[#030303] px-6 py-16 text-white md:px-12 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mb-9 flex flex-wrap items-end justify-between gap-5 border-b border-white/10 pb-6">
            <h2 id="projects-heading" className="text-5xl font-black uppercase leading-none tracking-tighter sm:text-6xl lg:text-7xl">
              Projects
            </h2>
            <nav aria-label="Project categories" className="flex flex-wrap gap-2">
              {PROJECT_GROUPS.map(({ id, title }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={playClick}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-indigo-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
                >
                  {title}
                </a>
              ))}
            </nav>
          </header>
          <div className="space-y-12 md:space-y-16">
            {PROJECT_GROUPS.map(({ id, title, projects }) => (
              <section key={id} aria-labelledby={id} className="min-w-0">
                <h3 id={id} tabIndex={-1} className="mb-5 scroll-mt-28 text-2xl font-bold tracking-tight sm:text-3xl">
                  {title}
                </h3>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project) => (
                    <ProjectLandscapeCard key={project.title} project={project} playClick={playClick} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 md:py-32 bg-[#030303] text-white px-6 md:px-20">
        <div className="max-w-7xl mx-auto">

          {/* --- SECTION HEADER --- */}
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-8 md:mb-20 gap-8">
            <div className="max-w-xl">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="flex items-center gap-3 mb-6"
              >
                <span className="w-12 h-[1px] bg-indigo-500"></span>
                <span className="text-indigo-500 font-mono text-[10px] tracking-[0.4em] uppercase">Trajectory</span>
              </motion.div>
              <h3 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
                History<span className="text-white/20">.</span>
              </h3>
            </div>
            <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest pb-4">
              3+ Years Professional Journey
            </p>
          </div>

          {/* --- EXPERIENCE LIST --- */}
          <div className="flex flex-col border-t border-white/10">
            {EXPERIENCES.map((exp, i) => (
              <ExperienceItem key={exp.company} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. ENHANCED PREMIUM FOOTER --- */}
      <footer id="contact" className="relative bg-white text-black pt-24 md:pt-40 pb-12 px-6 rounded-t-[3rem] md:rounded-t-[5rem] overflow-hidden">

        {/* Big Background Text - Subtle Parallax */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap select-none pointer-events-none opacity-[0.05] text-[10vw] font-black italic">
          GET IN TOUCH
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center mb-20 md:mb-32">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 bg-black/5 text-[10px] font-bold uppercase tracking-widest">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Available for new projects
              </div>
            </motion.div>

            <motion.h2
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="text-[14vw] md:text-[10vw] font-black tracking-tighter leading-[0.8] mb-12 uppercase"
            >
              Let's create<br />
              <span className="text-indigo-600 italic">together.</span>
            </motion.h2>

            <motion.a
              href="mailto:muhammadnaseef140@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex max-w-full items-center gap-2 sm:gap-4 bg-black text-white px-4 sm:px-10 py-6 rounded-full text-base sm:text-xl md:text-3xl font-bold transition-all hover:bg-indigo-600 shadow-2xl"
            >
              <span className="min-w-0 wrap-anywhere">muhammadnaseef140@gmail.com</span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:size-8" />
            </motion.a>
          </div>

          {/* Footer Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-20 border-t border-black/10 text-sm">

            {/* Column 1: Brand & Time */}
            <div className="space-y-4">
              <img
                src={"/images/favicon.png"}
                alt={"N.Dev Logo"}
                className="w-40 h-20 object-cover object-top opacity-80 group-hover:opacity-100 transition-all duration-700"
              />
              {/* <h4 className="font-black text-xl tracking-tighter">N<span className="text-indigo-600">.</span>DEV</h4> */}
              <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-800">
                <p>Local Time</p>
                <p className="text-black font-bold">{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })} GMT+5</p>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[10px] uppercase text-indigo-500 mb-2">Navigation</p>
              {[
                { label: "Home", href: "#home" },
                { label: "Work", href: "#projects" },
                { label: "Expertise", href: "#expertise" },
                { label: "Experience", href: "#experience" },
              ].map(({ label, href }) => (
                <a key={href} href={href} className="font-bold hover:text-indigo-600 transition-colors w-fit">{label}</a>
              ))}
            </div>

            {/* Column 3: Socials */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[10px] uppercase text-indigo-500 mb-2">Socials</p>
              <a href="https://linkedin.com/in/muhammad-naseef-6b342926a" className="font-bold hover:text-indigo-600 transition-colors w-fit flex items-center gap-2">LinkedIn <ArrowUpRight size={14} /></a>
              <a href="https://github.com/naseef786" className="font-bold hover:text-indigo-600 transition-colors w-fit flex items-center gap-2">GitHub <ArrowUpRight size={14} /></a>
              <a href="https://twitter.com/naseef_ac" className="font-bold hover:text-indigo-600 transition-colors w-fit flex items-center gap-2">Twitter <ArrowUpRight size={14} /></a>
            </div>

            {/* Column 4: Location */}
            <div className="md:text-right">
              <p className="font-mono text-[10px] uppercase text-indigo-500 mb-4">Location</p>
              <p className="font-bold text-lg leading-tight">
                Based in Dubai,<br />
                Working Worldwide.
              </p>
            </div>
          </div>

          {/* Copyright Line */}
          <div className="mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-black/40">
            <p>© 2026 MUHAMMAD NASEEF. ALL RIGHTS RESERVED.</p>
            <p>EST. 2022</p>
          </div>
        </div>
      </footer>
    </main>
  );
}