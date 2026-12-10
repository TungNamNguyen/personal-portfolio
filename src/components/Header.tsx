import { useEffect, useRef, useState } from "react";
import { Download, LoaderCircle, Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { NAV_ITEMS, SITE } from "../constants";
import { useResumeDownload } from "../resumeDownload";
import { useLang } from "../i18n";

const linkClass =
  "rounded-sm transition-colors hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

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
      className={`fixed top-0 inset-x-0 z-50 transition-[padding] duration-300 ${
        isScrolled || isMobileMenuOpen ? "px-3 pt-2.5 sm:px-6" : "px-0 pt-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? "max-w-6xl rounded-2xl border border-hairline bg-[#f4f4f4]/80 dark:bg-[#171717]/80 backdrop-blur-md shadow-card"
            : "max-w-7xl border border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] gap-3 sm:gap-4 px-4 sm:px-6 py-3">
        <a
          href="#home"
          className={`xl:col-start-1 xl:justify-self-start font-display font-normal text-xl tracking-[-0.015em] whitespace-nowrap text-ink shrink-0 rounded-sm transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas`}
        >
          {SITE.name}
        </a>

        <nav className="xl:col-start-2 hidden lg:flex items-center lg:gap-5 xl:gap-6 text-sm font-medium text-muted">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "true" : undefined}
              className={`relative whitespace-nowrap py-1 ${linkClass} ${
                activeSection === item.id
                  ? "text-brand font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-brand"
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
              className={`hidden sm:inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-hairline bg-surface px-2.5 text-sm font-medium text-ink shadow-card transition-all duration-150 hover:bg-surface-card hover:border-control-border active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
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
            className="lg:hidden flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-hairline bg-surface text-ink shadow-card transition-all duration-150 hover:bg-surface-card hover:border-control-border active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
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
            className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-hairline"
          >
            <nav className="flex flex-col px-4 sm:px-6 py-4 space-y-1 text-sm font-medium text-muted">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  aria-current={activeSection === item.id ? "true" : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    activeSection === item.id
                      ? "bg-brand-tint text-brand font-semibold"
                      : "hover:bg-surface-soft hover:text-ink"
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
                  className="sm:hidden inline-flex min-h-11 items-center justify-center gap-2 mt-3 rounded-xl bg-primary cal-btn-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-all hover:bg-primary-hover active:scale-[0.98]"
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
      </div>
    </header>
  );
}
