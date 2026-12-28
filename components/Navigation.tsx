"use client";

import { useState } from "react";
import Image from "next/image";

export type SectionView =
  | "home"
  | "services"
  | "about"
  | "testimonials"
  | "contact";

interface NavigationProps {
  activeView: SectionView;
  onSelectView: (view: SectionView) => void;
}

export default function Navigation({
  activeView,
  onSelectView,
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { name: string; view: SectionView }[] = [
    { name: "Home", view: "home" },
    { name: "Services", view: "services" },
    { name: "About", view: "about" },
    { name: "What People Say", view: "testimonials" },
    { name: "Contact", view: "contact" },
  ];

  const handleSelect = (view: SectionView) => {
    setIsOpen(false);
    onSelectView(view);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#060918]/90 backdrop-blur-md shadow-lg shadow-cyan-500/15 border-b border-cyan-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleSelect("home")}
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer"
          >
            <Image
              src="/logo.svg"
              alt="AlQaim Developers Logo"
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
            />
            <span className="font-display text-lg sm:text-xl font-bold bg-linear-to-r from-white via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              AlQaim Developers
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleSelect(item.view)}
                  className={`font-medium text-sm transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-cyan-300 font-semibold"
                      : "text-slate-300 hover:text-cyan-300"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect("contact")}
              className="bg-linear-to-r from-cyan-400 via-sky-400 to-blue-500 text-slate-950 px-5 py-2 rounded-full hover:shadow-lg hover:shadow-cyan-400/40 transform hover:scale-105 transition-all duration-200 text-sm font-semibold cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="text-slate-300 hover:text-cyan-300 focus:outline-none p-1"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#060918]/95 backdrop-blur-md border-t border-cyan-400/20">
          <div className="px-3 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => handleSelect(item.view)}
                className={`w-full text-left block px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  activeView === item.view
                    ? "text-cyan-300 bg-cyan-400/10 font-semibold"
                    : "text-slate-300 hover:text-cyan-300 hover:bg-white/5"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
