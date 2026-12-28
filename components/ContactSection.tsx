"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactSection() {
  const [showForm, setShowForm] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [category, setCategory] = useState("Partnerships");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          organisation,
          category,
          message,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Unable to send your enquiry. Please check your details and try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message || "Thank you. Your enquiry has been received.",
      });
      setFullName("");
      setEmail("");
      setOrganisation("");
      setCategory("Partnerships");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#161D13] bg-[#0D120A] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-[680px]"
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D5DBD2]">
            LET&apos;S CONNECT
          </p>

          <h2 className="font-display text-[44px] font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-[56px] md:text-[68px]">
            <span className="block">Start a</span>
            <span className="block text-[#B8FF00]">conversation.</span>
          </h2>

          <p className="mt-6 text-[15px] leading-[1.7] text-[#9AA396] md:text-[16px]">
            For product enquiries, partnerships or a conversation about ADDEK.
          </p>

          {/* Email & Instagram Square Icon Cards */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className={`group flex h-28 w-28 flex-col items-center justify-center gap-3 rounded-[14px] border transition-all duration-150 ${
                showForm
                  ? "border-[#B8FF00] bg-[#151F10]"
                  : "border-[#263120] bg-[#10160D] hover:border-[#B8FF00]"
              }`}
            >
              <Mail className="h-5 w-5 text-[#B8FF00]" />
              <span className="text-[13px] font-medium text-white">Email</span>
            </button>

            <a
              href="https://www.linkedin.com/in/oyindamola-deji-agboola-engr-yinka"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-28 w-28 flex-col items-center justify-center gap-3 rounded-[14px] border border-[#263120] bg-[#10160D] transition-all duration-150 hover:border-[#B8FF00]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5 text-[#B8FF00]"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span className="text-[13px] font-medium text-white">
                Instagram
              </span>
            </a>
          </div>
        </motion.div>

        {/* Expandable Dark Enquiry Form when Email is clicked */}
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="mt-12 max-w-[680px] rounded-[16px] border border-[#222D1D] bg-[#0A0E08] p-6 md:p-8"
            noValidate
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[12px] font-medium text-[#D5DBD2]"
                >
                  Full name
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-[8px] border border-[#222D1D] bg-[#0F150C] px-4 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[12px] font-medium text-[#D5DBD2]"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-[8px] border border-[#222D1D] bg-[#0F150C] px-4 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="organisation"
                  className="block text-[12px] font-medium text-[#D5DBD2]"
                >
                  Organisation (optional)
                </label>
                <input
                  id="organisation"
                  type="text"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="Company or institution"
                  className="mt-2 w-full rounded-[8px] border border-[#222D1D] bg-[#0F150C] px-4 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="block text-[12px] font-medium text-[#D5DBD2]"
                >
                  Enquiry category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-[8px] border border-[#222D1D] bg-[#0F150C] px-4 py-3 text-[14px] text-white focus:border-[#B8FF00] focus:outline-none"
                >
                  <option value="Partnerships">Partnerships</option>
                  <option value="Technology & Research">
                    Technology &amp; Research
                  </option>
                  <option value="General Enquiries">General Enquiries</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="block text-[12px] font-medium text-[#D5DBD2]"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your enquiry..."
                className="mt-2 w-full rounded-[8px] border border-[#222D1D] bg-[#0F150C] px-4 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
              />
            </div>

            {status && (
              <div
                role="alert"
                className={`mt-5 flex items-start gap-3 rounded-[8px] border p-4 text-[13px] ${
                  status.type === "success"
                    ? "border-[#B8FF00]/40 bg-[#B8FF00]/10 text-[#B8FF00]"
                    : "border-red-500/40 bg-red-500/10 text-red-400"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <div className="mt-6">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-full bg-[#B8FF00] px-7 py-3 text-[14px] font-semibold text-[#0A0D08] transition-colors hover:bg-[#c8ff33] disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send message"}
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
