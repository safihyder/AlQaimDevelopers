"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-12 sm:py-16 lg:py-20 bg-linear-to-b from-[#060918] via-[#0a1433] to-[#0d1b45]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div ref={contentRef}>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-4 cyan-gradient">
              About AlQaim Developers
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mb-6 leading-relaxed">
              We are a creative digital engineering team turning ambitious ideas
              into high-performing products that grow brands and deliver
              lasting impact.
            </p>
            <div className="space-y-3">
              {[
                "Expert team of developers and designers",
                "Client-focused approach",
                "Innovative and creative solutions",
                "Timely delivery and support",
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="shrink-0 w-5 h-5 bg-linear-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3.5 h-3.5 text-slate-950"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-slate-200 text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div ref={imageRef} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20">
              <div className="glass-card p-6 sm:p-8 border border-cyan-400/25">
                <div className="space-y-5 sm:space-y-6">
                  <div className="bg-cyan-400/10 backdrop-blur-md rounded-xl p-5 border border-cyan-400/30">
                    <h3 className="font-display text-lg sm:text-xl font-bold mb-1.5 text-cyan-300">
                      Our Vision
                    </h3>
                    <p className="text-sm text-slate-300">
                      Empowering businesses through modern technology and bold
                      design.
                    </p>
                  </div>
                  <div className="bg-blue-500/10 backdrop-blur-md rounded-xl p-5 border border-blue-400/30">
                    <h3 className="font-display text-lg sm:text-xl font-bold mb-1.5 text-sky-300">
                      Our Values
                    </h3>
                    <p className="text-sm text-slate-300">
                      Innovation, integrity, precision, and client success.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-400 rounded-full mix-blend-screen filter blur-xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-500 rounded-full mix-blend-screen filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
