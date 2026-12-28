"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import type { SectionView } from "./Navigation";

interface HeroProps {
  onSelectSection: (section: SectionView) => void;
}

const ORBIT_SERVICES = [
  { src: "/webdev.png", alt: "Web Development" },
  { src: "/graphic-design.png", alt: "Graphic Designing" },
  { src: "/marketing.png", alt: "Digital Marketing" },
  { src: "/social-media.png", alt: "Social Media" },
  { src: "/influencer.png", alt: "Influencer Marketing" },
  { src: "/branding.png", alt: "Branding" },
];

const HERO_REVIEWS = [
  {
    initials: "AS",
    name: "Aarav S.",
    quote: "Blazing-fast web platform with a sleek modern look.",
  },
  {
    initials: "ZK",
    name: "Zara K.",
    quote: "Clean design, clear communication, delivered ahead of schedule.",
  },
  {
    initials: "RM",
    name: "Rohan M.",
    quote: "Our reach and conversions doubled within 60 days.",
  },
];

const MENU_TILES: {
  id: Exclude<SectionView, "home">;
  label: string;
  cardStyle: string;
  iconBg: string;
  icon: React.ReactNode;
}[] = [
    {
      id: "services",
      label: "Services",
      cardStyle:
        "from-cyan-400/20 via-[#0a1433]/55 to-blue-600/25 border-cyan-400/45 hover:border-cyan-300 hover:shadow-[0_0_32px_rgba(0,240,255,0.35)]",
      iconBg: "bg-cyan-400/15 border-cyan-300/40",
      icon: (
        <svg className="w-7 h-7 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      id: "about",
      label: "About",
      cardStyle:
        "from-sky-400/20 via-[#0a1433]/55 to-indigo-600/25 border-sky-400/45 hover:border-sky-300 hover:shadow-[0_0_32px_rgba(56,189,248,0.35)]",
      iconBg: "bg-sky-400/15 border-sky-300/40",
      icon: (
        <svg className="w-7 h-7 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: "testimonials",
      label: "What People Say",
      cardStyle:
        "from-blue-500/20 via-[#0a1433]/55 to-cyan-500/25 border-blue-400/45 hover:border-cyan-300 hover:shadow-[0_0_32px_rgba(59,130,246,0.35)]",
      iconBg: "bg-blue-400/15 border-blue-300/40",
      icon: (
        <svg className="w-7 h-7 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
    },
    {
      id: "contact",
      label: "Contact",
      cardStyle:
        "from-cyan-300/20 via-[#0a1433]/55 to-sky-600/25 border-cyan-300/45 hover:border-sky-300 hover:shadow-[0_0_32px_rgba(0,240,255,0.35)]",
      iconBg: "bg-sky-400/15 border-cyan-300/40",
      icon: (
        <svg className="w-7 h-7 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

export default function Hero({ onSelectSection }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const revolvingLightRef = useRef<HTMLDivElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const fullTitle = "Al Qaim Developers";
  const [typedTitle, setTypedTitle] = useState("");
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewVisible, setReviewVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setReviewVisible(false);
      setTimeout(() => {
        setReviewIndex((prev) => (prev + 1) % HERO_REVIEWS.length);
        setReviewVisible(true);
      }, 280);
    }, 3800);
    return () => clearInterval(cycle);
  }, []);

  useEffect(() => {
    if (!isMenuOpen || !menuOverlayRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        menuOverlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: "power2.out" }
      );
      gsap.fromTo(
        ".menu-tile",
        { opacity: 0, scale: 0.92, y: 12 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.04,
          ease: "power2.out",
          force3D: true,
        }
      );
    }, menuOverlayRef);

    return () => ctx.revert();
  }, [isMenuOpen]);

  const handleCloseMenu = (afterClose?: () => void) => {
    if (!menuOverlayRef.current) {
      setIsMenuOpen(false);
      afterClose?.();
      return;
    }

    gsap.to(menuOverlayRef.current, {
      opacity: 0,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        setIsMenuOpen(false);
        afterClose?.();
      },
    });
  };

  useEffect(() => {
    let index = 0;
    const startDelay = setTimeout(() => {
      const interval = setInterval(() => {
        index += 1;
        setTypedTitle(fullTitle.slice(0, index));
        if (index >= fullTitle.length) {
          clearInterval(interval);
        }
      }, 75);
      return () => clearInterval(interval);
    }, 500);

    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.3, rotate: -180 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1.5,
          ease: "back.out(1.7)",
          delay: 0.3,
        }
      );

      gsap.to(revolvingLightRef.current, {
        rotation: 360,
        duration: 32,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".orbit-service-icon", {
        rotation: -360,
        duration: 32,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".floating", {
        y: -20,
        duration: 2,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden bg-linear-to-b from-[#060918] via-[#0a1433] to-[#0d1b45] px-4"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating absolute top-20 left-4 sm:left-10 w-44 h-44 sm:w-72 sm:h-72 bg-cyan-400 rounded-full mix-blend-screen filter blur-xl opacity-15 animate-blob"></div>
        <div className="floating absolute top-40 right-4 sm:right-10 w-44 h-44 sm:w-72 sm:h-72 bg-sky-500 rounded-full mix-blend-screen filter blur-xl opacity-15 animate-blob animation-delay-2000"></div>
        <div className="floating absolute -bottom-8 left-16 sm:left-40 w-44 h-44 sm:w-72 sm:h-72 bg-blue-500 rounded-full mix-blend-screen filter blur-xl opacity-15 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#060918]/40 to-[#060918]"></div>
      </div>

      {/* Floating Auto-Rotating Review Bar Above Centered Logo */}
      <div className="absolute top-4 sm:top-7 inset-x-0 z-10 flex justify-center px-4">
        <button
          type="button"
          onClick={() => onSelectSection("testimonials")}
          aria-label="View client reviews"
          className="w-full max-w-lg sm:max-w-xl rounded-2xl bg-linear-to-r from-cyan-400/12 via-[#0a1433]/70 to-blue-500/15 backdrop-blur-md border border-cyan-400/30 hover:border-cyan-300/60 px-3 py-2 sm:px-4 sm:py-2.5 flex items-center gap-3 text-left shadow-[0_8px_28px_rgba(0,240,255,0.12)] transition-colors duration-200 cursor-pointer"
        >
          {/* Rounded-Square Avatar Badge */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-linear-to-br from-cyan-400/25 to-blue-500/25 border border-cyan-300/40 flex items-center justify-center font-display text-[11px] font-bold text-cyan-200 shrink-0">
            {HERO_REVIEWS[reviewIndex].initials}
          </div>

          {/* Rotating Review Line */}
          <div
            className={`min-w-0 flex-1 transition-all duration-300 ${reviewVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-1"
              }`}
          >
            <p className="text-[11px] sm:text-xs text-white leading-snug">
              &ldquo;{HERO_REVIEWS[reviewIndex].quote}&rdquo;
            </p>
            <div className="flex items-center justify-between gap-2 mt-0.5">
              <span className="font-mono text-[10px] text-cyan-300">
                {HERO_REVIEWS[reviewIndex].name}
              </span>
              <span className="text-[10px] text-cyan-300 tracking-tighter">
                ★★★★★
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Centered Clickable Logo + Revolving Ring */}
      <div className="relative z-10 flex items-center justify-center">
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open navigation menu"
          className="group relative cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-105"
        >
          <div ref={logoRef} className="relative">
            <Image
              src="/logo.svg"
              alt="AlQaim Developers Logo"
              width={384}
              height={384}
              className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain drop-shadow-2xl relative z-10"
            />

            {/* Revolving Light Effect */}
            <div
              ref={revolvingLightRef}
              className="absolute inset-0 pointer-events-none"
              style={{ transform: "scale(1.38)" }}
            >
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="50"
                  fill="none"
                  stroke="url(#gradient-ring)"
                  strokeWidth="0.5"
                  opacity="0.7"
                />
                <defs>
                  <linearGradient
                    id="gradient-ring"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.95" />
                    <stop offset="25%" stopColor="#ffffff" stopOpacity="0.7" />
                    <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.95" />
                    <stop offset="75%" stopColor="#38bdf8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
              </svg>

              {ORBIT_SERVICES.map((item, idx) => {
                const angleRad = ((idx * 360) / ORBIT_SERVICES.length - 90) * (Math.PI / 180);
                const leftPct = 50 + 50 * Math.cos(angleRad);
                const topPct = 50 + 50 * Math.sin(angleRad);
                return (
                  <div
                    key={item.alt}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className="orbit-service-icon absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-[#0a1433]/95 border border-cyan-400/50 shadow-[0_0_16px_rgba(0,240,255,0.35)] flex items-center justify-center overflow-hidden p-1.5"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={40}
                      height={40}
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>
                );
              })}
            </div>

            <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-3xl"></div>
            <div className="absolute inset-0 rounded-full bg-blue-500/15 blur-2xl"></div>
          </div>
        </button>
      </div>

      {/* Typewriter Brand Title (Positioned at bottom so logo stays dead-center) */}
      <div className="absolute bottom-6 sm:bottom-10 inset-x-0 z-10 px-4 text-center pointer-events-none select-none">
        <h1 className="font-display text-xl sm:text-3xl md:text-4xl font-extrabold tracking-wide cyan-gradient min-h-[2.25rem] flex items-center justify-center">
          <span>{typedTitle}</span>
          <span className="inline-block w-0.5 h-5 sm:h-8 bg-cyan-400 ml-1.5 animate-pulse" />
        </h1>
        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-slate-400 mt-1">
          Tap logo to explore
        </p>
      </div>

      {/* Centered 4-Corner Glassy Tiles (No Outer Panel) */}
      {isMenuOpen && (
        <div
          ref={menuOverlayRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060918]/75"
          onClick={() => handleCloseMenu()}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl p-4 sm:p-8"
          >
            {/* 4 Corner Rounded-Square Glassy Tiles */}
            <div className="grid grid-cols-2 justify-items-stretch gap-x-8 gap-y-8 sm:gap-x-40 sm:gap-y-14">
              {MENU_TILES.map((tile, idx) => (
                <div
                  key={tile.id}
                  className={`flex ${idx % 2 === 0 ? "justify-start" : "justify-end"
                    }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleCloseMenu(() => onSelectSection(tile.id))
                    }
                    className={`menu-tile will-change-transform w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-linear-to-br ${tile.cardStyle} backdrop-blur-md border shadow-[0_10px_28px_rgba(0,240,255,0.12),inset_0_1px_0_rgba(255,255,255,0.2)] flex flex-col items-center justify-center gap-2.5 p-3 text-center hover:scale-105 cursor-pointer`}
                  >
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center ${tile.iconBg}`}
                    >
                      {tile.icon}
                    </div>
                    <span className="font-display text-xs sm:text-sm font-bold text-white leading-tight">
                      {tile.label}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
