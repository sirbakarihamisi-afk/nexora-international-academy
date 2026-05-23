import React from 'react'
import { Link } from 'react-router-dom'

export default function SchoolPolicies() {
  return (
    <div className="min-h-screen bg-[#07152f] text-white px-6 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white/10 p-10 shadow-2xl backdrop-blur">
        <h1 className="text-4xl font-bold text-[#d4af37] mb-6">School Policies & Procedures</h1>
        <p className="mb-4 text-lg text-slate-200">
          Nexora is committed to providing a safe, respectful, and supportive learning environment.
        </p>
        <div className="space-y-4 text-slate-300">
          <p><strong>Attendance:</strong> Students are expected to attend classes regularly and communicate with mentors if they need support.</p>
          <p><strong>Code of Conduct:</strong> Respect, academic honesty, and positive online behavior are required at all times.</p>
          <p><strong>Support Process:</strong> Students can reach out to advisors for academic guidance, technical help, or wellbeing support.</p>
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
