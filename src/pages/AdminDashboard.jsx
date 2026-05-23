import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const statusStyles = {
  new: "bg-amber-100 text-amber-800",
  reviewing: "bg-blue-100 text-blue-800",
  contacted: "bg-purple-100 text-purple-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
};

const downloads = [
  "School Brochure.pdf",
  "Admissions Guide.pdf",
  "Academic Calendar.pdf",
];

export default function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const countByStatus = (status) =>
      applications.filter((app) => app.status === status).length;

    return [
      { title: "Total Applications", value: applications.length },
      { title: "New", value: countByStatus("new") },
      { title: "Approved", value: countByStatus("approved") },
      { title: "Needs Follow-Up", value: countByStatus("reviewing") + countByStatus("contacted") },
    ];
  }, [applications]);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await supabase.auth.signOut();
    setIsSigningOut(false);
    navigate("/login");
  };

  const fetchApplications = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setApplications([]);
    } else {
      setApplications(data || []);
    }

    setLoading(false);
  };

  const updateApplicationStatus = async (id, status) => {
    setUpdatingId(id);
    setError("");

    const { error } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setApplications((current) =>
        current.map((app) => (app.id === id ? { ...app, status } : app))
      );
      setSelectedApplication((current) =>
        current?.id === id ? { ...current, status } : current
      );
    }

    setUpdatingId(null);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="bg-[#07152f] p-6 text-white shadow-2xl lg:w-72">
          <div className="mb-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d4af37] text-xl font-bold text-[#07152f]">
              N
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#d4af37]">Nexora Admin</h1>
              <p className="text-sm text-slate-300">Academy Dashboard</p>
            </div>
          </div>

          <nav className="space-y-3">
            {["Dashboard", "Applications", "Downloads", "Messages", "Settings"].map(
              (item) => (
                <button
                  key={item}
                  className="w-full rounded-lg px-4 py-3 text-left transition hover:bg-[#d4af37] hover:text-[#07152f]"
                >
                  {item}
                </button>
              )
            )}
          </nav>
        </aside>

        <main className="flex-1 p-5 md:p-8">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#07152f] md:text-4xl">
                Admin Dashboard
              </h2>
              <p className="mt-2 text-slate-600">
                Review admissions, update status, and manage school resources.
              </p>
            </div>

            <button
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="rounded-lg border border-red-300 bg-red-50 px-6 py-3 font-semibold text-red-700 shadow disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSigningOut ? "Signing out..." : "Sign Out"}
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.title} className="rounded-xl bg-white p-6 shadow">
                <p className="text-sm text-slate-500">{stat.title}</p>
                <h3 className="mt-3 text-4xl font-bold text-[#07152f]">
                  {stat.value}
                </h3>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-white p-5 shadow md:p-8">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#07152f]">
                  Recent Applications
                </h3>
                <p className="mt-2 text-slate-600">
                  Review applications submitted through the online form.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={fetchApplications}
                  className="rounded-lg bg-[#d4af37] px-5 py-3 font-semibold text-[#07152f]"
                >
                  Refresh
                </button>
                <span className="rounded-full bg-slate-100 px-4 py-3 text-sm text-slate-600">
                  {loading ? "Loading..." : `${applications.length} records`}
                </span>
              </div>
            </div>

            {error && (
              <div className="mb-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
                {error}
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-left">
                    <th className="py-4">Student</th>
                    <th className="py-4">Program</th>
                    <th className="py-4">Country</th>
                    <th className="py-4">Email</th>
                    <th className="py-4">Status</th>
                    <th className="py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.length === 0 && !loading ? (
                    <tr>
                      <td colSpan="6" className="py-10 text-center text-slate-500">
                        No applications found.
                      </td>
                    </tr>
                  ) : (
                    applications.map((app) => (
                      <tr key={app.id} className="border-b border-slate-100">
                        <td className="py-5 font-semibold text-[#07152f]">
                          {app.student_name || "--"}
                        </td>
                        <td className="py-5">{app.program || "--"}</td>
                        <td className="py-5">{app.country || "--"}</td>
                        <td className="py-5">{app.email || "--"}</td>
                        <td className="py-5">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                              statusStyles[app.status] || "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {app.status || "new"}
                          </span>
                        </td>
                        <td className="py-5">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => setSelectedApplication(app)}
                              className="rounded-lg bg-[#07152f] px-3 py-2 text-sm text-white"
                            >
                              View
                            </button>
                            {["reviewing", "contacted", "approved", "rejected"].map(
                              (status) => (
                                <button
                                  key={status}
                                  disabled={updatingId === app.id}
                                  onClick={() => updateApplicationStatus(app.id, status)}
                                  className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold capitalize text-slate-700 disabled:opacity-60"
                                >
                                  {status}
                                </button>
                              )
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="text-2xl font-bold text-[#07152f]">
                Public Downloads
              </h3>
              <div className="mt-6 space-y-4">
                {downloads.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4"
                  >
                    <p className="font-medium">{item}</p>
                    <a
                      href={`/${item}`}
                      className="rounded-lg bg-[#07152f] px-4 py-2 text-sm text-white"
                    >
                      Open
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="text-2xl font-bold text-[#07152f]">
                Next Build Priorities
              </h3>
              <div className="mt-6 space-y-4 text-slate-700">
                <p>Add admin notes and email follow-up templates.</p>
                <p>Create parent and student login portals.</p>
                <p>Add tuition invoices, schedules, lessons, and resources.</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-[#07152f]">
                  {selectedApplication.student_name || "Application"}
                </h3>
                <p className="mt-1 text-slate-600">
                  {selectedApplication.parent_name || "Parent not provided"}
                </p>
              </div>
              <button
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg bg-slate-100 px-4 py-2 font-semibold text-slate-700"
              >
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                ["Program", selectedApplication.program],
                ["Curriculum", selectedApplication.curriculum_preference],
                ["Grade", selectedApplication.grade_applying_for],
                ["Age", selectedApplication.student_age],
                ["Country", selectedApplication.country],
                ["Timezone", selectedApplication.timezone],
                ["Email", selectedApplication.email],
                ["Phone", selectedApplication.phone],
                ["Preferred Start", selectedApplication.preferred_start_date],
                ["Consultation Time", selectedApplication.preferred_consultation_time],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                    {label}
                  </p>
                  <p className="mt-2 text-slate-800">{value || "--"}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                Additional Information
              </p>
              <p className="mt-2 leading-7 text-slate-800">
                {selectedApplication.additional_info || "--"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
