"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Youtube, Calendar, Bot, User, QrCode, X, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { CgFileDocument } from "react-icons/cg";
import { SiLeetcode } from "react-icons/si";
import { ExperienceItem } from "./components/ExperienceItem";
import { GithubGraph } from "./components/GithubGraph";
import { TechStack } from "./components/TechStack";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { QRCodeSVG } from "qrcode.react";
import { ThemeToggle } from "./components/ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import ProfileImage from './components/ProfileImage'; // Adjust path depending on your alias config

import { getMarkdownContent } from "./data/content";

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1971.3728.2914a.077.077 0 01-.0066.1277 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
  </svg>
);


export default function Home() {
  const [time, setTime] = useState<string>("");
  const [showQR, setShowQR] = useState(false);
  const [mode, setMode] = useState<"human" | "agent">("human");
  // FIX: removed unused libraryExpanded state

  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const markdownContent = getMarkdownContent(time);
  const [command, setCommand] = useState("javac");

  useEffect(() => {
    const commands = ["javac", "tcc -run", "python3", "go run", "mvn spring-boot:run", 'mysql -u root -p', "make run"];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % commands.length;
      setCommand(commands[currentIndex]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Smooth scroll helper
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center bg-background text-foreground px-4 pt-16 selection:bg-foreground dark:selection:bg-background selection:text-background dark:selection:text-foreground pb-32 sm:px-6 sm:pt-24 sm:pb-40 overflow-x-hidden transition-colors duration-300">

      {/* Desktop Floating Navbar — hidden on mobile */}
      {mode === "human" && (
        <div className="fixed top-6 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-foreground/20 bg-background/90 px-3 py-2 backdrop-blur-md sm:flex shadow-sm">
          {[
            { label: "Intro", id: "intro" },
            { label: "About", id: "about" },
            { label: "Tech Stack", id: "tech_stack" },
            { label: "Projects", id: "projects" },
            { label: "Experience", id: "experience" },
            { label: "Contact", id: "contact" },
          ].map((nav) => (
            <a
              key={nav.id}
              href={`#${nav.id}`}
              onClick={(e) => handleScroll(e, nav.id)}
              className="rounded-full px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-black dark:text-gray-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              {nav.label}
            </a>
          ))}
	  {/* blog link */}
	  <Link
	    href="/blog/"
	    className="rounded-full px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-black dark:text-gray-400 dark:hover:bg-zinc-800 dark:hover:text-white"
	  >
	    Blog
	  </Link>
        </div>
      )}

      {/* FIX: Top-right controls — mode toggle + theme toggle (theme toggle visible on mobile here) */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-3 sm:top-6 sm:right-6">
        {/* Theme toggle visible on mobile since sidebar is hidden */}
        <div className="sm:hidden">
          <ThemeToggle />
        </div>

        <button
          onClick={() => setMode(mode === "human" ? "agent" : "human")}
          className="group relative flex h-7 w-12 cursor-pointer rounded-full bg-gray-200 dark:bg-zinc-700 p-1 transition-colors duration-200 ease-in-out hover:bg-gray-300 dark:hover:bg-zinc-600 focus:outline-none"
          role="switch"
          aria-checked={mode === "agent"}
          title={`Switch to ${mode === "human" ? "agent" : "human"} mode`}
        >
          <div
            className={`flex h-5 w-5 transform items-center justify-center rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${mode === "agent" ? "translate-x-5" : "translate-x-0"}`}
          >
            {mode === "human" ? (
              <User className="h-3 w-3 text-black" />
            ) : (
              <Bot className="h-3 w-3 text-black" />
            )}
          </div>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === "agent" ? (
          /* Agent Mode - Markdown View */
          <motion.main
            key="agent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex w-full max-w-2xl flex-col items-start text-left px-0"
          >
            <pre
              className="w-full whitespace-pre-wrap font-mono text-sm leading-relaxed text-black dark:text-gray-300 selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black antialiased"
              style={{ fontFamily: '"Courier New", Courier, "Lucida Sans Typewriter", "Lucida Console", monospace' }}
            >
              {markdownContent}
            </pre>
          </motion.main>
        ) : (
          /* Human Mode - Original View */
          <motion.main
            key="human"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex w-full max-w-2xl flex-col items-center text-center pt-8 sm:pt-4"
          >
            {/* FIX: Profile image + intro — stacks vertically on mobile, side-by-side on md+ */}
            <div id="intro" className="w-full flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mb-12 mb-16 scroll-mt-28">

              <div className="relative h-40 w-40 sm:h-52 sm:w-52 md:h-64 md:w-64 overflow-hidden flex-shrink-0 rounded-4xl">
                <ProfileImage />
              </div>

              {/* Typography Content */}
              <div className="flex flex-col items-center md:items-start text-center md:text-left w-full min-w-0">
                {/* FIX: removed whitespace-nowrap which caused overflow on mobile */}
                <div className="mb- flex flex-col items-center md:items-start gap-1 w-full">
                  <span className="font-mono text-lg sm:text-2xl md:text-33xl text-foreground/50 tracking-tight">
                    <span className="text-foreground/30 select-none">❯ </span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={command}
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="inline-block align-baseline"
                      >
                        {command}
                      </motion.span>
                    </AnimatePresence>
                  </span>

                  <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl font-sans text-slate-800 dark:text-zinc-100 leading-tight text-center md:text-left w-full">  Sanjay Sankar
                  </h1>
                </div>

                {/* Phonetic & Time — FIX: wraps gracefully on mobile */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-sm sm:text-base font-semibold text-foreground/80 sm:text-lg">
                  <div className="flex items-center gap-1.5">
                    <span className="text-foreground/40">•</span>
                    <span>Based In TamilNadu , India</span>
                    <span className="text-foreground/40">•</span>
                    <span className="tabular-nums">{time || "00:00"}</span>
                    <span className="text-xs uppercase tracking-widest">IST</span>
                  </div>
                  <span>/சஞ்சய் சங்கர்/</span>
                  {/* <div className="flex items-center gap-2.5 rounded-full border border-emerald-500/10 bg-emerald-500/5 px-3 py-1 text-xs font-medium text-emerald-600 dark:border-emerald-400/10 dark:bg-emerald-400/5 dark:text-emerald-400 select-none"> */}
                  {/* <span className="relative flex h-2 w-2"> */}
                  {/* <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span> */}
                  {/* <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span> */}
                  {/* </span> */}
                  {/* <span>Open to New Opportunities</span> */}
                  {/* <span className="text-emerald-300 dark:text-emerald-700/60">•</span> */}
                  {/* <span className="font-mono text-[15px] tracking-wider uppercase opacity-80">backend_development</span> */}
                  {/* </div> */}
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="mb-16 w-full text-left">
              <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Education
              </h2>
              <div className="space-y-12">
                <ExperienceItem
                  title="Velalar College of Engineering and Technology , Erode "
                  role="AI & Data Science Engineering"
                >
                  <p>2022 - Present</p>
                </ExperienceItem>

              </div>
            </div>

            {/* Contributions Section */}
            <div className="mb-16 w-full text-left">
              <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                GitHub Contributions
              </h2>
              <GithubGraph />
            </div>

            {/* About Section */}
            <div id="about" className="w-full space-y-4 text-left text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg md:text-xl scroll-mt-28">
              <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                About me
              </h2>
              <p>
                a backend & systems engineer who likes to build {" "}
                <a href="https://en.wikipedia.org/wiki/Scalability" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-black dark:hover:text-white transition-colors">
                  scalable systems
                </a>{" "}
                and explore different paradigms in programming .
              </p>
              <p>
                currently crafting a{" "}
                <a href="https://github.com/sanjaysankar2030/JetStream" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-black dark:hover:text-white transition-colors">
                  distributed file system from scratch in golang
                </a>
                , because understanding something deeply means building it from scratch.
              </p>
              <p>
                open to{" "}
                <a href="https://drive.google.com/file/d/1oqjKdbVtGpeqLFkaaNdL05044bJcgRJ5/view" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-black dark:hover:text-white transition-colors">
                  internships and campus placements
                </a>
                . if you&apos;re building something ambitious I will be glad to be a part of it .
              </p>
            </div>
            <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" />
            {/* Tech Stack Section */}
            {/* <div id="projects" className="mt-16 mb-16 w-full text-left scroll-mt-28"> */}

            <div id="tech_stack" className="mt-16 mb-16 w-full text-left scroll-mt-28">
              <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Tech Stack
              </h2>
              <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
                I&apos;m a generalist at heart who likes to experiment with programs, but here&apos;s the core stack i have spent the most my time with .
              </p>
              <TechStack />
            </div>

            {/* Projects Spotlight Section */}
            <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" />
            <div id="projects" className="mt-16 mb-16 w-full text-left scroll-mt-28">

              <div className="mb-16 w-full text-left">
                <ExperienceItem

                  title="Projects Spotlight"
                  role="Software Development"
                >
                  <div className="space-y-8 mt-4">

                    <div className="space-y-1">
                      <h3 className="text-gray-900 dark:text-gray-100 font-medium">Fleet Managment and Route Optimization Engine</h3>
                      <p className="text-sm text-gray-400 dark:text-gray-500">Spring (Java)</p>
                      <p className="text-gray-600 dark:text-gray-400">Route optimization engine for multi-stop delivery logistics using Greedy TSP, 2-opt local search, and Genetic
                        Algorithm variants; benchmarked algorithms across 5–20 deliveries. Integrated GraphHopper API with Haversine
                        fallback and circuit-breaker resilience.</p>
                      <a href="https://github.com/sanjaysankar2030/Fleet-Management-and-Route-Optimization-Engine/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-medium text-black dark:text-white underline underline-offset-4 hover:text-gray-600 dark:hover:text-gray-300">View Github</a>
                    </div>

                    <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-5" />

                    <div className="space-y-1">
                      <h3 className="text-gray-900 dark:text-gray-100 font-medium">Distributed File System with Content-Addressed Storage</h3>
                      <p className="text-sm text-gray-400 dark:text-gray-500">Golang</p>
                      <p className="text-gray-600 dark:text-gray-400">Serverless peer-to-peer file system in Go . Implements SHA-1 content-addressed storage (CAS) for collision-proof
                        file layout, AES-256-CTR encryption for in-transit data, and gossip-based replication across all connected peers
                        via TCP.</p>
                      <a href="https://github.com/sanjaysankar2030/JetStream" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-medium text-black dark:text-white underline underline-offset-4 hover:text-gray-600 dark:hover:text-gray-300">View Github</a>
                    </div>

                    <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-5" />

                    <div className="space-y-1">
                      <h3 className="text-gray-900 dark:text-gray-100 font-medium">Bingo - A Dynamic Keyboard based AI Agent Environment </h3>
                      <p className="text-sm text-gray-400 dark:text-gray-500">Java , TamboUI </p>
                      {/* <p className="text-gray-600 dark:text-gray-400">A fast, keyboard- and mouse-driven TUI model switcher for coding agent CLIs inside psmux */}
                      {/* </p> */}
                      <p className="text-gray-600 dark:text-gray-400">Switch between Pi, OpenAI Codex, Google Antigravity (agy), and OpenCode models from a single fuzzy-searchable terminal picker — opening each model in its own dedicated multiplexer tab or jumping straight back to an existing one
                      </p>
                      <a href="https://github.com/sanjaysankar2030/bingo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-medium text-black dark:text-white underline underline-offset-4 hover:text-gray-600 dark:hover:text-gray-300">View Github</a>
                    </div>


                    {/* <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-5" /> */}

                  </div>
                </ExperienceItem>
              </div>
              <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-5" />

              {/* Certifications Section */}
              {/* <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" /> */}
              <div className="mb-16 w-full text-left">
                <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                  Certifications
                </h2>
                <div className="w-full">
                  <div className="flex items-start justify-between gap-4 py-4 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-black dark:text-white leading-snug">IBM Java Developer Professional Certificate</p>
                      <p className="mt-0.5 text-xs text-gray-500">IBM <span className="mx-1">·</span> Mar 2026</p>
                      <p className="mt-1 text-xs text-gray-400 dark:text-gray-600">Cloud Native, Microservices, Containers, DevOps, and Agile</p>
                    </div>
                    <a href="https://www.credly.com/badges/f41d93af-bae9-4a17-830d-496e4972472c/linked_in_profile" target="_blank" rel="noopener noreferrer" className="shrink-0 mt-0.5 text-xs text-gray-400 dark:text-gray-600 underline underline-offset-4 hover:text-black dark:hover:text-white transition-colors">Link to Credential</a>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-4 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-black dark:text-white leading-snug">AWS Cloud Practitioner Essentials</p>
                      <p className="mt-0.5 text-xs text-gray-500">Amazon Web Services (AWS) <span className="mx-1">·</span> Mar 2026 <span className="mx-1">·</span> ID: QMWWTGJGKC9B</p>
                      <p className="mt-1 text-xs text-gray-400 dark:text-gray-600">Foundational cloud computing and AWS services</p>
                    </div>
                    <a href="https://www.coursera.org/account/accomplishments/records/QMWWTGJGKC9B" target="_blank" rel="noopener noreferrer" className="shrink-0 mt-0.5 text-xs text-gray-400 dark:text-gray-600 underline underline-offset-4 hover:text-black dark:hover:text-white transition-colors">Link to Credential</a>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-black dark:text-white leading-snug">Programming with Google Go</p>
                      <p className="mt-0.5 text-xs text-gray-500">UC Irvine <span className="mx-1">·</span> ID: O070J3MJK7Q6</p>
                      <p className="mt-1 text-xs text-gray-400 dark:text-gray-600">Go Specialization</p>
                    </div>
                    <a href="https://www.coursera.org/account/accomplishments/specialization/certificate/O070J3MJK7Q6" target="_blank" rel="noopener noreferrer" className="shrink-0 mt-0.5 text-xs text-gray-400 dark:text-gray-600 underline underline-offset-4 hover:text-black dark:hover:text-white transition-colors">Link to Credential</a>
                  </div>
                </div>
              </div>

              {/* </div> */}
              {/* Experience Section */}
              {/* <div id="experience" className="mt-16 mb-16 w-full text-left scroll-mt-28"> */}
              <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" />

              <h2 id="experience" className="text-gray-900 dark:text-gray-100 font-medium text-lg scroll-mt-28">
                Experience and OpenSource Contributions
              </h2>
              <div className="mt-8 space-y-12">
                {/* Internship 1: Infotact */}
                <div className="group relative">
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-baseline">
                    <h3 className="text-gray-900 dark:text-gray-100 font-medium text-lg">
                      Infotact Software Solutions
                    </h3>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Full Stack Java Intern
                    </p>
                  </div>
                  <div className="mt-4 space-y-3 text-gray-600 dark:text-gray-400">
                    <p>
                      Architected and maintained enterprise-level applications using the Spring Boot ecosystem,
                      focusing on scalable backend logic and seamless frontend integration.
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 pl-2 text-sm leading-relaxed">
                      <li>Designed and documented RESTful APIs using Swagger/OpenAPI, ensuring high discoverability and clear documentation.</li>
                      <li>Streamlined development by implementing Lombok for boilerplate reduction and utilized Postman for automated API testing.</li>
                      <li>Optimized data persistence layers and managed relational schemas to support high-concurrency operations.</li>
                    </ul>
                  </div>
                </div>
                <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" />

                <div className="group relative">
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-baseline">
                    <h3 className="text-gray-900 dark:text-gray-100 font-medium text-lg">
                      Spring Initilzr TUI
                    </h3>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      OpenSource Contribution
                    </p>
                  </div>
                  <div className="mt-4 space-y-3 text-gray-600 dark:text-gray-400">
                    <p>
                      Contributed to a Terminal Based Spring Boot Initializer with a custom terminal user interface with vim modal
                      text editing.
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 pl-2 text-sm leading-relaxed">
                      <li>Conducted detailed analysis and hands on testing on the terminal user interface .</li>
                      <li>Implemented and tested a Theme Switcher interface on top of the existing implemetation using TamboUI and Java.</li>
                      <li>Collaborated and Implemented the solution and also added a gruber darker theme for the tui interface .</li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>

            {/* Projects Spotlight Section */}

            <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" />
            <div className="mb-16 w-full text-left">
              <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Documentation
              </h2>
              <div className="space-y-3 text-lg text-gray-600 dark:text-gray-400">
                <p>
                  {/* Added mr-3 for a clean gap */}
                  <span className="text-foreground/40 mr-3">•</span>

                  View my professional experience and technical background in my{" "}
                  <a
                    href="https://drive.google.com/file/d/1-YyJnq4rgp9Bb6zSc0tYplq6Lqb5Sxvf/view?usp=sharing"
                    target="_blank"
                    rel="s noreferrer"
                    className="text-black dark:text-white underline underline-offset-4 hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
                  >
                    updated resume
                  </a>
                </p>
                <p>
                  {/* Added mr-3 for a clean gap */}
                  <span className="text-foreground/40 mr-3">•</span>
                  Interested in my architectural approach? check out my{" "}
                  <a
                    href="https://drive.google.com/file/d/1-YyJnq4rgp9Bb6zSc0tYplq6Lqb5Sxvf/view?usp=sharing"
                    target="_blank"
                    rel="noopener "
                    className="text-black dark:text-white underline underline-offset-4 hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
                  >
                    system design breakdowns
                  </a>
                </p>
              </div>
            </div>
            <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" />

            {/* Writings & Blogs Section
            <div className="mb-16 w-full text-left">
              <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Writings & Blogs
              </h2>
              <p className="w-full text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                i host my thoughts on{" "}
                <a
                  href="https://medium.com/@adityapatil24680"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black dark:text-white underline underline-offset-4 transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                >
                  medium
                </a>{" "}
                rather than building a custom site. instead of overengineering and reinventing the wheel, i prefer leveraging a mature platform that lets me focus on what matters: sharing insights on ai systems, product strategy, and technical architecture.
              </p>
            </div> */}

            {/* <div className="mb-12 w-full text-left"> */}
            <div id="contact" className="w-full text-left scroll-mt-28">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Philosophy & Influences
              </h2>

              <div className="max-w-2xl space-y-6 text-base leading-relaxed text-gray-600 dark:text-gray-400">
                <div className="border-l-2 border-gray-300 dark:border-gray-700 pl-4 my-6">
                  <p className="italic text-gray-500 dark:text-gray-400">

                    Life isn&apos;t just about passing on your genes. We can leave behind much
                    more than just DNA. Through speech, music, literature, and movies... what
                    we&apos;ve seen, heard, felt... anger, joy, and sorrow... these are the
                    things I will pass on. That&apos;s what I live for. We need to pass the
                    torch, and let our children read our messy and sad history by its light.
                    We have all the magic of the digital age to do that with. Earth may not
                    be forever, but we still have the responsibility to leave what traces
                    of life we can. Building the future and keeping the past alive are one
                    and the same thing.
                  </p>
                  <span className="block mt-2 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    —  Solid Snake ( Metal Gear Solid )
                  </span>
                </div>
                <p>
                  {/* I focus on the intersection of technical rigor and thoughtful architecture, driven by a need to understand systems at a fundamental level. My approach to engineering is deeply shaped by creators who prioritize building from the ground up and setting high technical standards. */}
                  This quote is really relevant in the age of AI and one of my favorites, after all AI is nothing but a box that splits the next probable output that will satisfy the user . That is not how the world is build on . It is built upon ideas that people came up with themselves and defended until proven wrong . That is what makes someone human and that is what i believe in .
                </p>

                <p>
                  I highly value the low-level exploration of{' '}
                  <a href="https://www.twitch.tv/tsoding" target="_blank" rel="noopener noreferrer" className="font-medium text-black dark:text-white underline underline-offset-4 hover:opacity-70">Tsoding</a>,
                  the minimalist, yet incredibly useful principles of{' '}
                  <a href="https://nothings.org/" target="_blank" rel="noopener noreferrer" className="font-medium text-black dark:text-white underline underline-offset-4 hover:opacity-70">Sean Barrett</a>,
                  and the exceptional technical breadth of{' '}
                  <a href="https://www.bellard.org/" target="_blank" rel="noopener noreferrer" className="font-medium text-black dark:text-white underline underline-offset-4 hover:opacity-70">Fabrice Bellard</a>.
                </p>

              </div>
            </div>            <div className="mb-12 w-full text-left">
              <hr className="w-full border-t border-gray-200 dark:border-gray-800 my-8" />

              <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-gray-400">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  connect with me on{" "}
                  <a
                    href="https://www.linkedin.com/in/sankarsanjay/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black dark:text-white underline underline-offset-4 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    linkedin
                  </a>{" "}
                  or shoot an email to{" "}
                  <a
                    href="mailto:sanjaysankar2030@gmail.com"
                    className="text-black dark:text-white underline underline-offset-4 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    sanjaysankar2030@gmail.com
                  </a>
                </p>

                {/* FIX: Desktop-only left sidebar — hidden on mobile */}
                <nav className="fixed left-6 top-1/2 z-50 hidden lg:flex -translate-y-1/2 flex-col items-center gap-7 rounded-3xl border border-gray-200 dark:border-zinc-700 bg-white/70 dark:bg-zinc-900/80 px-4 py-5 shadow-sm backdrop-blur-md transition-all hover:bg-white/90 dark:hover:bg-zinc-900 text-gray-400 dark:text-zinc-500">
                  <div className="flex items-center gap-6">
                    <ThemeToggle />
                  </div>
                  <a
                    href="https://github.com/sanjaysankar2030"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
                    title="GitHub"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com/in/sankarsanjay"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
                    title="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="https://x.com/tremblenull"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
                    title="Twitter/X"
                  >
                    <FaXTwitter className="h-5 w-5" />
                  </a>
                  <a
                    href="https://drive.google.com/file/d/1-YyJnq4rgp9Bb6zSc0tYplq6Lqb5Sxvf/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
                    title="Resume"
                  >
                    <CgFileDocument className="h-5 w-5" />
                  </a>
                  {/* <button
                    onClick={() => setShowQR(true)}
                    className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
                    title="Show QR Code"
                  >
                    <QrCode className="h-5 w-5" />
                  </button> */}
                  <a
                    href="https://neetcode.io/user/CoolWarg229"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
                    title="Resume"
                  >
                    < SiLeetcode className="h-5 w-5" />
                  </a>
                </nav>

                {/* FIX: Mobile social row — horizontal bar at bottom, only shown on mobile */}
                <div className="flex lg:hidden items-center justify-center gap-6 pt-4 text-gray-400 dark:text-zinc-500">
                  <a href="https://github.com/sanjaysankar2030" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors" title="GitHub">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="https://linkedin.com/in/sankarsanjay/" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors" title="LinkedIn">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href="https://x.com/tremblenull" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors" title="Twitter/X">
                    <FaXTwitter className="h-5 w-5" />
                  </a>
                  <a href="https://drive.google.com/file/d/1-YyJnq4rgp9Bb6zSc0tYplq6Lqb5Sxvf/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors" title="YouTube">
                    <Youtube className="h-5 w-5" />
                  </a>
                  <button
                    onClick={() => setShowQR(true)}
                    className="hover:text-black dark:hover:text-white transition-colors"
                    title="Show QR Code"
                  >
                    <QrCode className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="w-full py-6 text-center font-mono text-xs text-gray-500 flex flex-col items-center gap-1">
              <p>&copy; {new Date().getFullYear()} Sanjay Sankar. All rights reserved.</p>
              <div className="flex items-center gap-2 text-gray-400 text-[11px] bg-gray-100 dark:bg-gray-900 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-800">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>v1.0.0</span>
                <span>•</span>
                <span>branch: urmom</span>
                <span>•</span>
                <span>status: deployed</span>
              </div>
            </div>
          </motion.main>

        )}
      </AnimatePresence>

      {/* QR Code Modal Overlay */}
      {/* FIX: guard window.location.href access behind typeof window check */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowQR(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 dark:bg-black/60"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900 w-[calc(100%-2rem)] max-w-xs"
            >
              <button
                onClick={() => setShowQR(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="rounded-lg bg-white p-3">
                {typeof window !== "undefined" && (
                  <QRCodeSVG value={window.location.href} size={160} />
                )}
              </div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Scan to share portfolio</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
