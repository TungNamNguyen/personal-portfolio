import { useEffect, useRef, useState } from "react";
import { Download, LoaderCircle, Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { NAV_ITEMS, SITE } from "../constants";
import { useResumeDownload } from "../resumeDownload";
import { useLang } from "../i18n";

const linkClass =
  "rounded-sm transition-colors hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

/** Highlights whichever section currently occupies the top of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = ["home", ...NAV_ITEMS.map((item) => item.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const topId = visible[0].target.id;
          setActive(topId === "home" ? "" : topId);
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useActiveSection();
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();
  const { filename, preparing, onResumeClick } = useResumeDownload(SITE.resumeUrl);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape to close, and return focus to the button that opened the menu.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        toggleButtonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !menuRef.current?.contains(target) &&
        !toggleButtonRef.current?.contains(target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-slate-50/85 dark:bg-slate-900/85 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] gap-3 sm:gap-4 px-4 sm:px-6 py-3">
        <a
          href="#home"
          className={`xl:col-start-1 xl:justify-self-start font-sans font-semibold text-lg tracking-tight whitespace-nowrap text-slate-900 dark:text-white shrink-0 ${linkClass}`}
        >
          {SITE.name}
        </a>

        <nav className="xl:col-start-2 hidden lg:flex items-center lg:gap-4 xl:gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "true" : undefined}
              className={`whitespace-nowrap ${linkClass} ${
                activeSection === item.id
                  ? "text-blue-600 dark:text-blue-400 font-semibold"
                  : ""
              }`}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="xl:col-start-3 xl:justify-self-end flex items-center gap-2 shrink-0">
          <LanguageToggle />
          <ThemeToggle />

          {SITE.resumeUrl && (
            <a
              href={SITE.resumeUrl}
              download={filename}
              type="application/pdf"
              onClick={onResumeClick}
              aria-busy={preparing}
              aria-label={preparing ? ui.preparingResume : ui.downloadResume}
              className={`hidden sm:inline-flex h-9 sm:h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white dark:focus-visible:ring-offset-slate-900 ${
                preparing ? "cursor-wait" : ""
              }`}
            >
              {preparing ? (
                <LoaderCircle size={14} aria-hidden="true" className="animate-spin" />
              ) : (
                <Download size={14} aria-hidden="true" />
              )}
              <span>{ui.resume}</span>
            </a>
          )}

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="lg:hidden flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-2xs transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white dark:focus-visible:ring-offset-slate-900"
            aria-label={isMobileMenuOpen ? ui.closeMenu : ui.openMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav"
            ref={menuRef}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : undefined}
            className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto bg-slate-50/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800"
          >
            <nav className="flex flex-col px-4 sm:px-6 py-4 space-y-3 text-sm font-medium text-slate-600 dark:text-slate-300">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  aria-current={activeSection === item.id ? "true" : undefined}
                  className={`py-1 ${linkClass} ${
                    activeSection === item.id
                      ? "text-blue-600 dark:text-blue-400 font-semibold"
                      : ""
                  }`}
                >
                  {t(item.label)}
                </a>
              ))}

              {SITE.resumeUrl && (
                <a
                  href={SITE.resumeUrl}
                  download={filename}
                  type="application/pdf"
                  onClick={(e) => {
                    closeMenu();
                    void onResumeClick(e);
                  }}
                  aria-busy={preparing}
                  className="sm:hidden inline-flex items-center justify-center gap-2 mt-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  {preparing ? (
                    <LoaderCircle size={15} aria-hidden="true" className="animate-spin" />
                  ) : (
                    <Download size={15} aria-hidden="true" />
                  )}
                  <span>{ui.downloadResume}</span>
                </a>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
