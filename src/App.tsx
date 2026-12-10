import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Recommendations from "./components/Recommendations";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Connect from "./components/Connect";
import Skills from "./components/Skills";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import { useLang } from "./i18n";

export default function App() {
  const { ui } = useLang();
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-canvas text-ink font-sans selection:bg-surface-strong selection:text-ink transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-primary focus:shadow-popover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        {ui.skipToContent}
      </a>
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-brand origin-left z-[60]"
          style={{ scaleX }}
        />
      )}
      <Header />
      <div className="bg-footer">
        <main
          id="main-content"
          className="relative z-10 overflow-hidden rounded-b-[32px] bg-canvas dark:border-b dark:border-white/10"
        >
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Recommendations />
          <Certifications />
          <Connect />
        </main>
        <Footer />
      </div>
      <BackToTop />
    </div>
  );
}
