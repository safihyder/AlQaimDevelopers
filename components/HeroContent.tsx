"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroContent() {
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.5,
        }
      );

      gsap.to(contentRef.current, {
        y: -50,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.fromTo(
        statsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 1,
          ease: "power2.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="hero-content"
      ref={sectionRef}
      className="py-12 sm:py-16 lg:py-20 bg-linear-to-b from-[#060918] via-[#0a1433] to-[#0d1b45]"
    >
      <div
        ref={contentRef}
        className="relative text-center px-4"
        style={{ opacity: 0 }}
      >
        <h1
          ref={titleRef}
          className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight mb-4 cyan-gradient pb-2 max-w-3xl mx-auto leading-tight"
        >
          Transform Your Digital Presence
        </h1>
        <p
          ref={subtitleRef}
          className="text-sm sm:text-base md:text-lg text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed"
        >
          Custom web apps, bold design, and growth marketing built to scale your
          brand.
        </p>
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto bg-linear-to-r from-cyan-400 via-sky-400 to-blue-500 text-slate-950 px-7 py-3 rounded-full text-sm sm:text-base font-bold hover:shadow-[0_0_30px_rgba(0,240,255,0.45)] transform hover:scale-105 transition-all duration-300 text-center"
          >
            Start Your Project
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto border-2 border-cyan-400/50 text-cyan-300 px-7 py-3 rounded-full text-sm sm:text-base font-bold hover:bg-cyan-400/10 hover:border-cyan-400 transform hover:scale-105 transition-all duration-300 text-center"
          >
            Explore Services
          </a>
        </div>

        {/* Stats Section */}
        <div
          ref={statsRef}
          className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-4xl mx-auto"
        >
          {[
            { number: "100+", label: "Projects Completed" },
            { number: "50+", label: "Happy Clients" },
            { number: "6+", label: "Services Offered" },
            { number: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center group glass-card rounded-2xl py-4 px-3 sm:py-5 sm:px-4"
            >
              <div className="font-mono text-2xl sm:text-3xl font-bold cyan-gradient group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-slate-400 mt-1.5 text-[11px] sm:text-xs uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
