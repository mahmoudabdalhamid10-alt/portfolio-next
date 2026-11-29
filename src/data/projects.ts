export type Project = {
  slug: string;
  cat: string;
  name: string;
  tag: string;
  summary: string;
  metrics: { value: string; label: string }[];
  bullets: string[];
  note: string;
  stack: string[];
  links: { label: string; url: string }[];
  ar: { tag: string; summary: string; bullets: string[]; note: string };
};

export const projects: Project[] = [
  {
    "slug": "sindbad",
    "cat": "ml web",
    "name": "Sindbad",
    "tag": "Arabic/English B2B marketplace with a hybrid recommender",
    "summary": "A marketplace with an admin dashboard and a recommender that mixes TF-IDF content similarity, item-item collaborative filtering and SVD, with a popularity fallback for buyers who have no history.",
    "metrics": [
      {
        "value": "0.758",
        "label": "HitRate@10, hybrid"
      },
      {
        "value": "0.205",
        "label": "HitRate@10, popularity only"
      },
      {
        "value": "26",
        "label": "automated tests"
      }
    ],
    "bullets": [
      "Hybrid scoring over content, collaborative and latent-factor signals.",
      "Cold-start path: new buyers get popularity-based results.",
      "FastAPI and PostgreSQL backend with an admin dashboard."
    ],
    "note": "The recommender numbers are measured on synthetic buyers with planted structure, and the README says so. Treat them as a pipeline check, not a real-world result.",
    "stack": [
      "FastAPI",
      "PostgreSQL",
      "scikit-learn",
      "TF-IDF",
      "SVD"
    ],
    "links": [
      {
        "label": "Live demo",
        "url": "https://sindbad.onrender.com"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/sindbad"
      }
    ],
    "ar": {
      "tag": "سوق إلكتروني B2B بالعربية والإنجليزية مع مُوصٍّ هجين",
      "summary": "سوق إلكتروني مع لوحة تحكم للمشرف ومُوصٍّ يمزج تشابه المحتوى بـTF-IDF، والتصفية التعاونية بين العناصر، وSVD، مع الرجوع إلى الأكثر شعبية للمشتري الجديد الذي لا سجل له.",
      "bullets": [
        "تقييم هجين يجمع إشارات المحتوى والتصفية التعاونية والعوامل الكامنة.",
        "مسار البداية الباردة: المشتري الجديد يحصل على نتائج مبنية على الشعبية.",
        "خلفية FastAPI وPostgreSQL مع لوحة تحكم للمشرف."
      ],
      "note": "أرقام المُوصٍّ مقاسة على مشترين اصطناعيين ببنية مزروعة، والـREADME يذكر ذلك. اعتبرها فحصاً للخط كله، لا نتيجة من العالم الحقيقي."
    }
  },
  {
    "slug": "amun",
    "cat": "team data",
    "name": "Amun",
    "tag": "A deep-space mission designer for the NASA Space Apps Challenge, Cairo 2026",
    "summary": "Team AMUN's mission designer: eleven engineering steps from target selection to a graded debrief, with mass, power, delta-v, communications and budget coupled in one model. It runs fully in the browser and offline. My part on the team was the data side: curating and verifying the NASA planetary datasets (JPL Horizons, SBDB) and keeping the offline reference snapshots and schemas consistent.",
    "metrics": [
      {
        "value": "11",
        "label": "engineering steps"
      },
      {
        "value": "12",
        "label": "JPL-benchmarked targets"
      },
      {
        "value": "5",
        "label": "coupled physics engines"
      }
    ],
    "bullets": [
      "Mass, power, delta-v, comms and budget solved together, so one change shows up as cost in another panel.",
      "Runs client-side and offline, with NASA datasets snapshotted locally.",
      "Story campaign set in a 2041 to 2051 archive, in Arabic and English."
    ],
    "note": "A team project, not solo work: the app is AMUN's, built with Omar Mohammed Etman on the flight-dynamics engine, and the repository README credits each member's role. Hackathon prototype, not an operational mission-design tool.",
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "NASA open data"
    ],
    "links": [
      {
        "label": "Live app",
        "url": "https://amun-seven.vercel.app"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/amun"
      }
    ],
    "ar": {
      "tag": "مصمّم مهام فضائية عميقة لمسابقة NASA Space Apps بالقاهرة 2026",
      "summary": "مصمّم مهام من فريق آمون: إحدى عشرة خطوة هندسية من اختيار الهدف إلى تقرير تقييم بالدرجات، مع ربط الكتلة والطاقة وسرعة التغيير والاتصالات والميزانية في نموذج واحد. يعمل بالكامل في المتصفح وبدون إنترنت. دوري في الفريق كان جانب البيانات: تنظيم بيانات NASA الكوكبية (JPL Horizons وSBDB) والتحقق منها، والحفاظ على نسخ مرجعية تعمل بدون إنترنت واتساق المخططات.",
      "bullets": [
        "الكتلة والطاقة وسرعة التغيير والاتصالات والميزانية تُحل معاً، فأي تغيير يظهر كتكلفة في لوحة أخرى.",
        "يعمل داخل المتصفح وبدون إنترنت، مع نسخ محلية من بيانات NASA.",
        "حملة قصصية في أرشيف من 2041 إلى 2051، بالعربية والإنجليزية."
      ],
      "note": "مشروع فريق وليس عملاً فردياً: التطبيق ملك فريق آمون، بُني مع عمر محمد عتمان على محرك ديناميكا الطيران، والـREADME يذكر دور كل عضو. نموذج أولي لهاكاثون وليس أداة تصميم مهام معتمدة."
    }
  },
  {
    "slug": "plant-doctor",
    "cat": "ml web",
    "name": "Plant Doctor",
    "tag": "Leaf photo to disease and treatment advice, in Arabic, in the browser",
    "summary": "Built for Egyptian farmers and gardeners: 38 classes across 14 plant species, each with agronomic advice in Arabic. The model runs fully client-side with ONNX Runtime Web, so photos never leave the device.",
    "metrics": [
      {
        "value": "97.9%",
        "label": "accuracy, PlantVillage test"
      },
      {
        "value": "15.7%",
        "label": "accuracy, real field photos"
      },
      {
        "value": "38",
        "label": "disease classes"
      }
    ],
    "bullets": [
      "Frozen MobileNetV3-Small features with a linear head trained from scratch (LogReg, LinearSVC and kNN compared).",
      "Evaluated on PlantVillage and on PlantDoc field photos, 8,139 leaf crops.",
      "Arabic names and treatment advice for every class."
    ],
    "note": "Accuracy collapses from 97.9% to 15.7% on natural field photos, a known weakness of PlantVillage-trained models. The repo measures it instead of hiding it, and the demo tells the user when confidence is low.",
    "stack": [
      "ONNX Runtime Web",
      "MobileNetV3",
      "scikit-learn",
      "JavaScript"
    ],
    "links": [
      {
        "label": "Live demo",
        "url": "https://mahmoudabdalhamid10-alt.github.io/plant-doctor/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/plant-doctor"
      }
    ],
    "ar": {
      "tag": "صورة ورقة نبات إلى تشخيص المرض ونصائح العلاج، بالعربية، داخل المتصفح",
      "summary": "بُني للمزارعين والبستانيين في مصر: 38 فئة على 14 نوع نبات، ولكل فئة نصيحة زراعية بالعربية. النموذج يعمل بالكامل داخل المتصفح عبر ONNX Runtime Web، فلا تغادر الصور جهاز المستخدم.",
      "bullets": [
        "خصائص مجمّدة من MobileNetV3-Small مع رأس خطي مدرّب من الصفر (مقارنة بين LogReg وLinearSVC وkNN).",
        "تقييم على PlantVillage وعلى صور حقلية من PlantDoc، 8,139 صورة ورقة.",
        "أسماء عربية ونصائح علاج لكل فئة."
      ],
      "note": "الدقة تهبط من 97.9% إلى 15.7% على صور الحقل الطبيعية، وهي ضعف معروف في النماذج المدرّبة على PlantVillage. المستودع يقيسها بدل أن يخفيها، والتطبيق ينبّه المستخدم عند انخفاض الثقة."
    }
  },
  {
    "slug": "egypt-open-data-api",
    "cat": "web data",
    "name": "Egypt Open Data API",
    "tag": "Clean JSON for public Egyptian data, with sources named",
    "summary": "One simple API for official fuel prices, EGP reference rates and World Bank series (inflation, GDP, population, unemployment, remittances). Every response names its source and licence.",
    "metrics": [
      {
        "value": "3",
        "label": "data families"
      },
      {
        "value": "6 h",
        "label": "cache for fuel and FX"
      },
      {
        "value": "100",
        "label": "free requests a day per IP"
      }
    ],
    "bullets": [
      "OpenAPI docs at /docs; endpoints for fuel, FX and macro series.",
      "A daily GitHub Action records a fuel-price snapshot.",
      "Sources chosen by licence: no scraping of sites that block automation."
    ],
    "note": "Reference FX rates are indicative, not the Central Bank rate, and parallel-market rates are left out on purpose.",
    "stack": [
      "FastAPI",
      "OpenAPI",
      "Render",
      "GitHub Actions"
    ],
    "links": [
      {
        "label": "Live API",
        "url": "https://egypt-open-data-api.onrender.com/"
      },
      {
        "label": "API docs",
        "url": "https://egypt-open-data-api.onrender.com/docs"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/egypt-open-data-api"
      }
    ],
    "ar": {
      "tag": "JSON نظيف لبيانات مصرية عامة، مع ذكر المصدر",
      "summary": "واجهة واحدة لأسعار الوقود الرسمية وأسعار صرف الجنيه وسلاسل البنك الدولي (التضخم والناتج والسكان والبطالة والتحويلات). كل استجابة تذكر مصدرها ورخصتها.",
      "bullets": [
        "توثيق OpenAPI على /docs، ونقاط نهاية للوقود والصرف والمؤشرات الكلية.",
        "إجراء GitHub يومي يسجّل نسخة من أسعار الوقود.",
        "المصادر مختارة بحسب الرخصة: لا سحب من مواقع تمنع الأتمتة."
      ],
      "note": "أسعار الصرف المرجعية إرشادية وليست سعر البنك المركزي، وأسعار السوق الموازية مستبعدة عن قصد."
    }
  },
  {
    "slug": "telco-churn-pipeline",
    "cat": "ml",
    "name": "telco-churn-pipeline",
    "tag": "Churn prediction built like a real decision",
    "summary": "Churn prediction on the public IBM Telco data (7,043 customers, 26.5% churn): no leakage, honest model choice, calibrated probabilities, and a decision threshold picked from costs.",
    "metrics": [
      {
        "value": "0.849",
        "label": "test ROC-AUC"
      },
      {
        "value": "0.657",
        "label": "test PR-AUC (baseline 0.265)"
      },
      {
        "value": "-42%",
        "label": "cost vs contacting everyone"
      }
    ],
    "bullets": [
      "All preprocessing lives inside the sklearn Pipeline, so cross-validation never sees a held-out fold.",
      "Threshold 0.19 chosen from out-of-fold predictions; the test set is used once.",
      "Calibration plot and permutation importance (tenure and contract lead)."
    ],
    "note": "The -42% is under assumed costs (1 unit per offer, 5 per missed churner), not a real company's. Logistic regression is almost as good as gradient boosting here, so model choice matters little on this dataset.",
    "stack": [
      "scikit-learn",
      "HistGradientBoosting",
      "pandas",
      "pytest"
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/telco-churn-pipeline"
      }
    ],
    "ar": {
      "tag": "توقع فقدان العملاء مبني كقرار حقيقي",
      "summary": "توقع فقدان العملاء على بيانات IBM Telco العامة (7,043 عميلاً، 26.5% فقدان): بلا تسريب، واختيار نموذج صادق، واحتمالات معايَرة، وحد قرار مأخوذ من التكاليف.",
      "bullets": [
        "كل المعالجة داخل Pipeline في sklearn، فالتحقق المتقاطع لا يرى أي طيّة محجوزة.",
        "الحد 0.19 مختار من تنبؤات خارج الطيّات، ومجموعة الاختبار تُستخدم مرة واحدة.",
        "رسم معايرة وأهمية بالتبديل (مدة العقد ونوع العقد في المقدمة)."
      ],
      "note": "نسبة -42% محسوبة بتكاليف مفترضة (وحدة لكل عرض، و5 لكل عميل مفقود)، وليست لشركة حقيقية. الانحدار اللوجستي يقارب التعزيز التدريجي هنا، فاختيار النموذج لا يغيّر الكثير على هذه البيانات."
    }
  },
  {
    "slug": "timeseries-benchmark",
    "cat": "ml",
    "name": "timeseries-benchmark",
    "tag": "Euclidean vs DTW vs ROCKET on five UCR datasets",
    "summary": "A small reproducible benchmark of time-series classification and clustering. It compares Euclidean and DTW 1-NN with a compact MiniRocket-style classifier written from scratch.",
    "metrics": [
      {
        "value": "5",
        "label": "UCR datasets"
      },
      {
        "value": "0.77 vs 0.88",
        "label": "DTW vs Euclidean on ECG200"
      },
      {
        "value": "500",
        "label": "ROCKET-style kernels"
      }
    ],
    "bullets": [
      "Official UCR train/test splits, z-normalised series, no tuning on the test set.",
      "MiniRocket-style classifier written in numba, best or tied-best on every dataset.",
      "Baseline accuracies match the values published on the UCR archive page."
    ],
    "note": "DTW is not automatically better: it wins big on CBF and loses on ECG200. Clustering with k-means is weak, and with five small datasets and one split, differences of a few points are within noise. No significance tests were run.",
    "stack": [
      "numba",
      "tslearn",
      "NumPy",
      "pytest"
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/timeseries-benchmark"
      }
    ],
    "ar": {
      "tag": "إقليدي مقابل DTW مقابل ROCKET على خمس مجموعات UCR",
      "summary": "مقياس مرجعي صغير قابل لإعادة الإنتاج لتصنيف السلاسل الزمنية وتجميعها. يقارن 1-NN الإقليدي وDTW مع مصنّف بنمط MiniRocket مكتوب من الصفر.",
      "bullets": [
        "تقسيمات UCR الرسمية، مع تسوية z للسلاسل، وبلا ضبط على مجموعة الاختبار.",
        "مصنّف بنمط MiniRocket مكتوب بـnumba، الأفضل أو المتعادل على كل مجموعة.",
        "دقة خطوط الأساس تطابق القيم المنشورة على صفحة أرشيف UCR."
      ],
      "note": "DTW ليس أفضل تلقائياً: يفوز بفارق كبير على CBF ويخسر على ECG200. التجميع بـk-means ضعيف، ومع خمس مجموعات صغيرة وتقسيم واحد، فروق نقاط قليلة تبقى داخل حدود الضوضاء. لم تُجرَ اختبارات دلالة."
    }
  },
  {
    "slug": "masreyyat",
    "cat": "ml nlp",
    "name": "Masreyyat",
    "tag": "Egyptian Arabic sentiment, measured honestly",
    "summary": "A sentiment baseline trained on Arabic hotel reviews and stress-tested on Egyptian-dialect tweets it has never seen. The gap between the two numbers is the point of the project.",
    "metrics": [
      {
        "value": "94.4%",
        "label": "accuracy in-domain (HARD)"
      },
      {
        "value": "54.0%",
        "label": "accuracy on Egyptian tweets (ArSAS)"
      },
      {
        "value": "11,784",
        "label": "tweets in the transfer test"
      }
    ],
    "bullets": [
      "Character 3-5-gram TF-IDF with logistic regression; trains in about 15 seconds.",
      "Zero-shot transfer test on ArSAS tweets, with a confusion matrix.",
      "A data plan for collecting Egyptian-dialect text through official APIs."
    ],
    "note": "On tweets the model over-predicts positive (positive recall 0.91) and misses most real negatives (negative recall 0.32). The review-site language taught it signals that do not exist on Egyptian Twitter.",
    "stack": [
      "scikit-learn",
      "TF-IDF",
      "Arabic NLP",
      "pandas"
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/masreyyat"
      }
    ],
    "ar": {
      "tag": "مشاعر العامية المصرية، مقاسة بصدق",
      "summary": "خط أساس لتحليل المشاعر مدرّب على مراجعات فنادق عربية ومُختبر على تغريدات بالعامية المصرية لم يرها من قبل. الفجوة بين الرقمين هي فكرة المشروع.",
      "bullets": [
        "TF-IDF بحروف من 3 إلى 5 غرام مع انحدار لوجستي؛ التدريب في نحو 15 ثانية.",
        "اختبار نقل بدون تدريب على تغريدات ArSAS، مع مصفوفة التباس.",
        "خطة بيانات لجمع نص بالعامية المصرية عبر واجهات رسمية."
      ],
      "note": "على التغريدات يبالغ النموذج في الإيجابي (استدعاء الإيجابي 0.91) ويخطئ معظم السلبي الحقيقي (استدعاء السلبي 0.32). لغة مواقع المراجعات علّمته إشارات غير موجودة على تويتر المصري."
    }
  },
  {
    "slug": "sahbi",
    "cat": "web",
    "name": "Sahbi",
    "tag": "An AI chat assistant in Egyptian Arabic and English",
    "summary": "A chat website with an Arabic/English interface, voice input and spoken replies, five personas, a notebook, a planner, and a study lab with spaced repetition. It runs on Cloudflare Workers.",
    "metrics": [
      {
        "value": "5",
        "label": "personas"
      },
      {
        "value": "2",
        "label": "interface languages"
      },
      {
        "value": "20",
        "label": "free messages a day"
      }
    ],
    "bullets": [
      "Voice in and out, best in Chrome.",
      "Study lab with spaced repetition and a focus timer.",
      "Source published with all rights reserved; keys and contacts removed."
    ],
    "note": "The AI answers come from a free-tier model, so availability and accuracy vary. Local data lives in the browser only and is not synced or encrypted.",
    "stack": [
      "Cloudflare Workers",
      "JavaScript",
      "Web Speech",
      "Gemini API"
    ],
    "links": [
      {
        "label": "Live demo",
        "url": "https://sahbi-assistant.mahmoudabdalhamid10.workers.dev/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/mahmoudabdalhamid10-alt/sahbi"
      }
    ],
    "ar": {
      "tag": "مساعد دردشة بالذكاء الاصطناعي بالعامية المصرية والإنجليزية",
      "summary": "موقع دردشة بواجهة عربية وإنجليزية، وإدخال صوتي وردود منطوقة، وخمس شخصيات، ودفتر، ومخطط، ومختبر مذاكرة بالتكرار المتباعد. يعمل على Cloudflare Workers.",
      "bullets": [
        "صوت داخل وخارج، والأفضل على Chrome.",
        "مختبر مذاكرة بالتكرار المتباعد ومؤقت تركيز.",
        "الكود منشور مع حفظ الحقوق، ومفاتيحه وجهات الاتصال محذوفة."
      ],
      "note": "إجابات الذكاء الاصطناعي من نموذج بباقة مجانية، فالتوفر والدقة متغيّران. البيانات المحلية في المتصفح فقط، وغير متزامنة ولا مشفّرة."
    }
  }
];
