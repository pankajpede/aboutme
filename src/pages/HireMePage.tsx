import { useState } from 'react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { RecognitionCTA } from '../components/home/RecognitionCTA';
import { ScrollToTopWidget } from '../components/ui/ScrollToTopWidget';
import resumePdf from '../assets/documents/PankajPede_UXUiDesigner_12.pdf';
import {
  FiDownload,
  FiPhone,
  FiMail,
  FiLinkedin,
  FiMessageCircle,
  FiMapPin,
  FiCopy,
  FiCheck,
} from '../components/ui/Icons';

// Custom SVG Play Icon
const IconPlay = ({ className = "w-3 h-3" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

// Custom SVG Sparkles / AI Icon
const IconSparkles = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18M3 12h18M6.5 6.5l11 11M6.5 17.5l11-11" />
  </svg>
);

export default function HireMePage() {
  // Clipboard copy state tracker
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Opportunity Type chooser for fast contact
  const [opportunityType, setOpportunityType] = useState('Full-Time Role');

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const launchFastEmail = (type = opportunityType) => {
    const subject = encodeURIComponent(`[Opportunity Inquiry] ${type} - Discussion with Pankaj Pede`);
    const body = encodeURIComponent(
      `Hi Pankaj,\n\nI reviewed your portfolio and would like to discuss an opportunity.\n\nOpportunity Type: ${type}\nTeam / Company: \n\nLet's connect for an introductory call.\n\nBest regards,\n`
    );
    window.location.href = `mailto:pede.pankaj@gmail.com?subject=${subject}&body=${body}`;
  };

  // The 6 Executive "Why Hire Me" Questions
  const whyHireMeQuestions = [
    {
      id: 'why-pankaj',
      num: '01',
      tabTitle: 'Differentiators',
      question: 'Why hire you over another Senior Product Designer?',
      answer:
        '13+ years mastering high-density enterprise architecture and generative AI workflows where most designers get overwhelmed. Unlike designers who stop at static Figma screens, I write and understand frontend code (HTML, CSS, Tailwind, React)—meaning zero handoff ambiguity, realistic design constraints, and 2x faster developer delivery.',
      highlights: [
        '13+ Years Enterprise UX Depth',
        'Direct Code Parity (React / Tailwind)',
        'Zero-Ambiguity Developer Handoff',
      ],
      videoDuration: '0:15',
      videoTopic: 'Differentiators, enterprise depth & design-to-code velocity',
      videoUrl: '', // Add local path e.g. '/videos/why-hire-me-1.mp4' or Loom/YouTube URL
    },
    {
      id: 'enterprise-ai',
      num: '02',
      tabTitle: 'Enterprise & AI',
      question: 'Can you handle high-complexity enterprise systems & AI data?',
      answer:
        'Yes. As Lead UX Designer for UnitedLayer’s hybrid cloud platform, I turned multi-tenant infrastructure, complex server telemetry, and AI copilot interactions into effortless, 40% faster user workflows. I thrive in deep-domain, high-cognitive-load products where clarity and trust are critical.',
      highlights: [
        'Multi-Tenant Cloud Infrastructure',
        'AI Copilot Interaction Patterns',
        '40% Faster Task Completion',
      ],
      videoDuration: '0:15',
      videoTopic: 'Taming cloud infrastructure, data density & AI copilot UI',
      videoUrl: '',
    },
    {
      id: 'engineering-parity',
      num: '03',
      tabTitle: 'Engineering Sync',
      question: 'How do you collaborate with engineering teams?',
      answer:
        'I speak engineers’ language. I build modular component systems in Figma with auto-layout, design tokens, and state variants that translate directly to React and Tailwind CSS. I inspect code, participate in dev syncs, and pair with frontend engineers to ensure the shipped product matches the design 1:1.',
      highlights: [
        'Tokenized Design Systems in Figma',
        'Direct Dev Sync & Pair Programming',
        '1:1 Shipped Code Fidelity',
      ],
      videoDuration: '0:15',
      videoTopic: 'Tokenized design systems & bridging the Figma-to-React gap',
      videoUrl: '',
    },
    {
      id: 'target-roles',
      num: '04',
      tabTitle: 'Target Roles',
      question: 'What roles and team environments are you targeting?',
      answer:
        'Senior UX Specialist, Lead Product Designer, Staff UX Architect, or Product Management roles. I thrive in environments that value high-craft execution, cross-functional collaboration, and strategic product ownership—whether in high-growth AI startups, venture studios, or mature enterprise SaaS.',
      highlights: [
        'Senior UX / Lead Product Designer',
        '0→1 Product Incubation to 1→N Scale',
        'High-Craft Cross-Functional Strategy',
      ],
      videoDuration: '0:15',
      videoTopic: 'Role alignment, 0→1 to 1→N scale & strategic ownership',
      videoUrl: '',
    },
    {
      id: 'notice-logistics',
      num: '05',
      tabTitle: 'Notice & Setup',
      question: 'What is your notice period and location flexibility?',
      answer:
        'I am actively interviewing with a standard 30-day notice period (flexible for high-priority strategic opportunities). Based in Pune, India (IST), I have years of experience with distributed US, UK/EU, and APAC teams. Fully equipped for 100% Remote, Hybrid, or Relocation for standout leadership roles.',
      highlights: [
        '30-Day Notice (Flexible for Standout Roles)',
        'Pune, India · 100% Remote, Hybrid, or Relocation',
        'Seamless US, UK/EU & APAC Timezone Overlap',
      ],
      videoDuration: '0:15',
      videoTopic: 'Notice period, timezone overlap & remote/relocation setup',
      videoUrl: '',
    },
    {
      id: 'toolstack-ai',
      num: '06',
      tabTitle: 'Core Toolstack',
      question: 'What is your core design and AI toolstack?',
      answer:
        'Design & Systems: Figma (Variables, Auto-layout 5.0, component tokens), Miro, Illustrator, Photoshop. Technical: HTML5, CSS4, Tailwind CSS, TypeScript, React. AI Workflows: Claude, ChatGPT, Gemini, Perplexity, and Cursor AI for accelerated prototyping and product exploration.',
      highlights: [
        'Figma Variables, Tokens & Auto-layout 5.0',
        'React, TypeScript & Tailwind CSS',
        'Cursor AI, Claude & Modern Prototyping',
      ],
      videoDuration: '0:15',
      videoTopic: 'Figma mastery, frontend toolkit & modern AI workflow stack',
      videoUrl: '',
    },
  ];

  return (
    <div className="bg-background text-ink relative min-h-screen">
      <ScrollToTopWidget />

      {/* ========================================================
          HERO SECTION: HIGH-TRUST AVAILABILITY & FAST-ACTION HUB
          ======================================================== */}
      <section className="py-14 bg-surface border-b border-border relative overflow-hidden">
        {/* Ambient Subtle Studio Glows */}
        <div className="absolute top-0 right-1/4 w-[480px] h-[480px] bg-primary/6 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 left-10 w-80 h-80 bg-primary/4 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-5 lg:px-12 xl:px-16 relative z-10">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">

            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/25 rounded-full shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <span className="text-[10.5px] font-bold tracking-widest text-emerald-800 uppercase font-mono">
                ✦ AVAILABLE FOR HIRE · FULL-TIME & LEADERSHIP ROLES
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.1] text-ink max-w-3xl">
              Hire a Senior UX &{' '}
              <span className="text-primary">Product Design Specialist.</span>
            </h1>

            {/* Concise Value Narrative */}
            <p className="text-[14px] sm:text-[15.5px] text-muted font-normal leading-relaxed max-w-2xl">
              With <strong className="font-semibold text-ink">13+ years of experience</strong> bridging UX, product strategy, and engineering architecture, I turn complex enterprise platforms, generative AI workflows, and multi-tenant systems into high-impact digital products.
            </p>

            {/* Fast Action Buttons Suite */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 w-full">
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

              {/* Fast Copy: Email */}
              <button
                type="button"
                onClick={() => handleCopy('pede.pankaj@gmail.com', 'hero-email')}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-border bg-background hover:border-primary/60 text-ink text-xs font-semibold shadow-2xs transition-all active:scale-95 cursor-pointer"
                title="Copy email to clipboard"
              >
                <FiMail className="w-3.5 h-3.5 text-primary" />
                <span>pede.pankaj@gmail.com</span>
                {copiedField === 'hero-email' ? (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                    <FiCheck className="w-3 h-3" /> Copied
                  </span>
                ) : (
                  <FiCopy className="w-3 h-3 text-muted" />
                )}
              </button>

              {/* Fast Copy: Phone */}
              <button
                type="button"
                onClick={() => handleCopy('+919561311757', 'hero-phone')}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-border bg-background hover:border-primary/60 text-ink text-xs font-semibold shadow-2xs transition-all active:scale-95 cursor-pointer"
                title="Copy phone to clipboard"
              >
                <FiPhone className="w-3.5 h-3.5 text-primary" />
                <span>+91 95613 11757</span>
                {copiedField === 'hero-phone' ? (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                    <FiCheck className="w-3 h-3" /> Copied
                  </span>
                ) : (
                  <FiCopy className="w-3 h-3 text-muted" />
                )}
              </button>
            </div>

            {/* Compact 4-Metric Proof Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full pt-6 border-t border-border/80 max-w-3xl">
              <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 text-left">
                <div className="font-display text-2xl font-extrabold text-ink">13+ Years</div>
                <div className="text-[10.5px] font-semibold text-muted uppercase tracking-wider mt-0.5">Enterprise & SaaS UX</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 text-left">
                <div className="font-display text-2xl font-extrabold text-primary">10+ Flagship</div>
                <div className="text-[10.5px] font-semibold text-muted uppercase tracking-wider mt-0.5">Platforms Shipped</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 text-left">
                <div className="font-display text-2xl font-extrabold text-ink">0→1 to Scale</div>
                <div className="text-[10.5px] font-semibold text-muted uppercase tracking-wider mt-0.5">Architecture & Systems</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 text-left">
                <div className="font-display text-2xl font-extrabold text-emerald-600">100% Parity</div>
                <div className="text-[10.5px] font-semibold text-muted uppercase tracking-wider mt-0.5">Figma to React Code</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          CORE SHOWCASE: "WHY HIRE ME" STACKED CARD DECK ON SCROLL
          (Apple Wallet / Linear style: Cards slide up and stack layer-on-layer)
          ======================================================== */}
      <section id="why-hire-me" className="py-16 lg:py-24 bg-background border-b border-border relative">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[760px] h-[340px] bg-primary/4 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-5 lg:px-12 xl:px-16 max-w-6xl relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 lg:mb-12">
            <div className="inline-flex justify-center">
              <SectionLabel number="01" title="WHY HIRE ME" />
            </div>
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.1] text-ink">
              Direct answers to what <span className="text-primary">hiring managers ask.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted font-normal max-w-2xl mx-auto">
              Scroll down to watch the cards slide up and stack layer-on-layer. Each card delivers written evaluation proofs and an interactive 15-second AI video breakdown.
            </p>
          </div>

          {/* Quick Jump Pill Navigation */}
          <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:justify-center">
            {whyHireMeQuestions.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(`deck-card-${index}`);
                  if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - (76 + index * 22);
                    window.scrollTo({ top: y, behavior: 'smooth' });
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap bg-surface hover:bg-ink hover:text-white border border-border transition-all cursor-pointer shadow-2xs hover:scale-105"
              >
                <span className="font-mono text-[10.5px] text-primary font-bold">0{index + 1}</span>
                <span>{item.tabTitle}</span>
              </button>
            ))}
          </div>

          {/* The Stacking Card Deck Container */}
          <div className="relative pt-2 pb-28">
            {whyHireMeQuestions.map((item, index) => {
              const isLast = index === whyHireMeQuestions.length - 1;
              const nextItem = !isLast ? whyHireMeQuestions[index + 1] : null;

              return (
                <div
                  key={item.id}
                  id={`deck-card-${index}`}
                  style={{
                    top: `calc(4.75rem + ${index * 22}px)`,
                    zIndex: index + 10,
                    marginBottom: isLast ? '0px' : '40vh',
                  }}
                  className="sticky rounded-3xl bg-surface border border-border/90 shadow-[0_-14px_36px_rgba(0,0,0,0.11),0_25px_50px_rgba(0,0,0,0.12)] ring-1 ring-black/5 overflow-hidden transition-all duration-300"
                >
                  {/* Top Colored Accent Edge (Peeks out when subsequent cards stack!) */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-primary via-primary/70 to-primary/20" />

                  {/* Card Header Strip */}
                  <div className="px-6 sm:px-8 py-3.5 border-b border-border/80 flex flex-wrap items-center justify-between gap-3 bg-surface/95 backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10.5px] font-bold text-primary uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                        CARD 0{index + 1} OF 06
                      </span>
                      <span className="text-xs font-bold text-ink hidden sm:inline">
                        {item.tabTitle}
                      </span>
                      <span className="text-xs font-semibold text-muted hidden md:inline">•</span>
                      <span className="text-xs font-medium text-muted hidden md:inline truncate max-w-sm">
                        {item.videoTopic}
                      </span>
                    </div>

                    {/* Clip Duration Badge */}
                    <div className="flex items-center gap-2 font-mono text-xs text-primary font-bold ml-auto sm:ml-0">
                      <IconPlay className="w-2.5 h-2.5" />
                      <span>{item.videoDuration} AI Breakdown</span>
                    </div>
                  </div>

                  {/* Card Content Grid: Left Dossier + Right Video Theater */}
                  <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative">
                    {/* Ambient Interior Glow */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

                    {/* Left Column: Written Response & Competencies (~58%) */}
                    <div className="lg:col-span-7 space-y-5 relative z-10">
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-[28px] font-bold leading-tight text-ink">
                        {item.question}
                      </h3>

                      <p className="text-sm sm:text-base lg:text-[15px] leading-relaxed text-muted font-normal">
                        {item.answer}
                      </p>

                      {/* Execution Proofs & Highlights */}
                      <div className="space-y-2 pt-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-muted font-mono">
                          EXECUTION PROOFS & COMPETENCIES:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {item.highlights.map((highlight, hIdx) => (
                            <span
                              key={hIdx}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background border border-border text-xs font-medium text-ink shadow-2xs"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: AI Video Cinema Theater (~42%) */}
                    <div className="lg:col-span-5 relative z-10">
                      <div className="rounded-2xl border border-white/10 bg-ink text-white p-4 sm:p-5 space-y-3.5 shadow-2xl relative overflow-hidden group">
                        
                        {/* Video Stage Header */}
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="font-mono text-[10px] tracking-wider uppercase text-white/80">
                              AI Video Breakdown · {item.videoDuration} Runtime
                            </span>
                          </div>
                          <span className="text-[10px] text-primary font-mono flex items-center gap-1">
                            <IconSparkles className="w-3 h-3" /> HeyGen Ready
                          </span>
                        </div>

                        {/* Video Screen / AI Preview */}
                        {item.videoUrl ? (
                          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-inner">
                            <video
                              key={item.id}
                              src={item.videoUrl}
                              controls
                              autoPlay
                              className="w-full h-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="aspect-video w-full rounded-xl border border-white/10 bg-black/40 flex flex-col items-center justify-center text-center p-6 space-y-2 relative">
                            <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 text-primary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform cursor-pointer">
                              <IconPlay className="w-5 h-5 ml-0.5" />
                            </div>
                            <div className="font-display text-sm font-bold text-white">
                              {item.videoTopic}
                            </div>
                            <p className="text-[11px] text-white/60 max-w-xs leading-normal">
                              210-character script ready. Drop video in <code className="text-primary bg-white/10 px-1 py-0.5 rounded">src/assets/videos/</code> or link a URL.
                            </p>
                          </div>
                        )}

                        {/* Video Stage Footer */}
                        <div className="flex items-center justify-between text-[11px] text-white/50 pt-1 border-t border-white/10">
                          <span>Pankaj Pede · Video Response</span>
                          <span className="font-mono text-primary font-bold">{item.videoDuration}</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Card Bottom Bar & Next Card Peeking Hint */}
                  <div className="px-6 sm:px-8 py-3 bg-background/50 border-t border-border/70 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
                    <div className="flex items-center gap-2">
                      {!isLast && nextItem ? (
                        <button
                          type="button"
                          onClick={() => {
                            const el = document.getElementById(`deck-card-${index + 1}`);
                            if (el) {
                              const y = el.getBoundingClientRect().top + window.scrollY - 100;
                              window.scrollTo({ top: y, behavior: 'smooth' });
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border text-primary font-semibold hover:border-primary/50 cursor-pointer shadow-2xs"
                        >
                          <span>Next Card Peeking: 0{index + 2} · {nextItem.tabTitle}</span>
                          <span className="text-primary font-mono">↓</span>
                        </button>
                      ) : (
                        <span className="text-emerald-600 font-semibold flex items-center gap-1">
                          <span>✦</span>
                          <span>Complete Deck Reviewed (06/06)</span>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => launchFastEmail(item.tabTitle)}
                      className="font-medium text-primary hover:underline cursor-pointer ml-auto"
                    >
                      Ask follow-up on {item.tabTitle} →
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================
          FAST-TRACK RECRUITER CONNECT & DIRECT COORDINATES
          ======================================================== */}
      <section className="py-16 lg:py-20 bg-surface border-b border-border">
        <div className="container mx-auto px-5 lg:px-12 xl:px-16 space-y-8 max-w-4xl">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <SectionLabel number="02" title="GET IN TOUCH" />
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.1] text-ink">
              Ready to start a <span className="text-primary">conversation?</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted font-medium">
              Choose your preferred channel for an immediate response:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Card 1: 1-Click Direct Triggers */}
            <div className="p-7 rounded-3xl bg-background border border-border flex flex-col justify-between space-y-5 shadow-xs">
              <div className="space-y-2">
                <span className="text-[10px] font-bold tracking-widest text-primary uppercase font-mono">
                  FAST-TRACK OUTREACH
                </span>
                <h3 className="font-display text-xl font-bold text-ink">
                  1-Click Direct Contact
                </h3>
                <p className="text-xs text-muted">
                  Pre-fills your mail client or opens WhatsApp directly with one tap.
                </p>
              </div>

              {/* Opportunity Type Pill Chooser */}
              <div className="space-y-1.5">
                <label className="text-[10.5px] font-bold uppercase tracking-wider text-muted">
                  I am hiring for:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['Full-Time Role', '0→1 Product Sprint', 'Design System / Audit'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOpportunityType(type)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        opportunityType === type
                          ? 'bg-ink text-white'
                          : 'bg-surface border border-border text-muted hover:text-ink'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Big Fast Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => launchFastEmail(opportunityType)}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <FiMail className="w-4 h-4" />
                  <span>Send Email for {opportunityType}</span>
                </button>

                <a
                  href="https://wa.me/919561311757"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95"
                >
                  <FiMessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            </div>

            {/* Card 2: Direct Coordinates & Coordinates Copy Suite */}
            <div className="p-7 rounded-3xl bg-background border border-border flex flex-col justify-between space-y-5 shadow-xs">
              <div className="space-y-2">
                <span className="text-[10px] font-bold tracking-widest text-muted uppercase font-mono">
                  DIRECT COORDINATES
                </span>
                <h3 className="font-display text-xl font-bold text-ink">
                  Direct Contact & Profiles
                </h3>
                <p className="text-xs text-muted">
                  Based in Pune, India (IST) · High overlap with US, UK/Europe, and APAC teams.
                </p>
              </div>

              <div className="space-y-2.5">
                {/* Email Row */}
                <div className="p-3.5 rounded-2xl bg-surface border border-border flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FiMail className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-[10px] text-muted uppercase font-bold">Email Address</div>
                      <a href="mailto:pede.pankaj@gmail.com" className="text-xs sm:text-sm font-bold text-ink hover:text-primary">
                        pede.pankaj@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('pede.pankaj@gmail.com', 'box-email')}
                    className="p-2 rounded-lg text-muted hover:text-ink hover:bg-background cursor-pointer"
                    title="Copy email"
                  >
                    {copiedField === 'box-email' ? <FiCheck className="w-4 h-4 text-emerald-600" /> : <FiCopy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="p-3.5 rounded-2xl bg-surface border border-border flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FiPhone className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-[10px] text-muted uppercase font-bold">Direct Phone</div>
                      <a href="tel:+919561311757" className="text-xs sm:text-sm font-bold text-ink hover:text-primary">
                        +91 95613 11757
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('+919561311757', 'box-phone')}
                    className="p-2 rounded-lg text-muted hover:text-ink hover:bg-background cursor-pointer"
                    title="Copy phone"
                  >
                    {copiedField === 'box-phone' ? <FiCheck className="w-4 h-4 text-emerald-600" /> : <FiCopy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Row */}
                <div className="p-3.5 rounded-2xl bg-surface border border-border flex items-center gap-2.5">
                  <FiMapPin className="w-4 h-4 text-primary" />
                  <div>
                    <div className="text-[10px] text-muted uppercase font-bold">Base Location</div>
                    <div className="text-xs font-semibold text-ink">Pune, India · Remote & Hybrid open</div>
                  </div>
                </div>
              </div>

              {/* LinkedIn & Resume */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://www.linkedin.com/in/pankaj-pede/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-border bg-surface hover:bg-ink hover:text-white transition-all text-xs font-semibold shadow-2xs"
                >
                  <FiLinkedin className="w-3.5 h-3.5 text-primary" />
                  <span>LinkedIn Profile</span>
                </a>
                <a
                  href={resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="PankajPede_Resume.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-border bg-surface hover:bg-ink hover:text-white transition-all text-xs font-semibold shadow-2xs"
                >
                  <FiDownload className="w-3.5 h-3.5 text-primary" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          GLOBAL RECOGNITION CTA (EXACT SHARED BOTTOM BANNER)
          ======================================================== */}
      <RecognitionCTA />
    </div>
  );
}
