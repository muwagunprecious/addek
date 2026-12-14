"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";

const PATHWAYS = [
  {
    number: "01",
    title: "Partnerships",
    description:
      "For organisations, institutions and potential collaborators.",
  },
  {
    number: "02",
    title: "Technology & Research",
    description:
      "For engineers, researchers and people interested in African-language AI.",
  },
  {
    number: "03",
    title: "General Enquiries",
    description: "For questions about ADDEK and its development.",
  },
];

export default function ContactSection() {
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
    <section id="contact" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Headline & Pathways */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
              GET INVOLVED
            </p>
            <h2 className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#080A08] md:text-[48px]">
              Let&apos;s build a future that understands us.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#555B50]">
              Connect with ADDEK to collaborate, research, or follow our
              journey.
            </p>

            <div className="mt-6 overflow-hidden rounded-[12px] border border-[#E8EAE3] bg-[#080A08]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80"
                alt="ADDEK smart speaker hardware"
                loading="lazy"
                className="h-44 w-full object-cover opacity-90"
              />
            </div>

            <div className="mt-8 divide-y divide-[#E8EAE3] border-y border-[#E8EAE3]">
              {PATHWAYS.map((pathway) => (
                <div key={pathway.number} className="py-5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[13px] font-semibold text-[#555B50]">
                      {pathway.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8F000]" />
                    <h3 className="font-display text-[17px] font-semibold text-[#080A08]">
                      {pathway.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#555B50]">
                    {pathway.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-[12px] border border-[#E8EAE3] bg-[#F8F9F5] p-6 md:p-10"
              noValidate
            >
              {/* Honeypot field for spam protection */}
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

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[13px] font-medium text-[#080A08]"
                  >
                    Full name <span className="text-[#D64545]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-[6px] border border-[#D5D8CE] bg-white px-4 py-3 text-[15px] text-[#080A08] placeholder:text-[#A5AA9D] focus:border-[#080A08] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[13px] font-medium text-[#080A08]"
                  >
                    Email address <span className="text-[#D64545]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-[6px] border border-[#D5D8CE] bg-white px-4 py-3 text-[15px] text-[#080A08] placeholder:text-[#A5AA9D] focus:border-[#080A08] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="organisation"
                    className="block text-[13px] font-medium text-[#080A08]"
                  >
                    Organisation{" "}
                    <span className="text-[#747A6D]">(optional)</span>
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="Company or institution"
                    className="mt-2 w-full rounded-[6px] border border-[#D5D8CE] bg-white px-4 py-3 text-[15px] text-[#080A08] placeholder:text-[#A5AA9D] focus:border-[#080A08] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="category"
                    className="block text-[13px] font-medium text-[#080A08]"
                  >
                    Enquiry category <span className="text-[#D64545]">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-2 w-full rounded-[6px] border border-[#D5D8CE] bg-white px-4 py-3 text-[15px] text-[#080A08] focus:border-[#080A08] focus:outline-none"
                  >
                    <option value="Partnerships">Partnerships</option>
                    <option value="Technology & Research">
                      Technology &amp; Research
                    </option>
                    <option value="General Enquiries">General Enquiries</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="block text-[13px] font-medium text-[#080A08]"
                >
                  Message <span className="text-[#D64545]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your enquiry or collaboration interest..."
                  className="mt-2 w-full rounded-[6px] border border-[#D5D8CE] bg-white px-4 py-3 text-[15px] text-[#080A08] placeholder:text-[#A5AA9D] focus:border-[#080A08] focus:outline-none"
                />
              </div>

              {status && (
                <div
                  role="alert"
                  className={`mt-6 flex items-start gap-3 rounded-[6px] border p-4 text-[14px] ${
                    status.type === "success"
                      ? "border-[#3A8B43]/30 bg-[#3A8B43]/10 text-[#080A08]"
                      : "border-[#D64545]/30 bg-[#D64545]/10 text-[#D64545]"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3A8B43]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D64545]" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-8">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center rounded-[6px] bg-[#080A08] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#1C201B] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? "Sending..." : "Send Enquiry"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
