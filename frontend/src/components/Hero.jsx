import React from "react";
import { ArrowRight, Download } from "lucide-react";
import { TypingAnimation } from "./TypingAnimation";
import { FaGithub, FaFacebook, FaTelegram, FaBehance } from "react-icons/fa";
import myImage from "../assets/image/my-image.jpg";
import cvFile from "../assets/cv/CV Mr. Hong Tong hea.pdf";


// Optional: for the full effect, add these once in your index.html / global CSS:
// <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
// then swap font-sans/font-mono below for font-['Space_Grotesk'] / font-['JetBrains_Mono'] if you want the display font.

const socials = [
  { href: "https://www.facebook.com/share/1Fghx7gEcY/", label: "Facebook", icon: FaFacebook },
  { href: "https://github.com/HongTongHea", label: "GitHub", icon: FaGithub },
  { href: "https://t.me/Tonghear", label: "Telegram", icon: FaTelegram },
  { href: "https://www.behance.net/tonghearhong1", label: "Behance", icon: FaBehance },
];

export function Hero({ darkMode }) {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = cvFile;
    link.download = "HongTongHea_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  function SectionHeading({ darkMode, eyebrow, title, subtitle, action }) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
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

  return (
    <div className="relative overflow-hidden" id="hero">
      <div className="max-w-7xl mx-auto sm:px-8 sm:pt-28 sm:pb-24 sm:mb-24 sm:mt-20 relative z-10">
        {/* Eyebrow row */}
        <div className="flex items-center justify-center gap-3 mb-14">
          <span
            className={`font-mono text-[11px] tracking-[0.25em] uppercase ${darkMode ? "text-white/40" : "text-black/40"
              }`}
          >
            Portfolio — 2026
          </span>
          <span className={`h-3 w-px ${darkMode ? "bg-white/20" : "bg-black/15"}`} />
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-emerald-500">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-x-16 gap-y-10 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <p
              className={`text-sm font-medium tracking-wide mb-2 ${darkMode ? "text-white/60" : "text-black/60"
                }`}
            >
              Hello, it&apos;s me
            </p>
            <h5 className={`text-2xl font-bold mb-3 ${darkMode ? "text-white" : "text-[#14171A]"}`}>
              Tong&nbsp;Hea
            </h5>
            <h1
              className={`text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] mb-5 ${darkMode ? "text-white" : "text-[#14171A]"
                }`}
            >
              I&apos;m a{" "}
              <span className={darkMode ? "text-[#4C8BFF]" : "text-[#2450E1]"}>
                <TypingAnimation />
              </span>
            </h1>
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9 ${darkMode ? "text-white/60" : "text-black/60"
                }`}
            >
              Junior web developer and graphic / UX–UI designer, building clean,
              functional digital products with an eye for detail.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10">
              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className={`group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors ${darkMode
                  ? "bg-[#4C8BFF] text-[#0B0F14] hover:bg-[#6E9FFF]"
                  : "bg-[#2450E1] text-white hover:bg-[#1B3FC2]"
                  }`}
              >
                Contact Me
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={handleDownloadCV}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold border transition-colors ${darkMode
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-black/15 text-[#14171A] hover:bg-black/5"
                  }`}
              >
                <Download size={16} />
                Resume
              </button>
            </div>

            {/* Social links — compact icon row instead of a bulky label grid */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              {socials.map((social) => {
                const { href, label } = social;
                const Icon = social.icon;

                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${darkMode
                      ? "border-white/15 text-white/70 hover:border-[#4C8BFF] hover:text-[#4C8BFF]"
                      : "border-black/10 text-black/60 hover:border-[#2450E1] hover:text-[#2450E1]"
                      }`}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
          {/* Photo with viewfinder-style corner marks — a nod to design tools */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 mx-auto shrink-0">
              <div className="absolute inset-3 rounded-2xl overflow-hidden">
                <img src={myImage} alt="Portrait of Tong Hea" className="w-full h-full object-cover" />
                {darkMode && <div className="absolute inset-0 bg-[#0B0F14]/10" />}
              </div>
              {/* corner brackets */}
              {[
                "top-0 left-0 border-t-2 border-l-2 rounded-tl-lg",
                "top-0 right-0 border-t-2 border-r-2 rounded-tr-lg",
                "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg",
                "bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg",
              ].map((pos, i) => (
                <span
                  key={i}
                  className={`absolute w-6 h-6 ${pos} ${darkMode ? "border-[#4C8BFF]" : "border-[#2450E1]"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}