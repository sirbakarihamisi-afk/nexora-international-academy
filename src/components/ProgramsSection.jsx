import React from "react";
import { programs } from "./schoolData";

export default function ProgramsSection() {
  return (
    <section id="programs" className="bg-[#09112a] py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d4af37]">
            Programs Offered
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Learning Pathways for Every Stage
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Families can choose the academic level and curriculum pathway that
            best matches the learner's goals, age, and future plans.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((program) => (
            <article
              key={program.title}
              className="rounded-xl border border-[#d4af37]/20 bg-[#0d1c39] p-7 shadow-xl"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h3 className="text-2xl font-bold text-[#d4af37]">
                  {program.title}
                </h3>
                <span className="rounded-full bg-[#07152f] px-4 py-2 text-sm text-slate-300">
                  {program.level}
                </span>
              </div>
              <p className="mt-5 leading-8 text-slate-300">
                {program.description}
              </p>
              <div className="mt-6 rounded-lg bg-[#07152f] p-5">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d4af37]">
                  Curriculum
                </p>
                <p className="mt-2 text-slate-300">{program.curriculum}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
