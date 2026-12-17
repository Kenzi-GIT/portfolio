export type ProjectCategory =
  | "Analysis"
  | "AI"
  | "NLP"
  | "CV"
  | "ML"
  | "Engineering";

export type CodePointer = {
  label: string;
  path: string;
};

export type CaseStudy = {
  context: string;
  data: string;
  dataPath: string;
  steps: { title: string; body: string }[];
  code: CodePointer[];
  outcome: string[];
  contribution: string;
  limit: string;
  note?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  role: string;
  team: string;
  stack: string[];
  repo?: string;
  cover?: string;
  coverAlt?: string;
  coverCaption?: string;
  featured: boolean;
  caseStudy?: CaseStudy;
  contribution?: string;
  homeContribution?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "datsai",
    title: "Stock Return Prediction",
    category: "Analysis",
    year: "2026",
    summary:
      "JPX stock return modeling with time-aware validation and a Cleanlab label audit.",
    role: "Team project; outlier handling and notebook integration",
    team: "Datsai Kel-1",
    stack: ["Python", "pandas", "Cleanlab", "time series"],
    repo: "https://github.com/Kenzi-GIT/Datsai_Kel-1",
    cover: "/images/projects/datsai/outlier-boxplots.png",
    coverAlt:
      "Real notebook output: box plots of JPX features used for outlier detection",
    coverCaption: "Real notebook output / outlier distributions",
    featured: true,
    homeContribution:
      "Outlier handling and notebook integration. The repository contains the team's best result.",
    caseStudy: {
      context:
        "A group project on the JPX Tokyo Stock Exchange dataset. The team's goal was not only a good-looking model, but an evaluation that could explain how it avoided look-ahead leakage and noisy labels. The repository contains the team's best result.",
      data: "JPX market data with a defined prediction target and market-derived features. The main notebook covers EDA, preprocessing, outlier handling, and validation.",
      dataPath:
        "JPX market data → feature engineering → label audit → time-aware validation",
      steps: [
        {
          title: "Frame the prediction problem",
          body: "Separate the target from the features, define the prediction window, and make the time order explicit before any transformation.",
        },
        {
          title: "Engineer and validate features",
          body: "Build market-derived features, then check distributions, missing values, and outliers. My part: outlier handling.",
        },
        {
          title: "Audit labels with Cleanlab",
          body: "Surface suspicious labels and inspect them instead of silently training on noise.",
        },
        {
          title: "Test the split, not just the score",
          body: "Use time-aware validation and a leakage checklist. The result is an evaluation the team could defend.",
        },
      ],
      code: [
        { label: "EDA and preprocessing notebook", path: "EDA&Preprocessing/Main_Notebook.ipynb" },
        { label: "Baseline notebook", path: "Baseline/assignment3_baseline.ipynb" },
      ],
      outcome: [
        "Time-aware validation instead of a random split",
        "Documented Cleanlab label audit",
        "Reproducible feature-engineering pipeline",
      ],
      contribution:
        "Outlier handling and notebook integration. The repository contains the team's best result.",
      limit: "Notebook-stage; needs a README and a tested pipeline.",
      note: "Team project. The repository was assembled from the team's best result; my commit covers outlier handling and notebook formatting.",
    },
  },
  {
    slug: "geopolitics-nlp",
    title: "Geopolitics & USD/IDR",
    category: "NLP",
    year: "2026",
    summary:
      "CNBC corpus scraped, scored, and aligned to Bank Indonesia trading dates.",
    role: "NLP pipeline and feature engineering",
    team: "GresTercinta",
    stack: ["Python", "NLTK", "VADER", "TF-IDF"],
    repo: "https://github.com/farsyaant/nlpproject-grestercinta",
    cover: "/images/projects/geopolitics-nlp/usd-idr-aligned-news.png",
    coverAlt:
      "Real repo data: USD/IDR exchange rate with aligned CNBC news volume",
    coverCaption: "Repo data / USD-IDR + aligned news",
    featured: true,
    homeContribution:
      "Preprocessing pipeline, NLP features, baseline models, RMSE/MSE, README.",
    caseStudy: {
      context:
        "A five-year CNBC geopolitics corpus needed to be aligned with USD/IDR movement. The challenge was turning messy publication timestamps and mixed-language text into a clean daily signal.",
      data: "CNBC articles, publication timestamps, Bank Indonesia exchange-rate data. Processed datasets: bi_usd_rate_clean.csv, geopolitics_news_clean.csv, merged_news_fx_dataset.csv.",
      dataPath:
        "CNBC scrape → clean → sentiment and TF-IDF features → align to BI trading dates",
      steps: [
        {
          title: "Collect the corpus",
          body: "Scrape CNBC articles and publication dates, then store the raw data with a reproducible script.",
        },
        {
          title: "Clean and normalize",
          body: "Filter irrelevant articles, normalize text, handle Indonesian and English content, and keep negation cues intact. My part: preprocessing pipeline.",
        },
        {
          title: "Extract multiple signals",
          body: "Combine VADER, Loughran-McDonald, keyword density, and TF-IDF + SVD so the analysis does not depend on one lexicon. My part: NLP feature extraction.",
        },
        {
          title: "Align time to the market",
          body: "Convert publication times to WIB, map after-cutoff news to the next trading date, and join the daily features to Bank Indonesia exchange-rate data.",
        },
        {
          title: "Baseline modeling",
          body: "Add a regression baseline with RMSE/MSE evaluation and a time-series baseline before claiming anything about signal quality.",
        },
      ],
      code: [
        { label: "Preprocessing pipeline", path: "src/preprocessing.ipynb" },
        { label: "NLP feature extraction", path: "src/nlp_feature_experiment.ipynb" },
        { label: "Baseline and metrics", path: "src/baseline_kurs_tengah.ipynb" },
        { label: "Time-series baseline", path: "Model_A.ipynb" },
      ],
      outcome: [
        "End-to-end preprocessing pipeline",
        "Multiple sentiment and risk features",
        "Daily alignment to Bank Indonesia trading dates",
        "Baseline models with RMSE/MSE",
      ],
      contribution:
        "Built the preprocessing pipeline for the BI exchange-rate and news data, extracted NLP features, added baseline models and RMSE/MSE evaluation, and maintained the README and requirements.",
      limit: "Notebook-based; no scheduled pipeline or data tests yet.",
    },
  },
  {
    slug: "child-nutrition-expert-system",
    title: "Child Nutrition Expert System",
    category: "AI",
    year: "2026",
    summary:
      "Hybrid rule-based + case-based diagnosis with a JSON knowledge base, FastAPI, Docker, and tests.",
    role: "Team project; pipeline and nutritionist validation",
    team: "Kelompok 3",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "Docker", "pytest"],
    repo: "https://github.com/danarfthr/expert-system-malnutrition",
    featured: true,
    homeContribution:
      "Hybrid diagnosis pipeline and validation directly with a nutritionist.",
    caseStudy: {
      context:
        "Early malnutrition diagnosis for toddlers. Rules cover known cases; a case-based fallback handles what the rules miss. The system is designed to make the reasoning visible, not to act as a black box.",
      data: "rules.json, case_base.json, symptom_weights.json. Disease codes GZ01-GZ03; weighted symptoms G01-G14. The rule set and case data were validated with a nutritionist.",
      dataPath:
        "Symptom checklist → RBR forward chaining → CBR nearest-neighbor fallback → expert revise/retain",
      steps: [
        {
          title: "RBR forward chaining",
          body: "If all symptoms in a rule are present, return that diagnosis and skip CBR.",
        },
        {
          title: "CBR retrieve",
          body: "If no rule fires, run nearest-neighbor retrieval with weighted similarity.",
        },
        {
          title: "Reuse, revise, retain",
          body: "An expert reviews low-similarity cases; validated cases are saved back to the case base.",
        },
        {
          title: "Serve and test",
          body: "FastAPI endpoints for symptoms, diagnosis, and cases; Next.js frontend; Docker Compose; tests for RBR, CBR, and the hybrid engine.",
        },
      ],
      code: [
        { label: "Hybrid engine", path: "backend/hybrid_engine.py" },
        { label: "Rules", path: "backend/data/rules.json" },
        { label: "Case base", path: "backend/data/case_base.json" },
        { label: "Symptom weights", path: "backend/data/symptom_weights.json" },
        { label: "Hybrid tests", path: "tests/test_hybrid.py" },
      ],
      outcome: [
        "Hybrid RBR + CBR engine",
        "JSON knowledge base with rules, cases, and weights",
        "Expert retain workflow",
        "Three test files and Docker Compose",
      ],
      contribution:
        "Helped develop the hybrid diagnosis pipeline and validated the rule set and case data directly with a nutritionist.",
      limit:
        "Small case base; not clinically validated; a course prototype, not a medical device.",
      note: "Team project. The public repository is owned by a teammate; the commit history is centralized under the team lead. My contribution is described above and is not visible as individual commits.",
    },
  },
  {
    slug: "ruang-puisi",
    title: "Ruang Puisi",
    category: "Engineering",
    year: "2026",
    summary:
      "Event-driven poetry platform: six APIs, seven workers, RabbitMQ, Redis, MySQL.",
    role: "Backend and platform",
    team: "Kelompok A",
    stack: ["FastAPI", "RabbitMQ", "Redis", "MySQL", "Docker"],
    repo: "https://github.com/crispyrinux/poetry-app",
    featured: false,
    contribution:
      "Deployment configuration, API documentation, smoke tests, and load-test evidence.",
  },
  {
    slug: "tb-detection",
    title: "TB Detection from X-Ray",
    category: "CV",
    year: "2025",
    summary:
      "Hierarchical shape + GLCM texture features, SVM, and a Streamlit demo. Recall 90% on the Shenzhen dataset.",
    role: "Feature extraction and evaluation; 17 commits, top contributor",
    team: "PCD Kelompok 4",
    stack: ["OpenCV", "GLCM", "SVM", "Streamlit"],
    repo: "https://github.com/cebskie/PCD-project-keren",
    featured: false,
    contribution:
      "Built the Streamlit app, tested prediction on user input, fixed pipeline logic, and organized the repository.",
  },
  {
    slug: "weather-anomaly",
    title: "Weather Anomaly Detection",
    category: "Analysis",
    year: "2026",
    summary:
      "Isolation Forest + SHAP for extreme weather in Sleman, with a leakage audit.",
    role: "Anomaly detection and explainability",
    team: "Kelompok 5",
    stack: ["Isolation Forest", "SHAP", "scikit-learn"],
    featured: false,
    note: "No public repository. Written as an audit and learning project because the pipeline audit found critical leakage.",
  },
  {
    slug: "checkthat",
    title: "CheckThat! Subjectivity",
    category: "NLP",
    year: "2026",
    summary:
      "Multilingual subjectivity detection with transformer baselines and ablations.",
    role: "Modeling and evaluation",
    team: "Deep Learning course",
    stack: ["Transformers", "PyTorch", "NLP"],
    repo: "https://github.com/Larc-n/CheckThat-Task-1-Subjectivity",
    featured: false,
  },
  {
    slug: "millionaire",
    title: "Millionaire Prediction",
    category: "ML",
    year: "2026",
    summary: "MLP binary classification on 100k rows and 274 habit features.",
    role: "Team mini project",
    team: "Deep Learning course",
    stack: ["TensorFlow", "Keras", "scikit-learn"],
    repo: "https://github.com/Kenzi-GIT/Dip-Lerning",
    featured: false,
  },
  {
    slug: "wrong-way",
    title: "Wrong-Way Driving Detection",
    category: "CV",
    year: "2026",
    summary:
      "YOLOv8 + DeepSORT + MBCDD for real-time wrong-way driving detection on Yogyakarta CCTV.",
    role: "Computer vision pipeline",
    team: "CV Final Project Kelompok 1",
    stack: ["YOLOv8", "DeepSORT", "OpenCV"],
    repo: "https://github.com/Kenzi-GIT/CV_FinalProject_Kelompok-1",
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const caseStudyProjects = projects.filter(
  (project) => project.featured && project.caseStudy,
);

export const categories = [
  "All",
  "Analysis",
  "AI",
  "NLP",
  "CV",
  "ML",
  "Engineering",
] as const;

export type CategoryFilter = (typeof categories)[number];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function repoFileUrl(repo: string, path: string) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${repo}/blob/main/${encoded}`;
}
