"use client";

import { useState } from "react";
import Link from "next/link";
import FormMascot from "@/components/mascot/FormMascot";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot anti-spam field
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!privacyAccepted) {
      setStatus("error");
      setErrorMessage("Please accept the privacy policy to send your message.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const formattedMessage = formData.subject.trim()
      ? `Subject: ${formData.subject.trim()}\n\n${formData.message.trim()}`
      : formData.message.trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formattedMessage,
          privacyAccepted,
          website: formData.website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Failed to send email. Please try again later.");
        return;
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
      setPrivacyAccepted(false);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Mascot positioned in the background (z-0) */}
      <FormMascot delay={600} duration={3500} />

      {/* High-contrast container: Yellow in Dark, Purple in Light */}
      <div className="relative z-10 w-full max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl border-2 border-current bg-yellow-300 text-[#13032b] light:bg-[#13032b] light:text-yellow-300 shadow-xl transition-colors duration-300">
        <h3 className="text-2xl font-black mb-6 tracking-tight">Send a message</h3>

        {status === "success" ? (
          <div className="p-8 rounded-xl bg-black/10 light:bg-white/10 border-2 border-current text-center space-y-3">
            <p className="text-2xl">🎉</p>
            <p className="text-lg font-bold">Message sent successfully!</p>
            <p className="text-xs sm:text-sm opacity-90 font-medium">
              Thanks for reaching out. I&apos;ll get back to you as soon as possible.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-4 px-5 py-2.5 text-xs font-bold underline hover:opacity-80 transition-opacity cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Hidden honeypot field to catch bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full p-3 rounded-xl border-2 border-current bg-black/5 light:bg-white/10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-current transition-all placeholder:opacity-75 placeholder:text-current"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full p-3 rounded-xl border-2 border-current bg-black/5 light:bg-white/10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-current transition-all placeholder:opacity-75 placeholder:text-current"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Collaboration inquiry / Project"
                className="w-full p-3 rounded-xl border-2 border-current bg-black/5 light:bg-white/10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-current transition-all placeholder:opacity-75 placeholder:text-current"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Message *
              </label>
              <textarea
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                className="w-full p-3 rounded-xl border-2 border-current bg-black/5 light:bg-white/10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-current resize-none transition-all placeholder:opacity-75 placeholder:text-current"
              ></textarea>
            </div>

            {/* Privacy consent checkbox */}
            <div className="pt-1">
              <label className="flex items-start gap-3 text-xs sm:text-sm font-medium leading-snug cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="privacyAccepted"
                  checked={privacyAccepted}
                  onChange={(e) => {
                    setPrivacyAccepted(e.target.checked);
                    if (status === "error") {
                      setStatus("idle");
                      setErrorMessage("");
                    }
                  }}
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-2 border-current accent-[#13032b] light:accent-yellow-300 cursor-pointer"
                />
                <span>
                  I have read and agree to the{" "}
                  <Link
                    href="/privacy"
                    className="font-bold underline hover:opacity-80 transition-opacity"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and consent to the processing of my personal data to reply to my inquiry. *
                </span>
              </label>
            </div>

            {status === "error" && errorMessage && (
              <div
                role="alert"
                className="p-3.5 rounded-xl border-2 border-current bg-black/10 light:bg-white/10 text-xs sm:text-sm font-bold"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-4 font-black bg-[#13032b] text-yellow-300 light:bg-yellow-300 light:text-[#13032b] border-2 border-current rounded-xl shadow-lg hover:opacity-90 active:scale-95 transition-all text-sm uppercase tracking-wider disabled:opacity-75 cursor-pointer"
            >
              {status === "loading" ? "Sending..." : "Send Message 🚀"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}