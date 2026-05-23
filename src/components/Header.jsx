import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/nexora-logo.jpeg";
import { navLinks } from "./schoolData";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#d4af37]/20 bg-[#07152f]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="Nexora International Academy logo"
            className="h-14 w-14 rounded-full object-cover"
          />
          <div className="min-w-0">
            <h1 className="text-lg font-bold leading-tight text-[#d4af37] md:text-2xl">
              Nexora International Academy
            </h1>
            <p className="hidden text-sm text-slate-300 sm:block">
              Excellence in Global Online Education
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 xl:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-[#d4af37]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/admin"
            className="hidden rounded-lg border border-[#d4af37]/40 px-4 py-2 text-sm font-semibold text-[#d4af37] transition hover:bg-[#d4af37] hover:text-[#07152f] lg:block"
          >
            Admin
          </Link>
          <a
            href="#apply"
            className="rounded-lg bg-[#d4af37] px-4 py-2 text-sm font-bold text-[#07152f] transition hover:opacity-90 md:px-5 md:py-3"
          >
            Apply Now
          </a>
        </div>
      </div>
    </header>
  );
}
