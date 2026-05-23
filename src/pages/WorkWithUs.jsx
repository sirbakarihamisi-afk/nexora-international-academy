import React from 'react'
import { Link } from 'react-router-dom'

export default function WorkWithUs() {
  return (
    <div className="min-h-screen bg-[#07152f] text-white px-6 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white/10 p-10 shadow-2xl backdrop-blur">
        <h1 className="text-4xl font-bold text-[#d4af37] mb-6">Become a Tutor / Work With Us</h1>
        <p className="mb-4 text-lg text-slate-200">
          Join Nexora as a tutor, mentor, or team member. We are looking for passionate educators and support staff.
        </p>
        <div className="space-y-4 text-slate-300">
          <p><strong>Opportunities:</strong> Tutoring, curriculum support, student success coaching, admissions support, and operations.</p>
          <p><strong>Requirements:</strong> Strong communication, online teaching experience, and a commitment to student-centered learning.</p>
          <p><strong>How to apply:</strong> Email your CV and a short statement of interest to careers@nexorainternationalacademy.org.</p>
        </div>
        <div className="mt-6">
          <Link to="/" className="inline-block rounded-xl bg-[#d4af37] px-6 py-3 font-semibold text-[#07152f]">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
