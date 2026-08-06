import React from "react";
import { GraduationCap, Briefcase } from "lucide-react";

const EDUCATION = [
  {
    year: "2022 · Diploma",
    detail: "Graduated from Wat Svay High School, Siem Reap.",
  },
  {
    year: "2023",
    detail: "Completed Computer Training Course at Baktouk IT.",
  },
  {
    year: "2024",
    detail: "Graduated from Build Bright Short Course, Junior Web Developer.",
  },
  {
    year: "2025",
    detail: "3-month training at EOT, Graphic Design.",
  },
  {
    year: "2022–2026",
    detail: "Bachelor's degree in IT, Build Bright University.",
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

// eslint-disable-next-line no-unused-vars
function SectionHeading({ icon: Icon, title, darkMode }) {
  return (
    <div className="flex items-center gap-2.5 mb-2">
      <span
        className={`flex items-center justify-center w-8 h-8 rounded-lg ${darkMode ? "bg-transparent" : "bg-indigo-50"
          }`}
      >
        <Icon
          size={16}
          className={darkMode ? "text-indigo-400" : "text-indigo-600"}
        />
      </span>
      <h2
        className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-900"
          }`}
      >
        {title}
      </h2>
    </div>
  );
}

export function About({ darkMode }) {
  return (
    <div className="relative overflow-hidden" id="about">
      {/* Background */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-24 mt-16 pb-24 relative z-10">
        {/* Header */}
        <p
          className={`text-sm font-medium tracking-wide uppercase mb-3 ${darkMode ? "text-indigo-400" : "text-indigo-600"
            }`}
        >
          Get to know me
        </p>
        <h1
          className={`text-3xl sm:text-4xl font-bold tracking-tight mb-8 ${darkMode ? "text-white" : "text-gray-900"
            }`}
        >
          About{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
            Me
          </span>
        </h1>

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