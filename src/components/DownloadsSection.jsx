import React from "react";

const downloads = [
  { label: "School Brochure", href: "/School Brochure.pdf" },
  { label: "Admissions Guide", href: "/Admissions Guide.pdf" },
  { label: "Academic Calendar", href: "/Academic Calendar.pdf" },
];

export default function DownloadsSection() {
  return (
    <section className="bg-[#09112a] py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d4af37]">
            Resources
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Parent and Student Downloads
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {downloads.map((download) => (
            <a
              key={download.href}
              href={download.href}
              className="rounded-xl border border-[#d4af37]/20 bg-[#0d1c39] p-6 shadow-xl transition hover:border-[#d4af37]"
            >
              <h3 className="text-xl font-bold text-[#d4af37]">
                {download.label}
              </h3>
              <p className="mt-3 text-slate-300">Download PDF</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
