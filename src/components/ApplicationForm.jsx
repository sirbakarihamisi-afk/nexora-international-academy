import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import { curriculumOptions, programOptions } from "./schoolData";

const initialFormData = {
  student_name: "",
  student_age: "",
  grade_applying_for: "",
  parent_name: "",
  email: "",
  phone: "",
  country: "",
  timezone: "",
  program: "",
  curriculum_preference: "",
  preferred_start_date: "",
  preferred_consultation_time: "",
  additional_info: "",
};

function validateForm(formData) {
  if (!formData.student_name.trim()) return "Student name is required.";
  if (!formData.parent_name.trim()) return "Parent or guardian name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    return "Enter a valid email address.";
  }
  if (formData.phone.replace(/\D/g, "").length < 7) {
    return "Enter a valid phone number.";
  }
  if (!formData.program) return "Please select a program.";
  if (!formData.country.trim()) return "Country is required.";
  return "";
}

export default function ApplicationForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitMessage("");
    setSubmitError("");

    const validationError = validateForm(formData);
    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase.from("applications").insert([
      {
        ...formData,
        status: "new",
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setSubmitError(error.message || "Failed to submit application.");
      return;
    }

    setSubmitMessage(
      "Application submitted successfully. Our admissions team will contact you soon."
    );
    setFormData(initialFormData);
  };

  return (
    <section id="apply" className="bg-slate-50 py-20 text-[#07152f] md:py-24">
      <div className="mx-auto max-w-5xl px-5">
        <div className="rounded-xl border border-[#d4af37]/20 bg-white p-6 shadow-xl md:p-10">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d4af37]">
              Admissions
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Online Application Form
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-700">
              Complete this form to begin the admissions process. The team will
              review your details and arrange the next consultation.
            </p>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="mt-10 grid gap-5 md:grid-cols-2"
          >
            {(submitError || submitMessage) && (
              <div className="md:col-span-2">
                {submitError && (
                  <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
                    {submitError}
                  </div>
                )}
                {submitMessage && (
                  <div className="rounded-lg border border-green-300 bg-green-50 p-4 text-green-700">
                    {submitMessage}
                  </div>
                )}
              </div>
            )}

            <input name="student_name" value={formData.student_name} onChange={handleFormChange} placeholder="Student full name" className="rounded-lg border border-slate-300 px-4 py-4 text-black" required />
            <input name="student_age" value={formData.student_age} onChange={handleFormChange} placeholder="Student age" className="rounded-lg border border-slate-300 px-4 py-4 text-black" />
            <input name="grade_applying_for" value={formData.grade_applying_for} onChange={handleFormChange} placeholder="Grade applying for" className="rounded-lg border border-slate-300 px-4 py-4 text-black" />
            <input name="parent_name" value={formData.parent_name} onChange={handleFormChange} placeholder="Parent / guardian name" className="rounded-lg border border-slate-300 px-4 py-4 text-black" required />
            <input type="email" name="email" value={formData.email} onChange={handleFormChange} placeholder="Email address" className="rounded-lg border border-slate-300 px-4 py-4 text-black" required />
            <input type="tel" name="phone" value={formData.phone} onChange={handleFormChange} placeholder="Phone number" className="rounded-lg border border-slate-300 px-4 py-4 text-black" required />
            <input name="country" value={formData.country} onChange={handleFormChange} placeholder="Country" className="rounded-lg border border-slate-300 px-4 py-4 text-black" required />
            <input name="timezone" value={formData.timezone} onChange={handleFormChange} placeholder="Timezone" className="rounded-lg border border-slate-300 px-4 py-4 text-black" />

            <select name="program" value={formData.program} onChange={handleFormChange} className="rounded-lg border border-slate-300 px-4 py-4 text-black" required>
              <option value="">Select program</option>
              {programOptions.map((program) => (
                <option key={program} value={program}>{program}</option>
              ))}
            </select>

            <select name="curriculum_preference" value={formData.curriculum_preference} onChange={handleFormChange} className="rounded-lg border border-slate-300 px-4 py-4 text-black">
              <option value="">Curriculum preference</option>
              {curriculumOptions.map((curriculum) => (
                <option key={curriculum} value={curriculum}>{curriculum}</option>
              ))}
            </select>

            <input type="date" name="preferred_start_date" value={formData.preferred_start_date} onChange={handleFormChange} className="rounded-lg border border-slate-300 px-4 py-4 text-black" />
            <input name="preferred_consultation_time" value={formData.preferred_consultation_time} onChange={handleFormChange} placeholder="Preferred consultation time" className="rounded-lg border border-slate-300 px-4 py-4 text-black" />

            <textarea name="additional_info" rows="5" value={formData.additional_info} onChange={handleFormChange} placeholder="Additional information" className="rounded-lg border border-slate-300 px-4 py-4 text-black md:col-span-2" />

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-[#d4af37] px-8 py-5 text-lg font-bold text-[#07152f] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 md:col-span-2"
            >
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
