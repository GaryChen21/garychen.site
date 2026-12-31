import { useRef, useState, useEffect, useCallback, useContext } from "react";
import { Link } from "react-router-dom";
import { TbCode, TbSchool, TbArrowUpRight } from "react-icons/tb";
import { motion, useReducedMotion } from "framer-motion";
import { ContainerContext } from "@/context/ContainerProvider";
import garyProfile from "../../../../gary-profile.jpg";
import { OWNER_NAME } from "@/config/Identity";

const FOCUS_AREAS = [
  {
    label: "AI Tooling & Agents",
    detail:
      "Context firewalls, MCP servers, and multi-agent simulations built with strict schemas and measurable benchmarks.",
  },
  {
    label: "Cloud Technology",
    detail:
      "Computer Science specialization focused on cloud architecture, backend APIs, and resilient deployment pipelines.",
  },
  {
    label: "Interactive Web Systems",
    detail:
      "Browser-first TypeScript applications and zero-backend co-op experiences designed for speed and clarity.",
  },
] as const;

const RECENT_BUILDS = [
  {
    name: "Dead Internet Lab",
    role: "14-agent feed algorithm observatory",
    href: "https://deadinternet.garychen.site",
  },
  {
    name: "VIVASA",
    role: "2-player co-op psychological horror game",
    href: "https://vivasa.garychen.site",
  },
  {
    name: "Unbloat",
    role: "Lossless context firewall for AI coding agents",
    href: "https://github.com/GaryChen21/unbloat",
  },
] as const;

export default function About() {
  const { setFullPathName } = useContext(ContainerContext);
  const prefersReducedMotion = useReducedMotion();
  const centerpieceRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const badge1Ref = useRef<HTMLDivElement>(null);
  const badge2Ref = useRef<HTMLDivElement>(null);

  const [lines, setLines] = useState<
    { x1: number; y1: number; x2: number; y2: number }[]
  >([]);

  const updateLines = useCallback(() => {
    if (!centerpieceRef.current || !avatarRef.current) return;
    const containerRect = centerpieceRef.current.getBoundingClientRect();
    const avatarRect = avatarRef.current.getBoundingClientRect();

    const avatarX =
      avatarRect.left + avatarRect.width / 2 - containerRect.left;
    const avatarY =
      avatarRect.top + avatarRect.height / 2 - containerRect.top;

    const badges = [badge1Ref.current, badge2Ref.current];
    const newLines = badges.map((badgeEl) => {
      if (!badgeEl) {
        return { x1: avatarX, y1: avatarY, x2: avatarX, y2: avatarY };
      }
      const badgeRect = badgeEl.getBoundingClientRect();
      const badgeX = badgeRect.left + badgeRect.width / 2 - containerRect.left;
      const badgeY = badgeRect.top + badgeRect.height / 2 - containerRect.top;
      return { x1: avatarX, y1: avatarY, x2: badgeX, y2: badgeY };
    });

    setLines(newLines);
  }, []);

  useEffect(() => {
    updateLines();
    window.addEventListener("resize", updateLines);
    const timer = setTimeout(updateLines, 500);
    return () => {
      window.removeEventListener("resize", updateLines);
      clearTimeout(timer);
    };
  }, [updateLines]);

  const revealInitial = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 };
  const revealTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="about"
      className="relative z-20 w-full px-4 py-24 md:py-32 font-light text-neutral-700 dark:text-neutral-300 sm:px-6 lg:px-8 xl:px-20 overflow-hidden bg-[#fafafa] dark:bg-[#0a0a0a] shadow-[0_-30px_60px_-15px_rgba(0,0,0,0.45)] rounded-t-[2.5rem] border-t border-neutral-200/70 dark:border-neutral-800/80"
    >
      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center">
        {/* Section Header */}
        <motion.div
          initial={revealInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="flex flex-col items-center text-center gap-4 mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white tracking-tight">
            The Mind Behind <br className="hidden sm:block" />
            <span className="bg-linear-to-r from-neutral-900 via-neutral-500 to-neutral-900 dark:from-white dark:via-neutral-400 dark:to-white bg-clip-text text-transparent">
              The Code.
            </span>
          </h2>
        </motion.div>

        {/* Centerpiece: Profile Image & Anchored Discipline Callouts */}
        <div
          ref={centerpieceRef}
          className="relative w-full max-w-2xl flex justify-center mb-20 md:mb-24"
        >
          {/* Subtle Architectural Connecting Lines */}
          <svg
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10"
          >
            {lines.map((line, idx) => (
              <motion.line
                key={idx}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: 0.15 + idx * 0.1 }}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="text-neutral-300 dark:text-neutral-700"
              />
            ))}
          </svg>

          {/* Profile Picture */}
          <motion.div
            ref={avatarRef}
            initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.94, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={revealTransition}
            onAnimationComplete={updateLines}
            className="relative z-20"
          >
            <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-full p-0.75 bg-linear-to-br from-neutral-300 via-neutral-100 to-neutral-400 dark:from-neutral-700 dark:via-neutral-500 dark:to-neutral-800 shadow-xl shadow-black/5 dark:shadow-black/40">
              <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-neutral-900 border-4 border-white dark:border-[#0a0a0a]">
                <img
                  src={garyProfile}
                  alt={`${OWNER_NAME} portrait`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          {/* Callout 1 - Top Left */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { x: 24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : 0.2 }}
            onAnimationComplete={updateLines}
            className="hidden lg:flex absolute top-4 -left-10 z-30"
          >
            <div className="px-4 py-3 rounded-2xl bg-white dark:bg-[#121212] shadow-sm border border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
              <div
                ref={badge1Ref}
                className="p-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-xl"
              >
                <TbSchool aria-hidden="true" className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Specialization
                </span>
                <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  Cloud Technology
                </span>
              </div>
            </div>
          </motion.div>

          {/* Callout 2 - Bottom Right */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { x: -24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : 0.3 }}
            onAnimationComplete={updateLines}
            className="hidden lg:flex absolute bottom-4 -right-10 z-30"
          >
            <div className="px-4 py-3 rounded-2xl bg-white dark:bg-[#121212] shadow-sm border border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
              <div
                ref={badge2Ref}
                className="p-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-xl"
              >
                <TbCode aria-hidden="true" className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Focus
                </span>
                <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  AI &amp; Agent Tooling
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Asymmetric Editorial 2-Column Composition */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (7 cols): Grounded Bio + Direct Navigation */}
          <motion.div
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={revealTransition}
            className="lg:col-span-7 flex flex-col justify-between gap-8 rounded-3xl bg-white dark:bg-[#121212] border border-neutral-200 dark:border-neutral-800/90 p-7 sm:p-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-500"
                />
                <span>About {OWNER_NAME}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-neutral-900 dark:text-neutral-100">
                Computer Science student specializing in Cloud Technology, building practical AI tooling and browser-first software.
              </h3>

              <div className="space-y-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                <p>
                  Most of my work sits where systems engineering meets applied AI. I prefer tools with clear constraints and measurable outcomes: a lossless context firewall that cuts redundant token replay in coding agents, a 14-agent social network observatory for testing feed algorithms, and offline co-op web games that run with zero backend.
                </p>
                <p>
                  Outside coursework and personal builds, I take part in community and volunteer initiatives and enjoy turning rough technical concepts into working software people can open in a browser and test immediately.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800/80 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                onClick={() => setFullPathName("/projects")}
                className="cursor-pointer inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                Browse All Projects
              </Link>
              <Link
                to="/talk"
                onClick={() => setFullPathName("/talk")}
                className="cursor-pointer inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800/70 active:scale-[0.98] text-neutral-900 dark:text-neutral-100 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                Start a Conversation
              </Link>
            </div>
          </motion.div>

          {/* Right Column (5 cols): Structured Focus & Active Builds */}
          <motion.div
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#121212] border border-neutral-200 dark:border-neutral-800/90 p-7 sm:p-8 flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800/80"
          >
            {/* Core Focus List */}
            <div className="pb-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-4">
                What I Build
              </h4>
              <ul className="space-y-4">
                {FOCUS_AREAS.map((area) => (
                  <li key={area.label} className="space-y-1">
                    <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {area.label}
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {area.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live Shipped Work */}
            <div className="py-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-3">
                Recent Shipped Work
              </h4>
              <ul className="space-y-1">
                {RECENT_BUILDS.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer group flex items-center justify-between gap-3 min-h-[44px] px-3 -mx-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {item.name}
                        </div>
                        <div className="text-xs text-neutral-600 dark:text-neutral-400 truncate">
                          {item.role}
                        </div>
                      </div>
                      <TbArrowUpRight
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location & Availability */}
            <div className="pt-5 flex items-center justify-between gap-3 text-xs text-neutral-600 dark:text-neutral-400">
              <span>Based in Indonesia</span>
              <span className="font-medium text-neutral-800 dark:text-neutral-200">
                Open to internships &amp; collaborations
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
