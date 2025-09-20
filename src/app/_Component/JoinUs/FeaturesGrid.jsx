"use client";
import React from "react";
import Title from "../Title";

/* Small inline SVG icon helper (keeps no external icon dependency) */
function Icon({ children }) {
  return (
    <div className="flex-none w-12 h-12 rounded-lg bg-purple-600/10 text-purple-700 flex items-center justify-center">
      {children}
    </div>
  );
}

export default function FeaturesGrid({
  features = [
    {
      id: 1,
      title: "Interactive Lessons",
      desc: "Hands-on labs, quizzes and projects to learn by doing.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 20v-6M6 10h12M6 6h12" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "Live Coaching",
      desc: "Weekly live sessions and office hours with mentors.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16h6" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Verified Certificates",
      desc: "Get an accredited certificate upon completion.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M12 20v-7" />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Community & Mentorship",
      desc: "Join cohorts, peer groups and mentorship channels.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1" />
        </svg>
      ),
    },
  ],
}) {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-1">
        <Title title="Why Join Khotwa?" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <div className="flex items-start gap-4">
                <Icon>{f.icon}</Icon>
                <div className="text-left">
                  <h4 className="text-lg font-semibold text-gray-800">{f.title}</h4>
                  <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
