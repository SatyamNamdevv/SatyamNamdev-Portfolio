import React from "react";

function Dot({ type }) {
  if (type === "job")
    return <div className="w-4 h-4 bg-brand-500 rounded-full shadow"></div>;
  return <div className="w-3 h-3 bg-slate-300 rounded-full"></div>;
}

export default function Timeline({ events }) {
  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200"></div>
      <div className="space-y-8 pl-12">
        {events.map((ev, idx) => (
          <div key={idx} className="relative">
            <div className="absolute left-0 -ml-1 top-1">
              <Dot type={ev.type} />
            </div>
            <article className={`p-5 rounded-xl shadow-soft ${ev.type === "phase" ? "bg-white/60 border border-slate-100" : "bg-white"}`}>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{ev.title}</h3>
                  {ev.company && <div className="text-sm text-slate-500">{ev.company}</div>}
                </div>
                <div className="text-sm text-slate-400">{ev.date}</div>
              </div>
              <ul className="mt-3 ml-0 list-inside space-y-1 text-sm text-slate-600">
                {ev.bullets.map((b,i)=> <li key={i}>• {b}</li>)}
              </ul>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}