import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("show");
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
  }, []);

  return (
    <div className="min-h-screen">
      <header className="max-w-5xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            Satyam Namdev
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            Software Developer — clean frontends, Node.js backends, and product thinking.
          </p>

          <div className="mt-6 flex gap-4">
            <a href="/Resume.pdf" className="inline-block px-5 py-2 rounded-xl border border-slate-200 shadow-sm">
              View Resume
            </a>
            <Link to="/experience" className="inline-block px-5 py-2 rounded-xl bg-brand-500 text-white shadow">
              Experience
            </Link>
          </div>
        </div>

        <div className="w-40 h-40 rounded-full bg-gradient-to-br from-brand-100 to-white flex items-center justify-center shadow-soft">
          <img src="https://via.placeholder.com/128" alt="Satyam" className="rounded-full w-32 h-32 object-cover"/>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-xl p-8 shadow-soft flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-medium">Skills — a short loop</h3>
            <p className="mt-2 text-slate-600">C • JavaScript • React • Node.js • WordPress • SQL</p>
            <p className="mt-3 text-slate-500">Interactive, modular, and performance-minded.</p>
          </div>
          <div className="w-full md:w-80 p-4">
            <div className="rounded-xl border border-slate-100 p-4">
              <div className="text-slate-700 font-semibold">Unique skill highlight</div>
              <div className="mt-2 text-sm text-slate-500">Hover on Skills page to see impact statements that recruiters love.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}