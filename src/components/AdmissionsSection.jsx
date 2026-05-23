import React from "react";
import { admissionSteps } from "./schoolData";

export default function AdmissionsSection() {
  return (
    <section id="admissions" className="bg-white py-20 text-[#07152f] md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d4af37]">
            Admissions and Enrollment
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Start Your Nexora Journey
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl bg-[#0d1c39] p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold text-[#d4af37]">
              Enrollment Process
            </h3>
            <ol className="mt-6 space-y-4">
              {admissionSteps.map((step, index) => (
                <li key={step} className="flex gap-4 text-slate-300">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4af37] text-sm font-bold text-[#07152f]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 shadow-xl">
            <h3 className="text-2xl font-bold">Tuition and Family Support</h3>
            <p className="mt-5 leading-8 text-slate-700">
              Nexora should publish clear tuition ranges, payment plans,
              enrollment requirements, and support options. This builds trust
              and reduces repeated admissions questions.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {["Flexible plans", "Global access", "Advisor support"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-lg bg-white p-4 text-center font-semibold shadow"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
