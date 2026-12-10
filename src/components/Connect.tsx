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

const infoCardClass =
  "rounded-2xl border border-hairline bg-surface-card p-5 sm:p-6 cal-card-hover";

const formCardClass =
  "rounded-2xl border border-hairline bg-surface p-5 sm:p-6 shadow-card";

const inputClass =
  "w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-soft transition-colors hover:border-control-border focus:border-ink focus:bg-surface focus:outline-none focus:ring-2 focus:ring-ink/10";

const profilePillClass =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border border-hairline bg-surface px-2.5 py-1.5 text-xs font-medium text-ink whitespace-nowrap shadow-card transition-all duration-150 hover:-translate-y-[1px] hover:border-control-border hover:bg-surface-soft hover:shadow-card-hover active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand";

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
      className="py-14 sm:py-20 lg:py-24 px-4 bg-canvas"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.connectBody}>{ui.getInTouch}</SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-4">
            {SITE.email && (
              <div className={`${infoCardClass} flex-1 flex items-center justify-between gap-2.5 sm:gap-3`}>
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-tint text-brand">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-normal tracking-[-0.01em] text-ink mb-0.5">
                      {ui.email}
                    </h3>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-[13px] sm:text-sm text-muted hover:text-brand hover:underline underline-offset-4 break-words transition-colors"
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
                  className={`inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card ${
                    copied
                      ? "border-success/30 bg-success-tint text-success"
                      : "border-hairline bg-surface text-muted shadow-card hover:border-control-border hover:text-ink"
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

            <div className={`${infoCardClass} flex-1 flex items-center gap-4`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-success/15 bg-success-tint text-success">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-normal tracking-[-0.01em] text-ink mb-0.5">
                  {ui.locationLabel}
                </h3>
                <p className="text-sm text-muted">
                  {t(SITE.location)}
                </p>
              </div>
            </div>

            {profiles.length > 0 && (
              <div className={`${infoCardClass} flex-1 flex items-center gap-4`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-violet/15 bg-violet-tint text-violet">
                  <Globe size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-normal tracking-[-0.01em] text-ink mb-2.5">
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
            <div className={`${formCardClass} h-full sm:p-8 flex flex-col justify-between`}>
              <h3 className="font-display text-lg sm:text-xl font-normal tracking-[-0.01em] text-ink mb-6">
                {ui.sendAMessage}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-ink"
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
                      className="block text-sm font-medium text-ink"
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
                    className="block text-sm font-medium text-ink"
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
                    className="block text-sm font-medium text-ink"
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
                    className="flex items-start gap-2.5 rounded-lg border border-success/25 bg-success-tint px-4 py-3 text-sm text-success"
                  >
                    <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                    <p>
                      {ui.messagePrepared}
                      <a
                        href={`mailto:${SITE.email}`}
                        className="font-medium underline hover:opacity-80"
                      >
                        {SITE.email}
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary cal-btn-primary px-6 py-3 text-sm font-semibold text-on-primary transition-all duration-150 hover:-translate-y-[1px] hover:bg-primary-hover hover:shadow-card-hover active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
