"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import ServiceDetails from "./ServiceDetails";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!pinEl || !track) return;

    const ctx = gsap.context(() => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 48);

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            pin: pinEl,
            scrub: 1,
            start: "top top",
            end: () => `+=${Math.max(300, getScrollDistance())}`,
            invalidateOnRefresh: true,
          },
        }
      );
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleServiceClick = (serviceId: number) => {
    setSelectedServiceId(serviceId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedServiceId(null);
  };

  const services = [
    {
      title: "Web Development",
      description:
        "Fast, responsive websites and web apps engineered for performance.",
      iconSrc: "/webdev.png",
      iconAlt: "Web Development",
      gradient: "from-cyan-400 to-blue-500",
      borderColor: "border-cyan-400/25",
      iconBg: "bg-cyan-400/10",
    },
    {
      title: "Graphic Designing",
      description:
        "Bold visual assets that communicate your brand at a glance.",
      iconSrc: "/graphic-design.png",
      iconAlt: "Graphic Designing",
      gradient: "from-sky-400 to-blue-600",
      borderColor: "border-sky-400/25",
      iconBg: "bg-sky-400/10",
    },
    {
      title: "Digital Marketing",
      description:
        "Targeted ad funnels that drive traffic, leads, and growth.",
      iconSrc: "/marketing.png",
      iconAlt: "Digital Marketing",
      gradient: "from-sky-400 to-indigo-500",
      borderColor: "border-sky-400/25",
      iconBg: "bg-sky-400/10",
    },
    {
      title: "Social Media Management",
      description:
        "Consistent content and strategy to grow an active community.",
      iconSrc: "/social-media.png",
      iconAlt: "Social Media Management",
      gradient: "from-cyan-400 to-blue-500",
      borderColor: "border-cyan-400/25",
      iconBg: "bg-cyan-400/10",
    },
    {
      title: "Influencer Marketing",
      description:
        "Authentic creator partnerships that amplify your brand reach.",
      iconSrc: "/influencer.png",
      iconAlt: "Influencer Marketing",
      gradient: "from-blue-400 to-sky-500",
      borderColor: "border-blue-400/25",
      iconBg: "bg-blue-400/10",
    },
    {
      title: "Branding",
      description:
        "Complete identity systems that make your business unforgettable.",
      iconSrc: "/branding.png",
      iconAlt: "Branding",
      gradient: "from-sky-400 to-blue-500",
      borderColor: "border-blue-400/25",
      iconBg: "bg-blue-400/10",
    },
    {
      title: "GST Services",
      description:
        "Streamlined GST registration, return filing, and compliance.",
      iconSrc: "/gst.png",
      iconAlt: "GST Services",
      gradient: "from-cyan-400 to-sky-400",
      borderColor: "border-cyan-400/25",
      iconBg: "bg-cyan-400/10",
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="min-h-screen overflow-x-hidden bg-linear-to-b from-[#0d1b45] via-[#0a1433] to-[#060918]"
    >
      <div
        ref={pinRef}
        className="min-h-screen flex flex-col justify-center pt-16 pb-12 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              What We Do
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight mt-2 mb-2 cyan-gradient">
              Our Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              Scroll down to glide through our services.
            </p>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex flex-nowrap gap-5 sm:gap-7 px-6 sm:px-12 w-max will-change-transform"
          >
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => handleServiceClick(index)}
                className={`service-card group relative glass-card rounded-2xl p-5 sm:p-7 w-[78vw] sm:w-[320px] md:w-[340px] shrink-0 shadow-lg hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-400/20 transition-transform duration-300 border ${service.borderColor} overflow-hidden cursor-pointer`}
              >
              {/* Gradient Background on Hover */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              ></div>

              <div className="relative z-10">
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full ${service.iconBg} border ${service.borderColor} flex items-center justify-center overflow-hidden p-1.5 mb-3.5 group-hover:scale-110 transition-transform duration-300`}>
                  <Image
                    src={service.iconSrc}
                    alt={service.iconAlt}
                    width={36}
                    height={36}
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold mb-2 text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {service.description}
                </p>
                <button
                  onClick={() => handleServiceClick(index)}
                  className={`mt-4 inline-flex items-center text-sm text-transparent bg-linear-to-r ${service.gradient} bg-clip-text font-semibold group-hover:translate-x-2 transition-transform duration-300 cursor-pointer`}
                >
                  Learn More
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>

              {/* Corner accent */}
              <div
                className={`absolute top-0 right-0 w-20 h-20 bg-linear-to-br ${service.gradient} opacity-10 blur-2xl rounded-full -translate-y-10 translate-x-10`}
              ></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Details Modal */}
      <ServiceDetails
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        serviceId={selectedServiceId}
      />
    </section>
  );
}
