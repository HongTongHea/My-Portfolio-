import React from "react";
import { GraduationCap, Briefcase } from "lucide-react";

const EDUCATION = [
  {
    year: "2022 · Diploma",
    detail: "Graduated from Wat Svay High School, Siem Reap.",
  },
  {
    year: "2023 · Computer Training Course",
    detail: "Completed Computer Training Course at Baktouk IT.",
  },
  {
    year: "2024 · Junior Web Developer",
    detail: "Graduated from Build Bright Short Course, Junior Web Developer.",
  },
  {
    year: "2025 · Graphic Design Training",
    detail: "3-month training at EOT, Graphic Design.",
  },
  {
    year: "2023–2026 . Bachelor's Degree",
    detail: "Graduated with a Bachelor's degree in IT, Build Bright University.",
  },
];

const EXPERIENCE = [
  {
    year: "2025 · Graphic Designer",
    detail: "6-month role as a Graphic Designer at EOT.",
    responsibilities: [
      "Designed poster products for the company.",
      "Designed poster artwork for social media.",
    ],
  },
];

function Timeline({ items, darkMode }) {
  return (
    <div className="mt-6">
      {items.map((item, index) => (
        <div key={index} className="relative pl-10 pb-8 last:pb-0">
          {/* Connecting line */}
          {index !== items.length - 1 && (
            <span
              className={`absolute left-[15px] top-8 bottom-0 w-px ${darkMode ? "bg-gray-700" : "bg-gray-200"
                }`}
            />
          )}
          {/* Node */}
          <span
            className={`absolute left-0 top-0 flex items-center justify-center w-8 h-8 rounded-full ring-4 ${darkMode
              ? "bg-gray-800 ring-gray-900"
              : "bg-indigo-50 ring-white"
              }`}
          >
            <span className="w-2 h-2 rounded-full bg-gradient-to-br from-indigo-600 to-purple-500" />
          </span>

          <p
            className={`text-sm font-semibold tracking-wide ${darkMode ? "text-indigo-400" : "text-indigo-600"
              }`}
          >
            {item.year}
          </p>
          <p
            className={`mt-1 leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-700"
              }`}
          >
            {item.detail}
          </p>

          {item.responsibilities && (
            <ul className="mt-3 space-y-1.5">
              {item.responsibilities.map((responsibility, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-2 text-sm ${darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                >
                  <span className="mt-2 w-1 h-1 rounded-full bg-current shrink-0" />
                  {responsibility}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}


function SectionHeading({ darkMode, eyebrow, title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
      <div>
        <p className={`text-xs font-semibold tracking-[0.16em] uppercase mb-2 ${darkMode ? "text-indigo-400" : "text-indigo-600"}`}>
          {eyebrow}
        </p>
        <h2 className={`text-2xl sm:text-3xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-2 max-w-xl text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}


export function About({ darkMode }) {
  return (
    <div className="relative overflow-hidden" id="about">
      {/* Background */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-24 mt-16 pb-24 relative z-10">
        {/* Header */}
        <SectionHeading
          darkMode={darkMode}
          eyebrow="Get to know me"
          title="About Me"
        />

        {/* Intro */}
        <div className="space-y-5 max-w-6xl">
          <p
            className={`text-base sm:text-lg leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"
              }`}
          >
            Passionate junior web developer and designer with expertise in
            modern web technologies. I specialize in creating responsive,
            user-friendly interfaces with clean, efficient code.
          </p>
          <p
            className={`text-base sm:text-lg leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"
              }`}
          >
            When I'm not coding, I explore new design trends, contribute to
            open-source projects, or recharge by hiking in nature.
          </p>
        </div>

        {/* Education & Work Experience */}
        <div className="mt-14 grid sm:grid-cols-2 gap-12">
          <div>
            <SectionHeading
              icon={GraduationCap}
              title="Education & Training"
              darkMode={darkMode}
            />
            <Timeline items={EDUCATION} darkMode={darkMode} />
          </div>

          <div>
            <SectionHeading
              icon={Briefcase}
              title="Work Experience"
              darkMode={darkMode}
            />
            <Timeline items={EXPERIENCE} darkMode={darkMode} />
          </div>
        </div>
      </div>
    </div>
  );
}