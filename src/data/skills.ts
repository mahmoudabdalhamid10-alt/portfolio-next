import { bi } from "@/data/i18n";

export const skillGroups = [
  { title: bi("Machine learning", "تعلّم الآلة"), items: ["scikit-learn", "Pipelines & calibration", "Recommenders", "Time series (DTW, ROCKET)"] },
  { title: bi("Data", "البيانات"), items: ["Python", "pandas", "NumPy", "PostgreSQL", "SQLite", "Streamlit"] },
  { title: bi("Backend", "الخلفية"), items: ["FastAPI", "REST & OpenAPI", "pytest", "Render", "Cloudflare Workers"] },
  { title: bi("Web", "الويب"), items: ["JavaScript", "HTML & CSS", "Arabic / English UI", "In-browser ONNX"] },
] as const;
