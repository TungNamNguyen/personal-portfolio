import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, CheckCircle2, Copy, Globe, Mail, MapPin, Send } from "lucide-react";
import SiGithub from "~icons/simple-icons/github";
import FaLinkedin from "~icons/simple-icons/linkedin";
import SiTableau from "~icons/simple-icons/tableau";
import SectionHeading from "./SectionHeading";
import { SITE } from "../constants";
import { useLang } from "../i18n";

const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-none";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:bg-slate-900";

const profilePillClass =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-blue-950/60 dark:hover:text-blue-300";

export default function Connect() {
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    if (!SITE.email) return;
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
    } catch {
      /* Clipboard blocked — fallback stays the direct mailto link. */
    }
  };

  const profiles = [
    {
      label: "LinkedIn",
      href: SITE.linkedin,
      icon: <FaLinkedin width={14} height={14} aria-hidden="true" />
    },
    {
      label: "GitHub",
      href: SITE.github,
      icon: <SiGithub width={14} height={14} aria-hidden="true" />
    },
    {
      label: "Tableau",
      href: SITE.tableau,
      icon: <SiTableau width={14} height={14} aria-hidden="true" />
    }
  ].filter((item) => item.href);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!SITE.email) return;

    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `From: ${formData.name.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`
    );

    const link = document.createElement("a");
    link.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    link.click();

    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <motion.section
      id="contact"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
      className="py-20 sm:py-24 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.connectBody}>{ui.getInTouch}</SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-4">
            {SITE.email && (
              <div className={`${cardClass} flex-1 flex items-center justify-between gap-3`}>
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-0.5">
                      {ui.email}
                    </h3>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-sm text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 break-all transition-colors"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? ui.copied : ui.copyEmail}
                  title={copied ? ui.copied : ui.copyEmail}
                  className={`inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    copied
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>{ui.copied}</span>
                    </>
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

            <div className={`${cardClass} flex-1 flex items-center gap-4`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-0.5">
                  {ui.locationLabel}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t(SITE.location)}
                </p>
              </div>
            </div>

            {profiles.length > 0 && (
              <div className={`${cardClass} flex-1 flex items-center gap-4`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  <Globe size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2.5">
                    {ui.profilesLabel}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {profiles.map(({ label, href, icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className={profilePillClass}
                      >
                        {icon}
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className={`${cardClass} h-full sm:p-8 flex flex-col justify-between`}>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-6">
                {ui.sendAMessage}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      {ui.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={ui.namePlaceholder}
                      required
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      {ui.email}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={ui.emailPlaceholder}
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    {ui.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={ui.subjectPlaceholder}
                    required
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    {ui.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={ui.messagePlaceholder}
                    rows={5}
                    required
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                  >
                    <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                    <p>
                      {ui.messagePrepared}
                      <a
                        href={`mailto:${SITE.email}`}
                        className="font-medium underline hover:text-emerald-900 dark:hover:text-emerald-200"
                      >
                        {SITE.email}
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800"
                >
                  <Send size={16} aria-hidden="true" />
                  {ui.sendMessage}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
