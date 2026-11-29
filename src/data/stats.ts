import { bi } from "@/data/i18n";

export const stats = [
  { value: 12, suffix: "", label: bi("Projects", "مشروعاً"), description: bi("With public code on GitHub.", "بكود مفتوح على GitHub.") },
  { value: 8, suffix: "", label: bi("Live demos", "تجربة حيّة"), description: bi("Apps and APIs you can open right now.", "تطبيقات وواجهات يمكنك فتحها الآن.") },
  { value: 1, suffix: "", label: bi("PR merged", "مساهمة مدموجة"), description: bi("category_encoders #574, a bug fix with tests.", "category_encoders #574، إصلاح خطأ مع اختبارات.") },
  { value: 5, suffix: "", label: bi("UCR datasets", "مجموعات UCR"), description: bi("Benchmarked with Euclidean, DTW and ROCKET-style models.", "مقاسة بـEuclidean وDTW ونماذج بنمط ROCKET.") },
] as const;
