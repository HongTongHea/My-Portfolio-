/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaGithub, FaFacebook, FaTelegram, FaBehance, FaPaperPlane } from "react-icons/fa";

export function Contact({ darkMode }) {
  const [form, setForm] = useState({ name: "", telegram: "", message: "" });
  const [isSending, setIsSending] = useState(false);

  const socials = [
    { href: "https://www.facebook.com/share/1Fghx7gEcY/", icon: FaFacebook, label: "Facebook" },
    { href: "https://github.com/HongTongHea", icon: FaGithub, label: "GitHub" },
    { href: "https://t.me/Tonghear", icon: FaTelegram, label: "Telegram" },
    { href: "https://www.behance.net/tonghearhong1", icon: FaBehance, label: "Behance" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.telegram || !form.message) {
      alert("Please fill all fields");
      return;
    }

    setIsSending(true);

    const text = `👋Hello Tong Hea!

Name: ${form.name}
Telegram: ${form.telegram}

Message:
${form.message}`;

    const telegramUrl = `https://t.me/Tonghear?text=${encodeURIComponent(text)}`;
    window.open(telegramUrl, "_blank");

    setTimeout(() => setIsSending(false), 1000);
  };

  const inputClasses = `w-full px-4 py-3 rounded-xl border outline-none transition-colors duration-200 ${darkMode
    ? "bg-gray-800/60 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-400 focus:bg-gray-800"
    : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white"
    } focus:ring-2 ${darkMode ? "focus:ring-indigo-400/20" : "focus:ring-indigo-500/10"}`;

  const labelClasses = `block mb-2 text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`;


  function SectionHeading({ darkMode, eyebrow, title, subtitle, action }) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-5 mb-10">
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
    <section id="contact" className="relative overflow-hidden py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <SectionHeading
            darkMode={darkMode}
            eyebrow=" Get in touch"
            title="Let's Work Together"
          />
        </div>


        {/* Social links */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${darkMode
                ? "border-gray-700 text-gray-300 hover:text-white hover:border-indigo-400 hover:bg-gray-800"
                : "border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-300 hover:bg-white hover:shadow-sm"
                }`}
            >
              <Icon size={16} aria-label={label} />
              <span>{label}</span>
            </a>
          ))}
        </div>

        {/* Form card */}
        <div
          className={`rounded-2xl border p-6 sm:p-10 ${darkMode ? "bg-gray-800/40 border-gray-700" : "bg-white border-gray-100 shadow-sm"
            }`}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClasses}>Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClasses}
                />
              </div>

              <div>
                <label className={labelClasses}>Telegram</label>
                <input
                  type="text"
                  required
                  placeholder="@username"
                  value={form.telegram}
                  onChange={(e) => setForm({ ...form, telegram: e.target.value })}
                  className={inputClasses}
                />
              </div>
            </div>

            <div>
              <label className={labelClasses}>Message</label>
              <textarea
                rows={5}
                required
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClasses} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all duration-200 ${isSending
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg hover:shadow-indigo-600/20 active:scale-[0.99]"
                }`}
            >
              <FaPaperPlane size={14} className={isSending ? "" : "-rotate-12"} />
              {isSending ? "Opening Telegram..." : "Send to Telegram"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className={`text-sm ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
            &copy; {new Date().getFullYear()} Hong Tong Hea. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}