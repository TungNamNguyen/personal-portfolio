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
    en: "Building reliable data foundations from source systems and analytics models to executive BI.",
    vi: "Xây dựng nền tảng dữ liệu tin cậy từ hệ thống nguồn, mô hình phân tích đến báo cáo BI."
  },
  aboutParagraph1: {
    en: "I hold a Bachelor of Computer Science (Major in Data Science, High Distinction) from Swinburne University of Technology, supported by the Swinburne International Excellence Scholarship. Across roles in Melbourne and Hanoi, I have worked on centralizing operational data, transforming multi-source lakehouses, and automating reporting workflows.",
    vi: "Tôi tốt nghiệp Cử nhân Khoa học Máy tính chuyên ngành Khoa học Dữ liệu (loại High Distinction) tại Swinburne University of Technology với học bổng Swinburne International Excellence. Qua các vị trí tại Melbourne và Hà Nội, tôi tập trung chuẩn hóa dữ liệu vận hành, xây dựng tầng biến đổi lakehouse và tự động hóa quy trình báo cáo."
  },
  aboutParagraph2: {
    en: "Currently as a Business Intelligence Engineer at VPBank, I oversee data and reporting for SME lending — connecting credit quality, portfolio performance, and approval bottleneck analytics directly to business decisions.",
    vi: "Hiện đảm nhận vị trí Kỹ sư Business Intelligence tại VPBank, tôi phụ trách dữ liệu và báo cáo cho mảng cho vay SME — kết nối chất lượng tín dụng, hiệu quả danh mục và phân tích điểm nghẽn phê duyệt trực tiếp tới quyết định kinh doanh."
  },
  pillarEngineeringTitle: { en: "Data Engineering", vi: "Kỹ thuật dữ liệu" },
  pillarEngineeringDesc: {
    en: "Designing automated ETL/ELT pipelines and containerized data stacks with Airflow, dlt, Spark, and NiFi.",
    vi: "Thiết kế pipeline ETL/ELT tự động và hạ tầng dữ liệu đóng gói với Airflow, dlt, Spark và NiFi."
  },
  pillarModelingTitle: { en: "Warehousing & Modeling", vi: "Kho dữ liệu & Mô hình hóa" },
  pillarModelingDesc: {
    en: "Structuring Medallion schemas and validated analytics models in ClickHouse, Redshift, Fabric, and DuckDB using dbt and SQL.",
    vi: "Tổ chức dữ liệu chuẩn Medallion và mô hình phân tích kiểm định trên ClickHouse, Redshift, Fabric và DuckDB với dbt và SQL."
  },
  pillarBiTitle: { en: "BI & Visualization", vi: "BI & Trực quan hóa" },
  pillarBiDesc: {
    en: "Turning complex datasets into clear executive dashboards and self-serve metrics across Power BI, Tableau, and Superset.",
    vi: "Chuyển hóa dữ liệu phức tạp thành dashboard điều hành trực quan trên Power BI, Tableau và Superset."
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
