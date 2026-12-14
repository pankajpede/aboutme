import { useState, useEffect, useRef } from 'react';
import resumePdf from '../../assets/documents/PankajPede_UXUiDesigner_12.pdf';
import { HeroIdBadge } from './HeroIdBadge';
import {
  FiDownload,
  FiMail,
  FiPhone,
  FiCopy,
  FiCheck,
} from '../ui/Icons';

// Import technology SVG icons
import iconFigma from '../../assets/images/skills/figma.svg';
import iconIllustrator from '../../assets/images/skills/adobe-illustrator-cs6.svg';
import iconPhotoshop from '../../assets/images/skills/adobe-photoshop.svg';
import iconMiro from '../../assets/images/skills/miro.svg';
import iconReact from '../../assets/images/skills/react-native.svg';
import iconAngular from '../../assets/images/skills/angular.svg';
import iconTypescript from '../../assets/images/skills/typescript.svg';
import iconTailwind from '../../assets/images/skills/tailwind-css.svg';
import iconBootstrap from '../../assets/images/skills/bootstrap-5.svg';
import iconGithub from '../../assets/images/skills/github.svg';

// Custom inline SVG icons for web, languages and AI tools
const IconHtml5 = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
    <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.236-2.657-12.984.002.701 8.028h8.802l-.337 3.524-2.73.743-2.738-.743-.175-1.956H6.386l.342 4.093 5.243 1.45 5.234-1.45.696-7.318H8.531z" fill="#E34F26" />
  </svg>
);

const IconHtml = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#E44D26" fillOpacity="0.12" stroke="#E44D26" strokeWidth="1.4" />
    <path d="M7 8l-3 4 3 4M17 8l3 4-3 4M13.5 7l-3 10" stroke="#E44D26" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconCss3 = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
    <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm14.156 12.094l.236-2.657H6.551l.232 2.657h8.873zm.472-5.375l.236-2.657H5.612l.232 2.657h10.871zm-9.578 7.331l.175 1.956 2.738.743 2.73-.743.337-3.524H6.216l-.342 4.093 5.243 1.45 5.234-1.45.696-7.318h-8.802" fill="#1572B6" />
  </svg>
);

const IconCss = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="4" fill="#264DE4" fillOpacity="0.12" stroke="#264DE4" strokeWidth="1.4" />
    <path d="M6 8h12M6 12h8M6 16h10" stroke="#264DE4" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconScss = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.842 16.593c-2.43 1.258-5.385.733-6.953-.615-1.226-1.055-1.396-2.73-.398-3.924 1.156-1.385 3.23-1.61 4.79-.81 1.255.644 1.933 1.83 1.54 3.013-.263.79-.98 1.34-1.848 1.465a3.86 3.86 0 0 1-1.36-.04.428.428 0 0 0-.484.341c-.05.244.1.48.347.535a4.78 4.78 0 0 0 2.45-.162c1.378-.396 2.37-1.493 2.583-2.906.276-1.836-.723-3.66-2.464-4.557-2.316-1.194-5.267-.84-7.008 1.246-1.503 1.797-1.244 4.324.6 5.91 2.35 2.023 6.307 2.228 9.294.693.305-.157.426-.532.27-.837a.618.618 0 0 0-.402-.288z" fill="#CC6699" />
  </svg>
);

const IconJs = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
    <rect width="24" height="24" rx="3.5" fill="#F7DF1E" />
    <path d="M7 16.5c.5.8 1.3 1.2 2.3 1.2 1.3 0 2.1-.6 2.1-1.9V9.5h-1.8v6.3c0 .5-.3.8-.7.8-.4 0-.6-.2-.8-.5l-1.1 1.4zm7.5-4.2c.7-.4 1.5-.7 2.3-.7 1.3 0 2 .6 2 1.6 0 1.1-.7 1.6-2 2-1.5.5-2.3 1.1-2.3 2.3 0 1.5 1.2 2.4 2.8 2.4 1.1 0 2-.4 2.7-1.1l-.9-1.3c-.5.5-1.2.8-1.8.8-.9 0-1.4-.4-1.4-1 0-.8.6-1.1 1.9-1.6 1.6-.6 2.4-1.2 2.4-2.5 0-1.4-1.1-2.3-2.7-2.3-1 0-1.9.3-2.6.9l.6 1.5z" fill="#000000" />
  </svg>
);

const IconStorybook = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="3.5" fill="#FF4785" />
    <path d="M7 6.5h8.5c.8 0 1.5.7 1.5 1.5v9c0 .8-.7 1.5-1.5 1.5H7a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z" fill="#ffffff" />
    <path d="M11 6.5v4l2-1.2 2 1.2v-4h-4z" fill="#FF4785" />
  </svg>
);

const IconOpenAI = () => (
  <svg className="w-4 h-4 shrink-0 text-ink" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9 6.07 6.07 0 0 0-10.27 2.17 5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 5.98 5.98 0 0 0 4.51 2.01 6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.6a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .4-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.59a4.5 4.5 0 0 1-4.5 4.49zM3.6 18.3a4.47 4.47 0 0 1-.54-3.02l.14.09 4.79 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 8.5a4.49 4.49 0 0 1 2.37-1.98v5.69a.77.77 0 0 0 .38.68l5.82 3.36-2.02 1.17a.08.08 0 0 1-.07 0L4 14.63A4.49 4.49 0 0 1 2.34 8.5zm16.1 3.85l-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.77.77 0 0 0-.4-.68zm2.01-3.02l-.14-.09-4.78-2.76a.77.77 0 0 0-.78 0l-5.84 3.37V7.52a.08.08 0 0 1 .03-.06l4.98-2.88a4.5 4.5 0 0 1 6.53 4.74zM9.01 14.16l-2.02-1.17a.07.07 0 0 1-.04-.05V7.36a4.5 4.5 0 0 1 7.37-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68v6.73zm1.32-2.91l2.36-1.37 2.37 1.37v2.74l-2.37 1.37-2.36-1.37V11.25z" />
  </svg>
);

const IconClaude = () => (
  <svg className="w-4 h-4 shrink-0 text-[#D97757]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2z" />
  </svg>
);

const IconCursor = () => (
  <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11" fill="currentColor" fillOpacity="0.15" />
  </svg>
);

export function Hero({ splashFinished }: { splashFinished?: boolean }) {
  const [mounted, setMounted] = useState<boolean>(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 35 });
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (splashFinished === false) {
      setMounted(false);
      return;
    }

    const timer = setTimeout(() => {
      setMounted(true);
    }, 50);
    return () => clearTimeout(timer);
  }, [splashFinished]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = (e.clientX - centerX) / (rect.width / 2);
    const offsetY = (e.clientY - centerY) / (rect.height / 2);
    setMousePos({ x: offsetX, y: offsetY });

    // Track percentage for Raycast-style interactive spotlight
    const pctX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const pctY = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setCursorPos({ x: pctX, y: pctY });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    setCursorPos({ x: 50, y: 35 });
  };

  const handleCopy = (text: string, field: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  // Curated skills grouped by category
  const skillCategories = [
    {
      category: 'Design & Craft',
      skills: [
        { name: 'Figma', iconSrc: iconFigma },
        { name: 'Miro', iconSrc: iconMiro },
        { name: 'Illustrator', iconSrc: iconIllustrator },
        { name: 'Photoshop', iconSrc: iconPhotoshop },
      ],
    },
    {
      category: 'Web & Styling',
      skills: [
        { name: 'HTML5', CustomIcon: IconHtml5 },
        { name: 'HTML', CustomIcon: IconHtml },
        { name: 'CSS3', CustomIcon: IconCss3 },
        { name: 'CSS', CustomIcon: IconCss },
        { name: 'SCSS', CustomIcon: IconScss },
        { name: 'Tailwind CSS', iconSrc: iconTailwind },
        { name: 'Bootstrap 5', iconSrc: iconBootstrap },
      ],
    },
    {
      category: 'Frontend & Systems',
      skills: [
        { name: 'JavaScript', CustomIcon: IconJs },
        { name: 'TypeScript', iconSrc: iconTypescript },
        { name: 'React', iconSrc: iconReact },
        { name: 'Angular', iconSrc: iconAngular },
        { name: 'Storybook', CustomIcon: IconStorybook },
        { name: 'GitHub', iconSrc: iconGithub },
      ],
    },
    {
      category: 'AI & Workflows',
      skills: [
        { name: 'ChatGPT', CustomIcon: IconOpenAI },
        { name: 'Claude', CustomIcon: IconClaude },
        { name: 'Cursor AI', CustomIcon: IconCursor },
      ],
    },
  ];

  return (
    <section
      id="hero-overview"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col justify-center pb-4 relative overflow-x-clip bg-background"
    >
      {/* Background Atmosphere: Rich Sky Gradient + Giant Watermark + Studio Backlight + Raycast Spotlight */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        {/* 1. Base Gradient with Visible Morning Sky Blue & Counter-Parallax Tilt */}
        <div
          className="absolute -inset-x-12 -inset-y-10 transition-transform duration-700 ease-out will-change-transform"
          style={{
            transform: `translate3d(${-mousePos.x * 22}px, ${-mousePos.y * 16}px, 0)`,
            background: `linear-gradient(${135 + mousePos.x * 8}deg, #B8DBFA 0%, #CEE6FC 22%, #E4F1FD 48%, #F2F8FE 75%, #CCE4FB 100%)`,
          }}
        />

        {/* 2. Ambient Studio Backlight directly behind the 3D ID Badge */}
        <div
          className="absolute right-[2%] lg:right-[8%] top-[10%] w-[500px] h-[540px] rounded-full blur-3xl pointer-events-none transition-transform duration-700 ease-out will-change-transform"
          style={{
            transform: `translate3d(${-mousePos.x * 12}px, ${-mousePos.y * 10}px, 0)`,
            background: 'radial-gradient(circle, rgba(10, 102, 194, 0.18) 0%, rgba(184, 219, 250, 0.10) 45%, transparent 70%)',
          }}
        />

        {/* 3. Giant Architectural Editorial Watermark: "PANKAJ PEDE" across the upper background */}
        {/* <div
          className="absolute inset-x-0 top-[12%] sm:top-[15%] lg:top-[18%] flex items-center justify-center pointer-events-none select-none transition-transform duration-700 ease-out will-change-transform"
          style={{
            transform: `translate3d(${-mousePos.x * 14}px, ${-mousePos.y * 10}px, 0)`,
          }}
        >
          <span
            className="font-display font-extrabold uppercase tracking-[-0.03em] whitespace-nowrap leading-none select-none text-center"
            style={{
              fontSize: 'clamp(64px, 13vw, 195px)',
              color: 'rgba(10, 102, 194, 0.085)',
              textShadow: '0 2px 8px rgba(10, 102, 194, 0.04)',
            }}
          >
            PANKAJ PEDE
          </span>
        </div> */}

        {/* 4. Raycast Dynamic Interactive Spotlight (Soft Aura tracking cursor smoothly) */}
        <div
          className="absolute inset-0 transition-opacity duration-500 ease-out"
          style={{
            background: `radial-gradient(650px circle at ${cursorPos.x}% ${cursorPos.y}%, rgba(10, 102, 194, 0.14) 0%, rgba(184, 219, 250, 0.06) 45%, transparent 75%)`,
          }}
        />

        {/* 5. Background Micro-Grid with Mid-Plane Counter-Parallax */}
        <div
          className="absolute inset-0 bg-hero-grid opacity-[0.28] transition-transform duration-500 ease-out will-change-transform"
          style={{
            transform: `translate3d(${-mousePos.x * 8}px, ${-mousePos.y * 8}px, 0)`,
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 75%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 75%, transparent 100%)',
          }}
        />
      </div>

      <div className="container mx-auto px-5 lg:px-10 xl:px-14 relative z-10">

        {/* 2-COLUMN BALANCED EDITORIAL HERO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">

          {/* ========================================================
              LEFT COLUMN: STORY, VALUE HOOK, SPECS & DIRECT ACTIONS
              Smooth Slide from Left on Desktop, Clean Open on Mobile
              ======================================================== */}
          <div
            className={`lg:col-span-8 xl:col-span-8 py-5 flex flex-col justify-center text-left items-center lg:items-start order-2 lg:order-1 relative transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${mounted
              ? 'opacity-100 translate-y-0 lg:translate-x-0'
              : 'opacity-0 translate-y-3 lg:translate-y-0 lg:-translate-x-8'
              }`}
          >

            {/* Status Eyebrow: Live Availability & Location */}
            {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/75 border border-border/80 shadow-2xs backdrop-blur-xs mb-3 sm:mb-4 self-center lg:self-start">
              <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-emerald-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Open for opportunities
              </span>
              <span className="text-muted/50 text-xs">•</span>
              <span className="flex items-center gap-1 text-[11px] sm:text-xs font-medium text-muted">
                <FiMapPin className="w-3 h-3 text-primary" />
                Pune, India
              </span>
            </div> */}

            {/* Accessible Semantic Heading for SEO & Screen Readers */}
            <h1 className="sr-only">Pankaj Pede — Senior UX Specialist & Product Strategist</h1>

            {/* Primary Role & Specialization Headline */}
            <h2 className="text-[24px] sm:text-[30px] xl:text-[36px] font-bold text-ink mb-3 sm:mb-4 text-center lg:text-left">
              Product Design Specialist
            </h2>

            {/* Narrative Summary with Bold Integrated Specs (Monochrome Black Highlights) */}
            <p className="text-[13.5px] sm:text-[14.5px] text-muted font-normal leading-relaxed mb-5 max-w-xl text-center lg:text-left">
              With <strong className="font-semibold text-ink">13+ years of experience</strong> as a{' '}
              <strong className="font-semibold text-ink">Senior UX Specialist</strong> based in{' '}
              <strong className="font-semibold text-ink">Pune, India</strong>, currently{' '}
              <strong className="font-semibold text-ink">open for opportunities</strong> across{' '}
              <strong className="font-semibold text-ink">Senior UX and Product Management roles</strong>. I specialize in bridging user experience, business strategy, and technical architecture to turn complex enterprise systems into high-impact digital products.
            </p>

            {/* Unified Action Suite: Download Resume + Phone + Email */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 mb-5 w-full">
              {/* Primary: Download Resume */}
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                download="PankajPede_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ink text-white hover:bg-primary font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 group"
                aria-label="Download Résumé"
              >
                <span>Download Resume</span>
                <FiDownload className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* Phone Action with 1-click copy */}
              <div className="inline-flex items-center rounded-full border border-border bg-surface hover:border-primary/60 text-ink text-xs font-semibold shadow-2xs transition-all">
                <a
                  href="tel:+919561311757"
                  className="inline-flex items-center gap-1.5 pl-3.5 pr-2 py-2 hover:text-primary transition-colors"
                  title="Call directly"
                >
                  <FiPhone className="w-3.5 h-3.5 text-primary" />
                  <span>+91 95613 11757</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('+919561311757', 'phone')}
                  className="pr-3 pl-1 py-2 text-muted hover:text-ink transition-colors cursor-pointer"
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <FiCheck className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <FiCopy className="w-3 h-3" />
                  )}
                </button>
              </div>

              {/* Email Action with 1-click copy */}
              <div className="inline-flex items-center rounded-full border border-border bg-surface hover:border-primary/60 text-ink text-xs font-semibold shadow-2xs transition-all">
                <a
                  href="mailto:pede.pankaj@gmail.com"
                  className="inline-flex items-center gap-1.5 pl-3.5 pr-2 py-2 hover:text-primary transition-colors truncate max-w-[160px] sm:max-w-none"
                  title="Send email"
                >
                  <FiMail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">pede.pankaj@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('pede.pankaj@gmail.com', 'email')}
                  className="pr-3 pl-1 py-2 text-muted hover:text-ink transition-colors cursor-pointer"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <FiCheck className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <FiCopy className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>

            {/* Streamlined Core Toolkit & Skills */}
            <div className="w-full pt-3.5 border-t border-dashed border-border/60">
              {/* <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold tracking-wider uppercase text-ink">
                  CORE TOOLKIT & SKILLS
                </span>
              </div> */}

              <div className="space-y-1.5 w-full">
                {skillCategories.map((group) => (
                  <div
                    key={group.category}
                    className="flex items-center gap-2 sm:gap-3 py-1"
                  >
                    {/* Category Label */}
                    <span className="sm:text-[12px] font-semibold">
                      {group.category}
                    </span>

                    {/* Category Icons Row */}
                    <div className="flex flex-wrap items-center gap-1.5 flex-1">
                      {group.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="relative flex items-center justify-center group/skill"
                        >
                          {/* Tooltip */}
                          <div className="opacity-0 group-hover/skill:opacity-100 group-hover/skill:-translate-y-1 transition-all duration-150 pointer-events-none absolute -top-8 bg-ink text-white text-[9.5px] font-semibold tracking-wide px-2 py-0.5 rounded shadow-md whitespace-nowrap z-50">
                            {skill.name}
                            <div className="w-1.5 h-1.5 bg-ink rotate-45 absolute -bottom-0.5 left-1/2 -translate-x-1/2"></div>
                          </div>

                          {/* Icon Tile */}
                          <div className="w-7 h-7 sm:w-[28px] sm:h-[28px] rounded-lg border border-border bg-surface-soft hover:bg-surface hover:border-primary/60 hover:scale-110 hover:shadow-xs transition-all duration-200 flex items-center justify-center p-1.5 shadow-2xs cursor-pointer">
                            {skill.iconSrc ? (
                              <img
                                src={skill.iconSrc}
                                alt={skill.name}
                                className="w-full h-full object-contain"
                              />
                            ) : skill.CustomIcon ? (
                              <div className="w-full h-full flex items-center justify-center">
                                <skill.CustomIcon />
                              </div>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>


          {/* ========================================================
              RIGHT COLUMN: 3D LANYARD ID CARD BADGE
              Smooth Drop from Above, Dedicated Stage with Free Motion
              ======================================================== */}
          <div
            className={`lg:col-span-4 xl:col-span-4 flex justify-center items-center order-1 lg:order-2 pt-0 pb-6 lg:py-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${mounted
              ? 'opacity-100 translate-y-0 lg:translate-x-0'
              : 'opacity-0 translate-y-3 lg:translate-y-0 lg:translate-x-8'
              }`}
          >
            <HeroIdBadge mousePos={mousePos} />
          </div>

        </div>

        {/* 04. Minimal Scroll Indicator */}
        <div className="flex justify-center mt-5">
          <button
            onClick={() => {
              const target = document.getElementById('learning-sharing') || document.querySelector('section:nth-of-type(2)');
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 cursor-pointer group text-muted hover:text-primary transition-colors"
            aria-label="Scroll down to explore"
          >
            <div className="w-4 h-6 rounded-full border border-border flex items-start justify-center p-0.5 group-hover:border-primary transition-colors">
              <div className="w-1 h-1 rounded-full bg-primary animate-scroll-dot"></div>
            </div>
            <span className="text-[9px]  tracking-[0.2em] uppercase font-bold">
              SCROLL
            </span>
          </button>
        </div>

      </div>
    </section>
  );
}
