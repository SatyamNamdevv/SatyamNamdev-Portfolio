import React from "react";
import Timeline from "../shared/Timeline";
import { Link } from "react-router-dom";

const events = [
  {
    type: "job",
    title: "Android & Web Developer Intern",
    company: "Netcamp Solutions Pvt. Ltd.",
    date: "Apr 2022 – Jul 2022",
    bullets: [
      "Built responsive web pages and UI components",
      "Debugged Android modules and improved UX",
      "Learned workflows through live projects and mentorship"
    ]
  },
  {
    type: "job",
    title: "SDE Intern",
    company: "eCampus",
    date: "Mar 2024 – Jun 2024",
    bullets: [
      "Developed dynamic WordPress applications using Elementor",
      "Built reusable templates, reducing dev time",
      "Optimized workflows — cut load time by 30% and improved code quality by 25%"
    ]
  },
  {
    type: "phase",
    title: "Rebuilding Phase — Health & Recovery",
    company: "",
    date: "Jul 2024 – Dec 2024",
    bullets: [
      "Paused to “debug and rebuild my body after a crash”",
      "Cultivated resilience, discipline and focus",
      "Returned with renewed determination"
    ]
  },
  {
    type: "phase",
    title: "Learning & Upskilling",
    company: "",
    date: "Jan 2025 – Present",
    bullets: [
      "Strengthening React, Node.js & modern frontend stacks",
      "Pursuing UI/UX best practices and building personal projects",
      "Participating in hackathons to sharpen problem-solving"
    ]
  }
];

export default function Experience(){
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <nav className="max-w-5xl mx-auto px-6 py-6">
        <Link to="/" className="text-brand-500 font-medium">← Home</Link>
      </nav>
      <main className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-semibold mb-6">Experience</h2>
        <Timeline events={events} />
      </main>
    </div>
  );
}