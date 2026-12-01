import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "vi";

/** A value that genuinely differs between the two languages. */
export type Localized = Record<Lang, string>;

/**
 * Content is written in either shape: a plain string when the text is the same
 * either way — names, brands, product names, figures — or a `Localized` pair
 * when it has to be translated. One type for both keeps proper nouns from being
 * padded out with a duplicated string, and TypeScript still refuses a pair that
 * is missing a language.
 */
export type Text = string | Localized;

export function resolve(value: Text, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}

/**
 * Interface strings — everything the page says in its own voice rather than
 * quoting from constants.tsx. Section names live here too, so the nav and the
 * headings that repeat them can never fall out of step.
 */
export const UI = {
  about: { en: "About", vi: "Giới thiệu" },
  aboutMe: { en: "About Me", vi: "Về tôi" },
  aboutSubtitle: {
    en: "Bridging data engineering and business intelligence to build reliable, scalable, and business-ready data solutions.",
    vi: "Kết nối kỹ thuật dữ liệu và business intelligence để xây dựng các giải pháp dữ liệu tin cậy, mở rộng linh hoạt và sẵn sàng phục vụ kinh doanh."
  },
  aboutParagraph1: {
    en: "My professional experience spans data engineering, analytics engineering, and business intelligence, with a focus on building reliable data foundations and transforming complex data into meaningful business insights.",
    vi: "Kinh nghiệm chuyên môn của tôi trải dài từ data engineering, analytics engineering đến business intelligence, tập trung vào việc xây dựng nền tảng dữ liệu tin cậy và chuyển hóa dữ liệu phức tạp thành insight kinh doanh giá trị."
  },
  aboutParagraph2: {
    en: "I work across the data lifecycle — from integrating data across source systems and developing data pipelines to designing analytical models and delivering BI solutions. I'm particularly interested in building well-structured, scalable data systems that make information more reliable, accessible, and useful for business decision-making.",
    vi: "Tôi làm việc xuyên suốt vòng đời dữ liệu — từ tích hợp dữ liệu từ nhiều hệ thống nguồn, phát triển data pipeline đến thiết kế mô hình phân tích và triển khai giải pháp BI. Tôi đặc biệt quan tâm đến việc xây dựng các hệ thống dữ liệu có cấu trúc chặt chẽ, dễ mở rộng để thông tin trở nên tin cậy, dễ tiếp cận và hữu ích hơn cho quyết định kinh doanh."
  },
  pillarEngineeringTitle: { en: "Data Engineering", vi: "Kỹ thuật dữ liệu" },
  pillarEngineeringDesc: {
    en: "Automated ETL/ELT pipelines, multi-source integration, and data workflows with Airflow, Spark, dlt, and NiFi.",
    vi: "Pipeline ETL/ELT tự động, tích hợp đa nguồn và luồng xử lý dữ liệu với Airflow, Spark, dlt và NiFi."
  },
  pillarModelingTitle: { en: "Warehousing & Modeling", vi: "Kho dữ liệu & Mô hình hóa" },
  pillarModelingDesc: {
    en: "Data warehouse and lakehouse architectures, processing layers, and analytics models with SQL, dbt, ClickHouse, Redshift, Fabric, and DuckDB.",
    vi: "Kiến trúc data warehouse và lakehouse, các tầng xử lý và mô hình phân tích với SQL, dbt, ClickHouse, Redshift, Fabric và DuckDB."
  },
  pillarBiTitle: { en: "BI & Visualization", vi: "BI & Trực quan hóa" },
  pillarBiDesc: {
    en: "Business reporting, executive dashboards, and self-serve analytics with Power BI, Tableau, and Superset.",
    vi: "Báo cáo nghiệp vụ, dashboard điều hành và phân tích tự phục vụ với Power BI, Tableau và Superset."
  },
  skills: { en: "Skills", vi: "Kỹ năng" },
  technicalSkills: { en: "Technical Skills", vi: "Kỹ năng chuyên môn" },
  experience: { en: "Experience", vi: "Kinh nghiệm" },
  education: { en: "Education", vi: "Học vấn" },
  experienceAndEducation: { en: "Experience & Education", vi: "Kinh nghiệm & Học vấn" },
  projects: { en: "Projects", vi: "Dự án" },
  featuredProjects: { en: "Featured Projects", vi: "Dự án nổi bật" },
  recommendations: { en: "Recommendations", vi: "Nhận xét" },
  certifications: { en: "Certifications", vi: "Chứng chỉ" },
  contact: { en: "Contact", vi: "Liên hệ" },
  getInTouch: { en: "Get In Touch", vi: "Liên hệ" },
  heroGreeting: { en: "Hi, I'm ", vi: "Xin chào, tôi là " },
  viewMyWork: { en: "View My Work", vi: "Xem dự án" },
  resume: { en: "Resume", vi: "CV" },
  downloadResume: { en: "Download Resume", vi: "Tải CV" },
  copyEmail: { en: "Copy email", vi: "Sao chép email" },
  copied: { en: "Copied", vi: "Đã chép" },
  skipToContent: { en: "Skip to main content", vi: "Chuyển tới nội dung chính" },
  /**
   * Shown on the résumé button while its chunk is in flight. The label itself
   * does not change — only the icon does — so this is the accessible name for
   * that moment rather than something a sighted reader sees.
   */
  preparingResume: { en: "Preparing resume", vi: "Đang chuẩn bị CV" },
  current: { en: "Current", vi: "Hiện tại" },
  /** Joins a person to their employer: "General Manager at Prompcorp". */
  at: { en: "at", vi: "tại" },
  /** Prefixes a link's target in an accessible name: "Open AeroStream". */
  open: { en: "Open", vi: "Mở" },
  /** The chip the project grid opens on — a picked subset, not everything. */
  featured: { en: "Featured", vi: "Nổi bật" },
  allProjects: { en: "All", vi: "Tất cả" },
  viewAllProjects: { en: "View All Projects", vi: "Xem tất cả dự án" },
  viewCode: { en: "Code", vi: "Mã nguồn" },
  viewDashboard: { en: "Dashboard", vi: "Dashboard" },
  verify: { en: "Verify", vi: "Xác thực" },
  filterProjects: { en: "Filter projects by category", vi: "Lọc dự án theo nhóm" },
  experienceSubtitle: {
    en: "My journey across data engineering and business intelligence, alongside my academic foundation.",
    vi: "Hành trình làm việc trong lĩnh vực kỹ thuật dữ liệu và Business Intelligence cùng nền tảng học vấn."
  },
  projectsSubtitle: {
    en: "A selection of data engineering, business intelligence, and machine learning projects.",
    vi: "Tuyển chọn các dự án về kỹ thuật dữ liệu, Business Intelligence và học máy."
  },
  skillsSubtitle: {
    en: "Languages, data pipelines, BI platforms, and infrastructure I work with.",
    vi: "Ngôn ngữ, công cụ xử lý dữ liệu, nền tảng BI và hạ tầng tôi sử dụng."
  },
  recommendationsSubtitle: {
    en: "Perspectives from leaders and colleagues I have collaborated with.",
    vi: "Đánh giá từ quản lý và đồng nghiệp từng làm việc trực tiếp cùng tôi."
  },
  certificationsSubtitle: {
    en: "Verified credentials in data engineering, SQL, and Python.",
    vi: "Các chứng chỉ đã được xác thực về kỹ thuật dữ liệu, SQL và Python."
  },
  /**
   * Flags the recommendation as a translation in the view where it is one.
   * Empty in English, which is the language it was written in.
   */
  translatedQuote: { en: "", vi: "Dịch từ nguyên văn tiếng Anh trên LinkedIn" },
  backToTop: { en: "Back to top", vi: "Lên đầu trang" },
  darkMode: { en: "Dark mode", vi: "Chế độ tối" },
  openMenu: { en: "Open menu", vi: "Mở menu" },
  closeMenu: { en: "Close menu", vi: "Đóng menu" },
  language: { en: "Language", vi: "Ngôn ngữ" },
  connectBody: {
    en: "I'm always open to connecting with fellow data professionals, discussing interesting projects, and exploring new opportunities. Feel free to reach out!",
    vi: "Tôi luôn sẵn lòng kết nối với các đồng nghiệp trong ngành dữ liệu, trao đổi về những dự án thú vị và khám phá các cơ hội hợp tác mới. Đừng ngần ngại liên hệ!"
  },
  email: { en: "Email", vi: "Email" },
  locationLabel: { en: "Location", vi: "Địa điểm" },
  profilesLabel: { en: "Profiles", vi: "Hồ sơ trực tuyến" },
  sendAMessage: { en: "Send a Message", vi: "Gửi tin nhắn" },
  nameLabel: { en: "Name", vi: "Họ tên" },
  namePlaceholder: { en: "Your full name", vi: "Nhập họ tên của bạn" },
  emailPlaceholder: { en: "your.email@example.com", vi: "email@example.com" },
  subjectLabel: { en: "Subject", vi: "Tiêu đề" },
  subjectPlaceholder: { en: "What's this about?", vi: "Bạn muốn trao đổi về chủ đề gì?" },
  messageLabel: { en: "Message", vi: "Nội dung" },
  messagePlaceholder: { en: "Tell me more about your project or inquiry...", vi: "Chia sẻ thêm về dự án hoặc nội dung bạn muốn trao đổi..." },
  sendMessage: { en: "Send Message", vi: "Gửi tin nhắn" },
  messagePrepared: {
    en: "Your email app has been opened with the message ready to send. You can also write directly to ",
    vi: "Ứng dụng email đã được mở với nội dung soạn sẵn. Bạn cũng có thể gửi trực tiếp tới "
  },
  quickLinks: { en: "Quick Links", vi: "Liên kết nhanh" },
  resources: { en: "Resources", vi: "Tài nguyên" },
  allRightsReserved: { en: "All rights reserved.", vi: "Bảo lưu mọi quyền." },
  sourceOnGithub: { en: "Source on GitHub", vi: "Mã nguồn trên GitHub" }
} satisfies Record<string, Localized>;

type UiKey = keyof typeof UI;

type LanguageValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Resolves a content value to the active language. */
  t: (value: Text) => string;
  /** Interface strings, already resolved. */
  ui: Record<UiKey, string>;
};

const STORAGE_KEY = "lang";

/**
 * A stored choice always wins. Failing that the browser decides, so a Vietnamese
 * visitor lands on Vietnamese without having to find the switch — and everyone
 * else lands on English, which is what the resume and the OG tags are written in.
 */
function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "vi") return stored;
  } catch {
    /* localStorage unavailable (private mode) — fall through to the browser. */
  }
  return navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setStoredLang] = useState<Lang>(getInitialLang);

  // Keeps the document's own language in step with what is on screen, so screen
  // readers pick the right voice and browsers stop offering to translate a page
  // that is already in the reader's language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageValue>(() => {
    const setLang = (next: Lang) => {
      setStoredLang(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* The choice simply will not survive a reload. */
      }
    };

    const ui = Object.fromEntries(
      Object.entries(UI).map(([key, pair]) => [key, pair[lang]])
    ) as Record<UiKey, string>;

    return { lang, setLang, t: (text: Text) => resolve(text, lang), ui };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLang must be used inside <LanguageProvider>");
  return value;
}
