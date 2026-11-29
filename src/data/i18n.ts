export type Bi = { en: string; ar: string };

export const bi = (en: string, ar: string): Bi => ({ en, ar });

export const ui = {
  toggle: {
    toArabic: bi("عربي", "English"),
    ariaToArabic: bi("Switch to Arabic", "Switch to English"),
  },
  nav: {
    home: bi("HOME", "الرئيسية"),
    about: bi("ABOUT", "نبذة"),
    skills: bi("SKILLS", "المهارات"),
    projects: bi("PROJECTS", "المشاريع"),
    openSource: bi("OPEN SOURCE", "المصادر المفتوحة"),
    contact: bi("CONTACT", "تواصل"),
  },
  hero: {
    badge: bi("Open to ML & data internships", "متاح لتدريب في تعلّم الآلة والبيانات"),
    firstName: bi("Mahmoud", "محمود"),
    lastName: bi("Abdel Hamid", "عبد الحميد"),
    role: bi("AI & Data Science", "ذكاء اصطناعي وعلم بيانات"),
    lead: bi(
      "I turn raw data into working machine-learning products with Python, scikit-learn and FastAPI, and I report results honestly, including where they fall short.",
      "أحوّل البيانات الخام إلى منتجات تعلّم آلة تعمل فعلاً باستخدام Python وscikit-learn وFastAPI، وأعرض النتائج بصدق، بما في ذلك مواضع قصورها.",
    ),
    seeProjects: bi("SEE MY PROJECTS", "شاهد مشاريعي"),
    location: bi("Sohag, Egypt", "سوهاج، مصر"),
    scroll: bi("SCROLL", "انزل"),
  },
  about: {
    eyebrow: bi("About", "نبذة"),
    title: bi("Data to models to products", "من البيانات إلى النماذج إلى المنتجات"),
    description: bi(
      "I like projects that go all the way: clean data, a model I can defend, and something a person can open and use.",
      "أحب المشاريع التي تكتمل: بيانات نظيفة، ونموذج أستطيع الدفاع عنه، وشيء يستطيع إنسان فتحه واستخدامه.",
    ),
    facts: [
      { k: bi("Studying", "الدراسة"), v: bi("AI & Data Science, Luxor University (graduating 2027)", "ذكاء اصطناعي وعلم بيانات، جامعة الأقصر (تخرّج 2027)") },
      { k: bi("Based in", "الإقامة"), v: bi("Sohag, Egypt", "سوهاج، مصر") },
      { k: bi("Focus", "التركيز"), v: bi("Machine learning, recommenders, time series, Arabic NLP", "تعلّم الآلة، أنظمة التوصية، السلاسل الزمنية، معالجة اللغة العربية") },
      { k: bi("Habit", "العادة"), v: bi("Every project states what it measured and where it fails", "كل مشروع يذكر ما قاسه وأين يفشل") },
    ],
  },
  technologies: {
    eyebrow: bi("Expertise", "الخبرة"),
    title: bi("Technologies & Tools", "التقنيات والأدوات"),
    description: bi(
      "The tools I use to move from an idea to a reliable production experience.",
      "الأدوات التي أستخدمها للانتقال من الفكرة إلى تجربة موثوقة.",
    ),
  },
  projects: {
    eyebrow: bi("Work", "العمل"),
    title: bi("Selected projects", "مشاريع مختارة"),
    description: bi(
      "Each page lists what was measured, what the numbers say, and what they do not.",
      "كل صفحة تذكر ما قيس، وما تقوله الأرقام، وما لا تقوله.",
    ),
    readMore: bi("Read more", "اقرأ المزيد"),
  },
  openSource: {
    eyebrow: bi("Open source", "مصادر مفتوحة"),
    title: bi("Contributions", "المساهمات"),
    description: bi(
      "Small, tested fixes to libraries used in real machine-learning work.",
      "إصلاحات صغيرة ومختبرة لمكتبات تُستخدم في عمل حقيقي.",
    ),
  },
  contact: {
    eyebrow: bi("Contact", "تواصل"),
    title: bi("Let's talk", "لنتحدث"),
    description: bi(
      "Open to internships and entry-level roles in machine learning and data science.",
      "متاح للتدريب والوظائف المبتدئة في تعلّم الآلة وعلم البيانات.",
    ),
  },
  footer: {
    backToTop: bi("Back to top", "إلى الأعلى"),
    rights: bi("Mahmoud Abdel Hamid · Sohag, Egypt", "محمود عبد الحميد · سوهاج، مصر"),
  },
  detail: {
    allProjects: bi("All projects", "كل المشاريع"),
    whatItIs: bi("What it is", "ما هو"),
    whatIBuilt: bi("What I built", "ما بنيته"),
    honestReading: bi("Honest reading", "قراءة صادقة"),
    stack: bi("Stack", "التقنيات"),
  },
  notFound: {
    title: bi("Page not found", "الصفحة غير موجودة"),
    back: bi("Back home", "إلى الرئيسية"),
  },
} as const;
