import React from 'react'
import { Link } from 'react-router-dom'

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-[#07152f] text-white px-6 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white/10 p-10 shadow-2xl backdrop-blur">
        <h1 className="text-4xl font-bold text-[#d4af37] mb-6">Terms & Conditions</h1>
        <p className="mb-4 text-lg text-slate-200">
          These terms govern the use of Nexora International Academy’s website, services, and student offerings.
        </p>
        <ul className="list-disc pl-5 space-y-3 text-slate-300">
          <li>Users agree to provide accurate information when applying or registering.</li>
          <li>All admissions, payments, and course enrollments are subject to school approval.</li>
          <li>The academy reserves the right to update programs, fees, and policies at any time.</li>
        </ul>
        <div className="mt-6">
          <Link to="/" className="inline-block rounded-xl bg-[#d4af37] px-6 py-3 font-semibold text-[#07152f]">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
