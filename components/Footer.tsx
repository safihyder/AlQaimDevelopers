"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#060918] border-t border-cyan-400/20 text-white py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center space-x-3 mb-3">
              <Image
                src="/logo.svg"
                alt="AlQaim Developers Logo"
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
              <span className="font-display text-lg font-bold cyan-gradient">
                AlQaim Developers
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-4 max-w-md">
              Modern digital engineering &amp; creative solutions built for growth.
            </p>
            <div className="flex space-x-4">
              {/* WhatsApp */}
              <a
                href="https://wa.me/917889416049"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 border border-cyan-400/25 rounded-lg flex items-center justify-center hover:bg-cyan-400/20 hover:border-cyan-400 transition-all duration-200 group"
                aria-label="WhatsApp"
              >
                <Image
                  src="/whatsapp.png"
                  alt="WhatsApp"
                  width={24}
                  height={24}
                  className="group-hover:scale-110 transition-transform"
                />
              </a>

              {/* Instagram */}
              {/* <a
                href="https://instagram.com/alqaimdevelopers"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 border border-cyan-400/25 rounded-lg flex items-center justify-center hover:bg-cyan-400/20 hover:border-cyan-400 transition-all duration-200 group"
                aria-label="Instagram"
              >
                <Image
                  src="/instagram.png"
                  alt="Instagram"
                  width={50}
                  height={50}
                  className="group-hover:scale-110 transition-transform"
                />
              </a> */}

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/sayeed-irfan-813307298?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 border border-cyan-400/25 rounded-lg flex items-center justify-center hover:bg-cyan-400/20 hover:border-cyan-400 transition-all duration-200 group"
                aria-label="LinkedIn"
              >
                <Image
                  src="/linkedin.png"
                  alt="LinkedIn"
                  width={30}
                  height={30}
                  className="group-hover:scale-110 transition-transform"
                />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-base mb-3 text-cyan-300">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {["Home", "Services", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-cyan-300 transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-base mb-3 text-sky-300">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                "Web Development",
                "Graphic Design",
                "Marketing",
                "Branding",
                "GST Services",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-cyan-300 transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {mounted ? currentYear : "2026"} AlQaim Developers. All rights
            reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a
              href="#"
              className="text-gray-400 hover:text-cyan-300 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-cyan-300 transition-colors duration-200"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-cyan-300 transition-colors duration-200"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
