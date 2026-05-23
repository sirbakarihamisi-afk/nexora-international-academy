import React from "react";
import { faqs } from "./schoolData";

export default function FaqSection() {
  return (
    <section id="faqs" className="bg-white py-20 text-[#07152f] md:py-24">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d4af37]">
            FAQs
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Common Parent Questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-lg border border-slate-200 bg-slate-50 p-5"
            >
              <summary className="cursor-pointer text-lg font-bold">
                {faq.question}
              </summary>
              <p className="mt-4 leading-8 text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
