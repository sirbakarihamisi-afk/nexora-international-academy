import React from 'react'
import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#07152f] text-white px-6 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white/10 p-10 shadow-2xl backdrop-blur">
        <h1 className="text-4xl font-bold text-[#d4af37] mb-6">Privacy Policy</h1>
        <p className="mb-4 text-lg text-slate-200">
          This policy explains how Nexora International Academy collects, uses, and protects your personal information.
        </p>
        <p className="mb-4 text-slate-300">
          We may collect information to provide better services and improve your experience. Your data is never sold and is stored securely.
        </p>
        <p className="mb-6 text-slate-300">
          If you have questions about privacy, please contact us at info@nexorainternationalacademy.org.
        </p>
        <Link to="/" className="inline-block rounded-xl bg-[#d4af37] px-6 py-3 font-semibold text-[#07152f]">
          Back to Home
        </Link>
      </div>
    </div>
  )
}
