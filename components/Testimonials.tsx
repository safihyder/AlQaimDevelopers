"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const TESTIMONIALS = [
  {
    quote:
      "Al Qaim Developers rebuilt our web platform with blazing speed and a sleek modern look.",
    name: "Aarav Sharma",
    role: "Founder, FinPulse",
    initials: "AS",
  },
  {
    quote:
      "Clean design, clear communication, and delivered ahead of schedule.",
    name: "Zara Khan",
    role: "Director, Studio Lumina",
    initials: "ZK",
  },
  {
    quote:
      "Our social reach and conversions doubled within the first 60 days.",
    name: "Rohan Mehta",
    role: "CEO, UrbanCart",
    initials: "RM",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-12 sm:py-16 lg:py-20 bg-linear-to-b from-[#0d1b45] via-[#0a1433] to-[#060918]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            Client Stories
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight mt-2 mb-3 cyan-gradient">
            What People Say
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Trusted by founders and growing brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="testimonial-card group glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/55 hover:shadow-[0_16px_40px_rgba(0,240,255,0.16)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400/70 font-display text-3xl leading-none">
                    &ldquo;
                  </span>
                  <div className="flex items-center gap-1 text-cyan-300 text-xs">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-cyan-400/15 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-400/25 to-blue-500/25 border border-cyan-400/35 flex items-center justify-center font-display text-xs font-bold text-cyan-200 shrink-0">
                  {item.initials}
                </div>
                <div>
                  <div className="font-display text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-400">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
