import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ProgramsSection from "../components/ProgramsSection";
import AdmissionsSection from "../components/AdmissionsSection";
import ApplicationForm from "../components/ApplicationForm";
import DownloadsSection from "../components/DownloadsSection";
import FaqSection from "../components/FaqSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#07152f] text-white">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ProgramsSection />
        <AdmissionsSection />
        <ApplicationForm />
        <DownloadsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
