import { bi } from "@/data/i18n";

export const links = {
  github: "https://github.com/mahmoudabdalhamid10-alt",
  linkedin: "https://www.linkedin.com/in/mahmoud-abdel-hamid-513363406/",
  email: "mahmoudabdalhamid10@gmail.com",
};

export const openSource = [
  { status: "MERGED", title: "category_encoders #574", url: "https://github.com/scikit-learn-contrib/category_encoders/pull/574", text: bi("Fixed RankHotEncoder failing on empty (zero-row) input. Closes issue #573.", "أصلح فشل RankHotEncoder عند إدخال فارغ (صفر صفوف). يغلق المشكلة #573.") },
  { status: "OPEN", title: "tslearn #840", url: "https://github.com/tslearn-team/tslearn/pull/840", text: bi("Adds a Sakoe-Chiba band, measured from the match start, to subsequence DTW (issue #337). Tested against a brute-force reference. All CI checks pass.", "يضيف نطاق Sakoe-Chiba، محسوباً من بداية المطابقة، إلى DTW التتابعي (المشكلة #337). مختبَر مقابل مرجع بالقوة الغاشمة، وكل فحوص CI تمر.") },
  { status: "CLOSED", title: "tslearn #835", url: "https://github.com/tslearn-team/tslearn/pull/835", text: bi("Feature-size checks in the cross-distance functions. The maintainer merged an equivalent change in #838 and wrote that it reuses most of this work.", "فحص أبعاد الخصائص في دوال المسافة المتقاطعة. المشرف دمج تغييراً مكافئاً في #838 وكتب أنه يعيد استخدام معظم هذا العمل.") },
];
