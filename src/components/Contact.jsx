import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import {
  Send,
  Mail,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROFILE } from "../data/portfolioData";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

const Contact = () => {
  const mountedAtRef = useRef(Date.now());
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    companyWebsite: "", // Honeypot trap field
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    type: null, // 'submitting' | 'success' | 'error'
    text: "",
    showMailtoFallback: false,
  });

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const contactValue = formData.contact.trim();
    if (!EMAIL_REGEX.test(contactValue) && !PHONE_REGEX.test(contactValue)) {
      nextErrors.contact = "Please enter a valid email address or phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type === "error") {
      setStatus({ type: null, text: "", showMailtoFallback: false });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Spam protection: honeypot filled -> silently ignore
    if (formData.companyWebsite.trim() !== "") {
      setStatus({
        type: "success",
        text: "Thanks! I'll reach out to you soon.",
        showMailtoFallback: false,
      });
      return;
    }

    // Spam protection: reject instant automated submits (< 2s after mount)
    if (Date.now() - mountedAtRef.current < 2000) {
      setStatus({
        type: "error",
        text: "Please wait a moment before submitting the form.",
        showMailtoFallback: false,
      });
      return;
    }

    // Spam protection: client cooldown between sends
    if (Date.now() < cooldownUntil) {
      const waitSec = Math.ceil((cooldownUntil - Date.now()) / 1000);
      setStatus({
        type: "error",
        text: `Please wait ${waitSec}s before sending again.`,
        showMailtoFallback: false,
      });
      return;
    }

    if (!validate()) {
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields before submitting.",
        showMailtoFallback: false,
      });
      return;
    }

    setStatus({ type: "submitting", text: "", showMailtoFallback: false });

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus({
        type: "error",
        text: "Contact service is not configured in this preview environment. You can email me directly below.",
        showMailtoFallback: true,
      });
      return;
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name.trim(),
          contact: formData.contact.trim(),
        },
        EMAILJS_PUBLIC_KEY
      );

      setCooldownUntil(Date.now() + 30000);
      setFormData({
        name: "",
        contact: "",
        companyWebsite: "",
      });
      setStatus({
        type: "success",
        text: "Thanks! Your contact details were sent. I will get back to you soon.",
        showMailtoFallback: false,
      });
    } catch {
      setStatus({
        type: "error",
        text: "Unable to send right now. Please try again or email me directly.",
        showMailtoFallback: true,
      });
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nContact: ${formData.contact}`
  )}`;

  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-2xl mx-auto">
        <SectionHeader
          eyebrow="// Get in Touch"
          title="Contact"
          accentWord="Me"
          subtitle="Leave your name and email or phone number, and I will get back to you soon."
        />

        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-card glow-border rounded-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden"
        >
          {/* Direct Email & Location Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-7 border-b border-white/10">
            <div className="flex items-center gap-2.5 text-sm text-slate-200 min-w-0">
              <Mail className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-xs sm:text-sm hover:text-purple-300 transition-colors truncate"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-300 transition-colors shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot field hidden from human users */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="companyWebsite">Company Website</label>
              <input
                id="companyWebsite"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.companyWebsite}
                onChange={handleChange}
              />
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                placeholder="Your name"
                className="w-full rounded-xl bg-[#07070d] border border-white/15 focus:border-purple-400 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none"
              />
              {errors.name && (
                <p id="name-error" className="mt-1.5 text-xs text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-info"
                className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
              >
                Email or Phone
              </label>
              <input
                id="contact-info"
                name="contact"
                type="text"
                autoComplete="email"
                required
                value={formData.contact}
                onChange={handleChange}
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={errors.contact ? "contact-error" : undefined}
                placeholder="you@company.com or +91-..."
                className="w-full rounded-xl bg-[#07070d] border border-white/15 focus:border-purple-400 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none"
              />
              {errors.contact && (
                <p id="contact-error" className="mt-1.5 text-xs text-rose-400">
                  {errors.contact}
                </p>
              )}
            </div>

            {/* Status Feedback */}
            {status.type && status.type !== "submitting" && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl px-4 py-3 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 border ${
                  status.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-200"
                    : "bg-rose-500/10 border-rose-500/35 text-rose-200"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{status.text}</span>
                </div>

                {status.showMailtoFallback && (
                  <a
                    href={mailtoHref}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    Email Directly
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === "submitting"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 border border-purple-400/40 disabled:opacity-60 neon-pulse transition-all"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {status.type === "submitting" ? "Sending..." : "Send"}
            </button>
          </form>

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[1.5px] accent-hairline"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
