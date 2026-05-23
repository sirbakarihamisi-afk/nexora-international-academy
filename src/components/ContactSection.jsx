import React from "react";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#07152f] py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d4af37]">
            Contact Us
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Let's Connect
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl bg-[#0d1c39] p-8">
            <h3 className="text-2xl font-bold text-[#d4af37]">
              Contact Information
            </h3>
            <div className="mt-7 space-y-5 text-slate-300">
              <p>Email: info@nexorainternationalacademy.org</p>
              <p>Phone: +254 745 396 720 / +254 702 012 112</p>
              <p>Monday - Friday | 8:00 AM - 5:00 PM</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0d1c39] p-8">
            <h3 className="text-2xl font-bold text-[#d4af37]">
              Book a Consultation
            </h3>
            <p className="mt-5 leading-8 text-slate-300">
              Speak with admissions about curriculum, tuition, learning support,
              and whether Nexora is the right fit for your child.
            </p>
            <a
              href="#apply"
              className="mt-8 inline-flex rounded-lg bg-[#d4af37] px-7 py-4 font-bold text-[#07152f] transition hover:opacity-90"
            >
              Start Application
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
