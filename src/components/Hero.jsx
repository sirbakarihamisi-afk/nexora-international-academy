import React from "react";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[82vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/nexora-student-online-hero.png')",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#07152f]/90 via-[#07152f]/70 to-[#07152f]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl items-center px-5 py-20">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-5 py-2 text-sm font-semibold text-[#d4af37]">
            World-Class Online Education
          </p>
          <h2 className="text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
            Global Education.
            <span className="block text-[#d4af37]">Limitless Futures.</span>
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
            Nexora International Academy provides flexible online learning,
            international curriculum pathways, teacher mentorship, and student
            support for families around the world.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#apply"
              className="rounded-xl bg-[#d4af37] px-7 py-4 text-center font-bold text-[#07152f] transition hover:opacity-90"
            >
              Apply Now
            </a>
            <a
              href="#programs"
              className="rounded-xl border border-[#d4af37]/50 px-7 py-4 text-center font-semibold text-[#d4af37] transition hover:bg-[#d4af37] hover:text-[#07152f]"
            >
              Explore Programs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
