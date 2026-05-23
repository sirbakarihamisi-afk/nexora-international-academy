import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/nexora-logo.jpeg";
import { navLinks } from "./schoolData";

export default function Footer() {
  return (
    <footer className="border-t border-[#d4af37]/20 bg-[#07152f] py-14 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={logo}
                alt="Nexora International Academy logo"
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <h3 className="text-xl font-bold text-[#d4af37]">
                  Nexora International Academy
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Excellence in Global Online Education
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold text-[#d4af37]">
              Quick Links
            </h4>
            <div className="space-y-3 text-slate-300">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="block hover:text-[#d4af37]">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold text-[#d4af37]">
              Resources
            </h4>
            <div className="space-y-3 text-slate-300">
              <Link to="/privacy-policy" className="block hover:text-[#d4af37]">Privacy Policy</Link>
              <Link to="/terms-conditions" className="block hover:text-[#d4af37]">Terms and Conditions</Link>
              <Link to="/school-policies" className="block hover:text-[#d4af37]">School Policies</Link>
              <Link to="/work-with-us" className="block hover:text-[#d4af37]">Work With Us</Link>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold text-[#d4af37]">
              Contact
            </h4>
            <div className="space-y-3 text-slate-300">
              <p>info@nexorainternationalacademy.org</p>
              <p>+254 745 396 720</p>
              <p>+254 702 012 112</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#d4af37]/20 pt-7 text-sm text-slate-400">
          <p>© 2026 Nexora International Academy. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
