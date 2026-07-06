import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BarChart3,
  BrainCircuit,
  ChevronRight,
  Database,
  ExternalLink,
  FileText,
  Filter,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";

const asset = (name) => `/assets/${name}`;

const copy = {
  zh: {
    nav: ["首页", "关于", "项目", "作品", "荣誉", "联系"],
    locale: "EN",
    heroKicker: "Portfolio 2026",
    name: "许哲昊",
    englishName: "Nicolas Xu",
    headline: "生物统计背景的 AI 数据分析师",
    subtitle:
      "专注营养健康、人群队列研究、知识图谱与智能健康算法，把科研数据转化为可验证、可部署、可传播的健康洞察。",
    primaryCta: "查看项目",
    secondaryCta: "联系我",
    heroNote: "中英双语个人网站 · 资料可持续补充",
    role: "AI Data Analyst",
    location: "Shanghai, China",
    sectionAbout: "关于我",
    aboutTitle: "以统计学为底层方法，连接健康研究、数据工程与 AI 应用。",
    aboutBody:
      "我毕业于广东医科大学统计学专业，方向为生物统计学。过往工作集中在人群队列数据、营养健康研究、医学统计、知识图谱和智能健康算法。我的优势在于同时理解研究问题、数据结构和可视化表达，能把复杂材料整理成可供研发、汇报和公众传播使用的内容。",
    education: "教育背景",
    educationBody: "广东医科大学 · 统计学（生物统计学方向）",
    focus: "研究与工作方向",
    focusItems: ["营养健康与人群队列", "知识图谱与健康大模型", "智能情绪算法", "临床试验统计分析"],
    metricsTitle: "核心素材亮点",
    metricsNote: "涉及内部数据的截图已按公开展示口径处理。",
    projectsTitle: "精选项目",
    projectsIntro:
      "项目部分按能力线整理：队列研究、AI 知识基础设施、情绪算法、SAS 临床数据分析。",
    galleryTitle: "展示作品",
    galleryIntro:
      "这里先放经过筛选和脱敏处理的汇报页、海报和证书素材。后续照片可以继续追加到这个作品集。",
    all: "全部",
    awardsTitle: "奖项与证书",
    awardsIntro: "将竞赛证书和统计建模案例一起展示，突出专业能力的证据链。",
    skillsTitle: "技能能力",
    contactTitle: "联系我",
    contactBody:
      "如果你希望了解我的项目、网站版本或后续补充素材，可以通过邮箱联系我。",
    emailLabel: "发送邮件",
    privacyLabel: "展示口径",
    close: "关闭",
    openImage: "查看大图",
    sanitized: "脱敏展示",
    publicAsset: "公开展示",
  },
  en: {
    nav: ["Home", "About", "Projects", "Work", "Awards", "Contact"],
    locale: "中文",
    heroKicker: "Portfolio 2026",
    name: "Nicolas Xu",
    englishName: "Xu Zhehao",
    headline: "AI Data Analyst with a biostatistics background",
    subtitle:
      "Focused on nutrition, population health cohorts, knowledge graphs, and intelligent health algorithms, turning research data into evidence-backed and deployable health insights.",
    primaryCta: "View Projects",
    secondaryCta: "Contact",
    heroNote: "Bilingual personal website · ready for more assets",
    role: "AI Data Analyst",
    location: "Shanghai, China",
    sectionAbout: "About",
    aboutTitle:
      "Using statistics as the foundation to connect health research, data engineering, and AI applications.",
    aboutBody:
      "I studied Statistics with a biostatistics focus at Guangdong Medical University. My work spans population cohort data, nutrition and health research, medical statistics, knowledge graphs, and intelligent health algorithms. I bridge research questions, data structures, and visual storytelling so complex work can become usable for R&D, reporting, and public-facing communication.",
    education: "Education",
    educationBody: "Guangdong Medical University · Statistics, Biostatistics Track",
    focus: "Focus Areas",
    focusItems: ["Nutrition and population cohorts", "Knowledge graphs and health AI", "Affective computing", "Clinical trial statistics"],
    metricsTitle: "Portfolio Signals",
    metricsNote: "Internal data-heavy visuals are sanitized for public display.",
    projectsTitle: "Featured Projects",
    projectsIntro:
      "Projects are organized by capability: cohort research, AI knowledge infrastructure, emotion algorithms, and SAS clinical data analysis.",
    galleryTitle: "Presentation Work",
    galleryIntro:
      "Selected decks, posters, and certificates are prepared for public display. More photos can be added to this collection later.",
    all: "All",
    awardsTitle: "Awards & Certificates",
    awardsIntro:
      "Awards are paired with the technical case behind them to show the evidence chain for statistical modeling ability.",
    skillsTitle: "Skills",
    contactTitle: "Contact",
    contactBody:
      "For project details, website iterations, or additional materials, reach me by email.",
    emailLabel: "Email Me",
    privacyLabel: "Display Mode",
    close: "Close",
    openImage: "Open image",
    sanitized: "Sanitized",
    publicAsset: "Public",
  },
};

const metrics = [
  {
    value: "10,010",
    zh: "队列样本",
    en: "cohort samples",
  },
  {
    value: "99,999+",
    zh: "知识关系与实体规模",
    en: "knowledge entities and relations",
  },
  {
    value: "70%+",
    zh: "情绪算法验证准确率",
    en: "emotion model validation accuracy",
  },
  {
    value: "1st",
    zh: "SAS 数据分析大赛全国一等奖",
    en: "national SAS analytics award",
  },
];

const projects = [
  {
    id: "cohort",
    icon: BarChart3,
    image: asset("abo-cohort-cover.jpg"),
    gallery: [
      asset("abo-cohort-cover.jpg"),
      asset("abo-data-cleaning-workflow.jpg"),
      asset("eastern-diet-poster-structure.jpg"),
    ],
    zh: {
      title: "ABO / 美好生活队列研究",
      label: "Population Cohort",
      summary:
        "围绕大型人群队列研究，参与队列数据清洗、描述性统计、行为趋势分析、变量编码和研究结果可视化，并将部分队列产出转化为科学传播海报。",
      outcome:
        "可展示封面、研究框架、数据清洗流程、变量处理逻辑和东方膳食模式海报；涉及城市样本、产品使用和内部结论的页面采用脱敏预览。",
      role: "数据整理、统计分析、汇报设计与海报制作",
      highlights: ["队列数据清洗与变量编码", "描述性统计与趋势分析", "PSM 方法探索", "科学传播海报制作"],
      display: "公开图 + 脱敏图混合",
    },
    en: {
      title: "ABO / Better Life Cohort Study",
      label: "Population Cohort",
      summary:
        "Worked across cohort data cleaning, descriptive statistics, behavioral trend analysis, variable coding, and research visualization, while converting selected cohort outputs into science communication posters.",
      outcome:
        "Public-facing visuals include the cover, research structure, cleaning workflow, variable logic, and Eastern Dietary Pattern posters. City samples, product usage, and internal findings are shown only as sanitized previews.",
      role: "Data preparation, statistical analysis, deck design, and poster production",
      highlights: ["Cohort cleaning and variable coding", "Descriptive statistics and trend analysis", "PSM methodology exploration", "Science poster production"],
      display: "Public and sanitized visuals",
    },
  },
  {
    id: "kg",
    icon: Network,
    image: asset("kg-nutrition-visual.jpg"),
    gallery: [asset("kg-nutrition-visual.jpg"), asset("kg-map-illustration.jpg")],
    zh: {
      title: "营养知识图谱与健康大模型基础",
      label: "Knowledge Graph",
      summary:
        "基于权威医学与营养文献，梳理实体、语义关系和三元组数据结构，参与知识数据翻译、标准化、入库和部署规划，为后续健康问答智能体建立基础。",
      outcome:
        "项目重点呈现知识数据来源、语义类型、关系结构、标准化流程和图谱部署路线；具体内部系统地址和未公开细节不展示。",
      role: "知识数据处理、图谱结构梳理与技术汇报",
      highlights: ["文献知识抽取", "实体与三元组标准化", "图谱部署流程", "健康问答智能体规划"],
      display: "公开概念图",
    },
    en: {
      title: "Nutrition Knowledge Graph and Health AI Foundation",
      label: "Knowledge Graph",
      summary:
        "Structured entities, semantic relations, and triples from authoritative medical and nutrition literature, supporting translation, normalization, database preparation, and deployment planning for a health QA agent.",
      outcome:
        "The public case focuses on data sources, semantic types, relation structure, normalization workflow, and deployment path. Internal system addresses and unreleased details are excluded.",
      role: "Knowledge data processing, graph structuring, and technical reporting",
      highlights: ["Literature knowledge extraction", "Entity and triple normalization", "Graph deployment workflow", "Health QA agent planning"],
      display: "Public concept visuals",
    },
  },
  {
    id: "emotion",
    icon: BrainCircuit,
    image: asset("emotion-garden-visual.jpg"),
    gallery: [
      asset("emotion-garden-visual.jpg"),
      asset("emotion-research-screen.jpg"),
      asset("xiaoan-roadmap-blurred.jpg"),
    ],
    zh: {
      title: "智能情绪算法与美好生活花园",
      label: "Affective Computing",
      summary:
        "主导智能情绪监测系统的算法构建思路，将队列研究、小安营养师数据、可穿戴设备信号和数字化花园场景连接起来，形成从生理信号到情绪表达的产品化路径。",
      outcome:
        "项目覆盖 HRV、EDA、体温、运动数据等多模态信号，以及智能戒指/手表数据接入、特征工程、算法验证和场景化呈现。",
      role: "主导方案设计、算法逻辑与汇报材料制作",
      highlights: ["多模态生理信号", "HRV / EDA / 温度特征", "智能戒指数据链路", "数字化情绪场景"],
      display: "公开概念图 + 脱敏预览",
    },
    en: {
      title: "Emotion Algorithm and Better Life Garden",
      label: "Affective Computing",
      summary:
        "Led the algorithm concept for an intelligent emotion monitoring system, connecting cohort research, nutrition assistant data, wearable signals, and a digital garden experience into a product-oriented path from physiology to emotional expression.",
      outcome:
        "The project covers multimodal signals such as HRV, EDA, temperature, and motion, plus smart ring/watch data integration, feature engineering, validation, and scenario design.",
      role: "Lead concept design, algorithm logic, and presentation production",
      highlights: ["Multimodal physiological signals", "HRV / EDA / temperature features", "Smart ring data pipeline", "Digital emotion scenario"],
      display: "Concept visuals and sanitized previews",
    },
  },
  {
    id: "sas",
    icon: FileText,
    image: asset("sas-award-certificate.jpg"),
    gallery: [asset("sas-award-certificate.jpg")],
    zh: {
      title: "SAS 临床试验数据分析竞赛",
      label: "Clinical Statistics",
      summary:
        "围绕抑郁症临床试验数据，完成分层区组随机化、CDISC / ADQS 数据加工、LOCF 缺失值处理和混合效应模型分析，并获得全国一等奖。",
      outcome:
        "这个项目作为统计编程与临床试验数据分析能力的证据，适合与获奖证书一起展示。",
      role: "SAS 编程、临床数据加工与统计建模",
      highlights: ["分层区组随机化", "CDISC / ADQS", "LOCF", "Mixed Model"],
      display: "证书公开展示",
    },
    en: {
      title: "SAS Clinical Trial Data Analysis Competition",
      label: "Clinical Statistics",
      summary:
        "Worked on a depression clinical trial dataset, covering stratified block randomization, CDISC / ADQS preparation, LOCF imputation, and mixed-effects modeling, winning the national first prize.",
      outcome:
        "This case supports the statistical programming and clinical data analysis skill line, paired with the award certificate.",
      role: "SAS programming, clinical data preparation, and statistical modeling",
      highlights: ["Stratified block randomization", "CDISC / ADQS", "LOCF", "Mixed model"],
      display: "Public certificate",
    },
  },
];

const galleryItems = [
  {
    id: "abo-cover",
    project: "cohort",
    image: asset("abo-cohort-cover.jpg"),
    privacy: "public",
    zh: { title: "美好生活队列研究封面", type: "Project Deck" },
    en: { title: "Better Life Cohort Cover", type: "Project Deck" },
  },
  {
    id: "abo-cleaning",
    project: "cohort",
    image: asset("abo-data-cleaning-workflow.jpg"),
    privacy: "public",
    zh: { title: "队列数据清洗思路", type: "Data Workflow" },
    en: { title: "Cohort Data Cleaning Workflow", type: "Data Workflow" },
  },
  {
    id: "abo-style",
    project: "cohort",
    image: asset("abo-lifestyle-blurred.jpg"),
    privacy: "sanitized",
    zh: { title: "生活方式社群洞察样式", type: "Sanitized Preview" },
    en: { title: "Lifestyle Community Insight Style", type: "Sanitized Preview" },
  },
  {
    id: "diet-structure",
    project: "cohort",
    image: asset("eastern-diet-poster-structure.jpg"),
    privacy: "public",
    zh: { title: "东方膳食模式科普海报", type: "Research Poster" },
    en: { title: "Eastern Dietary Pattern Poster", type: "Research Poster" },
  },
  {
    id: "diet-evidence",
    project: "cohort",
    image: asset("eastern-diet-poster-evidence.jpg"),
    privacy: "public",
    zh: { title: "东方膳食模式证据海报", type: "Research Poster" },
    en: { title: "Eastern Dietary Pattern Evidence Poster", type: "Research Poster" },
  },
  {
    id: "kg-visual",
    project: "kg",
    image: asset("kg-nutrition-visual.jpg"),
    privacy: "public",
    zh: { title: "知识图谱营养视觉素材", type: "Knowledge Graph" },
    en: { title: "Knowledge Graph Nutrition Visual", type: "Knowledge Graph" },
  },
  {
    id: "emotion-garden",
    project: "emotion",
    image: asset("emotion-garden-visual.jpg"),
    privacy: "public",
    zh: { title: "美好生活花园场景", type: "Concept Visual" },
    en: { title: "Better Life Garden Scene", type: "Concept Visual" },
  },
  {
    id: "breakfast",
    project: "cohort",
    image: asset("breakfast-concept-blurred.jpg"),
    privacy: "sanitized",
    zh: { title: "健康早餐方案汇报样式", type: "Sanitized Preview" },
    en: { title: "Healthy Breakfast Deck Style", type: "Sanitized Preview" },
  },
  {
    id: "certificate",
    project: "sas",
    image: asset("sas-award-certificate.jpg"),
    privacy: "public",
    zh: { title: "SAS 中国高校数据分析大赛一等奖", type: "Certificate" },
    en: { title: "SAS China University Data Analytics First Prize", type: "Certificate" },
  },
];

const skillGroups = [
  {
    icon: Database,
    zh: { title: "数据分析", items: ["SAS", "R", "Python", "SPSS", "数据清洗", "问卷数据处理"] },
    en: { title: "Data Analysis", items: ["SAS", "R", "Python", "SPSS", "Data cleaning", "Survey processing"] },
  },
  {
    icon: Stethoscope,
    zh: { title: "统计与健康研究", items: ["医学统计", "流行病学", "混合效应模型", "PSM", "队列研究"] },
    en: { title: "Statistics and Health Research", items: ["Medical statistics", "Epidemiology", "Mixed models", "PSM", "Cohort research"] },
  },
  {
    icon: Layers3,
    zh: { title: "AI 与知识图谱", items: ["实体抽取", "三元组", "MongoDB", "Node.js", "K8s", "健康问答智能体"] },
    en: { title: "AI and Knowledge Graph", items: ["Entity extraction", "Triples", "MongoDB", "Node.js", "K8s", "Health QA agents"] },
  },
  {
    icon: BrainCircuit,
    zh: { title: "智能算法", items: ["RF", "XGBoost", "CNN", "Transformer", "LSTM", "生理信号分析"] },
    en: { title: "Intelligent Algorithms", items: ["RF", "XGBoost", "CNN", "Transformer", "LSTM", "Physiological signals"] },
  },
];

const filters = ["all", "cohort", "kg", "emotion", "sas"];

function getProjectName(id, lang) {
  if (id === "all") return copy[lang].all;
  return projects.find((project) => project.id === id)?.[lang].label ?? id;
}

export function App() {
  const [lang, setLang] = useState("zh");
  const [activeProject, setActiveProject] = useState("cohort");
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [modalItem, setModalItem] = useState(null);
  const [navOpen, setNavOpen] = useState(false);

  const t = copy[lang];
  const active = projects.find((project) => project.id === activeProject) ?? projects[0];
  const filteredGallery = useMemo(() => {
    if (galleryFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.project === galleryFilter);
  }, [galleryFilter]);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Nicolas Xu home">
          <span className="brand-mark">NX</span>
          <span>
            <strong>Nicolas Xu</strong>
            <small>{t.role}</small>
          </span>
        </a>
        <nav className={navOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
          {t.nav.map((item, index) => {
            const href = ["#home", "#about", "#projects", "#work", "#awards", "#contact"][index];
            return (
              <a key={item} href={href} onClick={() => setNavOpen(false)}>
                {item}
              </a>
            );
          })}
        </nav>
        <div className="top-actions">
          <button className="icon-button lang-button" onClick={() => setLang(lang === "zh" ? "en" : "zh")} aria-label="Switch language">
            <Globe2 size={18} />
            <span>{t.locale}</span>
          </button>
          <button className="icon-button menu-button" onClick={() => setNavOpen((value) => !value)} aria-label="Toggle menu">
            {navOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-backdrop" />
          <div className="hero-content">
            <p className="eyebrow">{t.heroKicker}</p>
            <h1>
              {t.name}
              <span>{t.englishName}</span>
            </h1>
            <p className="hero-headline">{t.headline}</p>
            <p className="hero-copy">{t.subtitle}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                <Sparkles size={18} />
                {t.primaryCta}
              </a>
              <a className="button secondary" href="mailto:1144962103@qq.com">
                <Mail size={18} />
                {t.secondaryCta}
              </a>
            </div>
          </div>
          <div className="hero-side">
            <img src={asset("amway-logo.png")} alt="Amway logo" />
            <div className="hero-meta">
              <span>{t.location}</span>
              <span>{t.heroNote}</span>
            </div>
          </div>
        </section>

        <section className="metrics-band" aria-labelledby="metrics-title">
          <div className="section-inner metrics-inner">
            <div>
              <p className="eyebrow" id="metrics-title">
                {t.metricsTitle}
              </p>
              <p>{t.metricsNote}</p>
            </div>
            <div className="metric-grid">
              {metrics.map((metric) => (
                <div className="metric-tile" key={metric.value}>
                  <strong>{metric.value}</strong>
                  <span>{metric[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section light-section">
          <div className="section-inner about-grid">
            <div>
              <p className="eyebrow">{t.sectionAbout}</p>
              <h2>{t.aboutTitle}</h2>
              <p className="section-copy">{t.aboutBody}</p>
            </div>
            <div className="about-facts">
              <div className="fact-row">
                <GraduationCap size={22} />
                <div>
                  <strong>{t.education}</strong>
                  <span>{t.educationBody}</span>
                </div>
              </div>
              <div className="fact-row">
                <ShieldCheck size={22} />
                <div>
                  <strong>{t.focus}</strong>
                  <span>{t.focusItems.join(" / ")}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-inner">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.projectsTitle}</p>
                <h2>{t.projectsIntro}</h2>
              </div>
            </div>

            <div className="project-tabs" role="tablist" aria-label={t.projectsTitle}>
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <button
                    key={project.id}
                    className={activeProject === project.id ? "tab-button active" : "tab-button"}
                    onClick={() => setActiveProject(project.id)}
                    role="tab"
                    aria-selected={activeProject === project.id}
                  >
                    <Icon size={18} />
                    <span>{project[lang].label}</span>
                  </button>
                );
              })}
            </div>

            <article className="project-panel">
              <div className="project-media">
                <img src={active.image} alt={active[lang].title} />
              </div>
              <div className="project-detail">
                <p className="project-label">{active[lang].label}</p>
                <h3>{active[lang].title}</h3>
                <p>{active[lang].summary}</p>
                <p className="project-outcome">{active[lang].outcome}</p>
                <dl className="project-meta-list">
                  <div>
                    <dt>{lang === "zh" ? "我的工作" : "My Role"}</dt>
                    <dd>{active[lang].role}</dd>
                  </div>
                  <div>
                    <dt>{t.privacyLabel}</dt>
                    <dd>{active[lang].display}</dd>
                  </div>
                </dl>
                <div className="tag-cloud">
                  {active[lang].highlights.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="section-inner">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.galleryTitle}</p>
                <h2>{t.galleryIntro}</h2>
              </div>
              <div className="filter-wrap">
                <Filter size={18} />
                <select value={galleryFilter} onChange={(event) => setGalleryFilter(event.target.value)} aria-label="Filter gallery">
                  {filters.map((filter) => (
                    <option key={filter} value={filter}>
                      {getProjectName(filter, lang)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="gallery-grid">
              {filteredGallery.map((item) => (
                <button className="gallery-card" key={item.id} onClick={() => setModalItem(item)}>
                  <span className={item.privacy === "sanitized" ? "privacy sanitized" : "privacy"}>
                    {item.privacy === "sanitized" ? t.sanitized : t.publicAsset}
                  </span>
                  <img src={item.image} alt={item[lang].title} />
                  <span className="gallery-caption">
                    <strong>{item[lang].title}</strong>
                    <small>
                      {item[lang].type}
                      <ExternalLink size={14} />
                    </small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="awards" className="section awards-section">
          <div className="section-inner awards-grid">
            <div>
              <p className="eyebrow">{t.awardsTitle}</p>
              <h2>{t.awardsIntro}</h2>
              <div className="award-list">
                <div className="award-item">
                  <Award size={22} />
                  <div>
                    <strong>{lang === "zh" ? "2022 SAS 中国高校数据分析大赛 全国一等奖" : "2022 SAS China University Data Analytics Competition, National First Prize"}</strong>
                    <span>{lang === "zh" ? "统计编程、临床试验数据分析、混合效应模型" : "Statistical programming, clinical data analysis, mixed-effects modeling"}</span>
                  </div>
                </div>
                <div className="award-item">
                  <Globe2 size={22} />
                  <div>
                    <strong>{lang === "zh" ? "大学英语四级 / 六级" : "CET-4 / CET-6"}</strong>
                    <span>{lang === "zh" ? "中英双语资料整理与技术汇报能力" : "Bilingual technical reporting and documentation"}</span>
                  </div>
                </div>
              </div>
            </div>
            <button className="certificate-frame" onClick={() => setModalItem(galleryItems.find((item) => item.id === "certificate"))}>
              <img src={asset("sas-award-certificate.jpg")} alt={lang === "zh" ? "SAS 获奖证书" : "SAS award certificate"} />
              <span>
                {t.openImage}
                <ChevronRight size={18} />
              </span>
            </button>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="section-inner">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.skillsTitle}</p>
                <h2>{lang === "zh" ? "能力栈按真实项目归纳，而不是简单罗列工具。" : "A skill stack organized by real project use, not just tools."}</h2>
              </div>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <div className="skill-card" key={group[lang].title}>
                    <Icon size={24} />
                    <h3>{group[lang].title}</h3>
                    <div className="tag-cloud">
                      {group[lang].items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-inner contact-inner">
            <div>
              <p className="eyebrow">{t.contactTitle}</p>
              <h2>{t.contactBody}</h2>
            </div>
            <a className="button primary" href="mailto:1144962103@qq.com">
              <Mail size={18} />
              1144962103@qq.com
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Nicolas Xu</span>
        <span>{lang === "zh" ? "个人介绍网页 · 2026" : "Personal portfolio · 2026"}</span>
      </footer>

      {modalItem && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={modalItem[lang].title}>
          <button className="modal-close" onClick={() => setModalItem(null)} aria-label={t.close}>
            <X size={22} />
          </button>
          <figure className="modal-content">
            <img src={modalItem.image} alt={modalItem[lang].title} />
            <figcaption>
              <strong>{modalItem[lang].title}</strong>
              <span>{modalItem[lang].type}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
