import React from "react";

export default function AboutSection() {
  const highlights = [
    "Live online classes and guided assignments",
    "International curriculum options",
    "Mentorship and academic progress support",
    "Flexible learning for global families",
  ];

  return (
    <section id="about" className="bg-white py-20 text-[#07152f] md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d4af37]">
            About Nexora
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Building Future-Ready Learners Worldwide
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            Nexora International Academy is a modern online international
            school for learners who need academic quality, flexibility, and
            strong guidance. The school combines structured curriculum,
            experienced educators, and a caring admissions journey.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 font-medium text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <img
          src="/nexora-family-online-learning.png"
          alt="Parent supporting children during online learning with Nexora International Academy"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl object-cover shadow-xl"
        />
      </div>
    </section>
  );
}
