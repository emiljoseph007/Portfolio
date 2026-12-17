export type ProjectCategory =
  | 'Machine Learning'
  | 'Analytics & Viz'
  | 'Optimization'
  | 'CV & NLP';

export type OrbitCardVariant = 'cream' | 'olive';

export type DataArtVariant =
  | 'polar-seasonal'
  | 'topo-network'
  | 'shap-attribution'
  | 'anomaly-waveform'
  | 'vision-patch'
  | 'polar-cluster';

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  keyMetric: string;
  category: ProjectCategory;
  year: string;
  orbitVariant: OrbitCardVariant;
  yOffset: number;
  artVariant: DataArtVariant;
  imageUrl?: string;
  problemStatement: string;
  methodology: string;
  architectureHighlights: string[];
  metrics: [ProjectMetric, ProjectMetric, ProjectMetric];
  stack: string[];
  githubUrl: string;
  demoUrl: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SocialLink {
  name: 'GitHub' | 'LinkedIn' | 'Kaggle' | 'X';
  handle: string;
  url: string;
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface ResumeExperienceHighlight {
  title: string;
  context: string;
  period: string;
  bullets: string[];
}

export const PROFILE = {
  name: 'Emil Joseph',
  wordmark: 'EMIL JOSEPH',
  role: 'Data Scientist',
  eyebrow: 'DATA SCIENTIST • ML & ANALYTICS',
  email: 'hello@emiljoseph.dev',
  location: 'Remote / Global',
  availability: 'Available for Collaborations',
  heroHeadlineLine1: 'Shaping raw data',
  heroHeadlineLine2Prefix: 'into ',
  heroHeadlineLine2Accent: 'clear insight.',
  heroSubheadline:
    'Emil Joseph — Data Scientist engineering predictive models, statistical pipelines, and decision-ready intelligence from complex real-world data.',
  bio:
    'I bridge statistical theory and production engineering—building forecasting engines, explainable risk classifiers, and mathematical optimization pipelines that hold up under noisy real-world distributions.',
  heroMetadata: [
    { label: 'FOCUS', value: 'Machine Learning & Optimization' },
    { label: 'CORE STACK', value: 'Python • SQL • PyTorch • Scikit' },
    { label: 'APPROACH', value: 'Statistical Rigor to Production' },
    { label: 'STATUS', value: 'Available for Collaborations' },
  ],
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    handle: '@emiljoseph',
    url: 'https://github.com/emiljoseph',
  },
  {
    name: 'LinkedIn',
    handle: 'in/emiljoseph',
    url: 'https://linkedin.com/in/emiljoseph',
  },
  {
    name: 'Kaggle',
    handle: 'kaggle/emiljoseph',
    url: 'https://kaggle.com/emiljoseph',
  },
  {
    name: 'X',
    handle: '@emiljoseph_ds',
    url: 'https://x.com/emiljoseph_ds',
  },
];

export const CORE_STACK: string[] = [
  'Python',
  'SQL',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'PyTorch',
  'PostgreSQL',
  'FastAPI',
  'Power BI',
  'Git',
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Predictive Modeling & Machine Learning',
    summary:
      'Time-series forecasting, gradient boosting, SHAP explainability, and disciplined walk-forward cross-validation.',
    deliverables: [
      'Hierarchical & multi-horizon forecasting (LightGBM, Prophet, Temporal Fusion)',
      'Calibrated classification & survival models with SHAP feature attribution',
      'Leakage-proof feature stores and automated out-of-time validation gates',
    ],
  },
  {
    index: '02',
    title: 'Statistical Analysis & Optimization',
    summary:
      'Hypothesis testing, causal modeling, logistics & operations optimization, and quantitative decision frameworks.',
    deliverables: [
      'Mixed-integer linear programming (MILP) & heuristic vehicle routing solvers',
      'Bayesian A/B experimentation, uplift estimation, and variance reduction',
      'Multivariate drift monitoring with Population Stability Index & KS bounds',
    ],
  },
  {
    index: '03',
    title: 'Data Pipelines & Visual Storytelling',
    summary:
      'End-to-end Python/SQL ETL, low-latency analytical APIs, and executive-ready visual intelligence.',
    deliverables: [
      'Incremental SQL + DuckDB / PostgreSQL warehouse modeling and data contracts',
      'FastAPI inference microservices with deterministic schema validation',
      'Interactive Power BI and web analytical surfaces built for operational clarity',
    ],
  },
];

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Machine Learning',
  'Analytics & Viz',
  'Optimization',
  'CV & NLP',
];

export const PROJECTS: Project[] = [
  {
    id: 'agripulse',
    index: '01',
    title: 'AgriPulse',
    tagline: 'Crop price forecasting & regional polar analytics',
    keyMetric: '4.2% MAPE',
    category: 'Analytics & Viz',
    year: '2026',
    orbitVariant: 'cream',
    yOffset: -22,
    artVariant: 'polar-seasonal',
    problemStatement:
      'Regional agricultural cooperatives faced severe price volatility across 14 staple commodities due to fragmented mandi arrivals, monsoon anomalies, and static trailing averages that missed harvest inflection points by 2–3 weeks.',
    methodology:
      'Engineered a multi-horizon hierarchical forecasting engine fusing daily arrival volumes, satellite rainfall indices, and lag-encoded seasonality into quantile-calibrated LightGBM ensembles, paired with an interactive polar seasonal variance explorer.',
    architectureHighlights: [
      'Rolling origin cross-validation across 60+ regional markets with zero future leakage',
      'Fourier harmonic seasonality decomposition combined with IMD precipitation anomalies',
      'Quantile prediction intervals (P10 / P50 / P90) exposed via PostgreSQL + FastAPI',
    ],
    metrics: [
      {
        label: '14-DAY MAPE',
        value: '4.2%',
        context: 'Down from 11.8% seasonal naive baseline',
      },
      {
        label: 'COVERAGE',
        value: '42 Markets',
        context: '14 staple crops tracked daily',
      },
      {
        label: 'FORECAST GAIN',
        value: '+38% R²',
        context: 'During volatile harvest shifts',
      },
    ],
    stack: ['Python', 'LightGBM', 'Pandas', 'PostgreSQL', 'FastAPI', 'Power BI'],
    githubUrl: 'https://github.com/emiljoseph/agripulse-forecasting',
    demoUrl: 'https://agripulse-demo.emiljoseph.dev',
  },
  {
    id: 'routeoptima',
    index: '02',
    title: 'RouteOptima',
    tagline: 'Last-mile logistics & fleet routing optimization',
    keyMetric: '-18.4% Transit Cost',
    category: 'Optimization',
    year: '2026',
    orbitVariant: 'olive',
    yOffset: 16,
    artVariant: 'topo-network',
    problemStatement:
      'Multi-depot dispatchers relied on manual zone assignments that ignored dynamic road congestion, vehicle weight constraints, and strict delivery time windows—driving high deadhead mileage and missed SLA tiers.',
    methodology:
      'Formulated a Capacitated Vehicle Routing Problem with Time Windows (CVRPTW) solved via Google OR-Tools guided local search, seeded with spatiotemporal travel-time matrices predicted by gradient-boosted edge weights.',
    architectureHighlights: [
      'Historical GPS telemetry aggregated into hourly speed-profile road graph priors',
      'Two-stage Clarke-Wright savings initialization + Guided Local Search refinement',
      'Automated scenario re-solver handling rush-hour mid-shift order injections in < 1.8s',
    ],
    metrics: [
      {
        label: 'TRANSIT COST',
        value: '-18.4%',
        context: 'Across 1,200 daily stop manifests',
      },
      {
        label: 'ON-TIME SLA',
        value: '97.6%',
        context: 'Up from 86.2% manual dispatch',
      },
      {
        label: 'SOLVE LATENCY',
        value: '1.4s',
        context: 'Per 180-stop regional cluster',
      },
    ],
    stack: ['Python', 'OR-Tools', 'NetworkX', 'NumPy', 'PostgreSQL', 'FastAPI'],
    githubUrl: 'https://github.com/emiljoseph/routeoptima-vrp',
    demoUrl: 'https://routeoptima.emiljoseph.dev',
  },
  {
    id: 'churnlens',
    index: '03',
    title: 'ChurnLens',
    tagline: 'Explainable XGBoost + SHAP retention engine',
    keyMetric: '0.91 ROC-AUC',
    category: 'Machine Learning',
    year: '2026',
    orbitVariant: 'cream',
    yOffset: 24,
    artVariant: 'shap-attribution',
    problemStatement:
      'Subscription growth teams lacked early warning signals before B2B accounts silently contracted, while opaque black-box propensity scores prevented customer success managers from taking targeted retention action.',
    methodology:
      'Built an isotonic-calibrated XGBoost survival and churn classifier on rolling behavioral telemetry (feature adoption decay, ticket sentiment, seat utilization), outputting per-account SHAP reason codes ranked by intervention ROI.',
    architectureHighlights: [
      'Temporal cohort splits preventing target leakage across renewal cycles',
      'TreeSHAP attribution translated into human-readable churn risk drivers',
      'Decile uplift modeling isolating persuadable accounts from lost causes',
    ],
    metrics: [
      {
        label: 'DISCRIMINATION',
        value: '0.91 AUC',
        context: 'Validated on 6-month holdout cohorts',
      },
      {
        label: 'BRIER SCORE',
        value: '0.074',
        context: 'Post-isotonic probability calibration',
      },
      {
        label: 'TOP-DECILE LIFT',
        value: '4.6x',
        context: 'Precision@10% retention outreach',
      },
    ],
    stack: ['Python', 'XGBoost', 'SHAP', 'Scikit-learn', 'SQL', 'Power BI'],
    githubUrl: 'https://github.com/emiljoseph/churnlens-shap',
    demoUrl: 'https://churnlens.emiljoseph.dev',
  },
  {
    id: 'signalvault',
    index: '04',
    title: 'SignalVault',
    tagline: 'Real-time statistical drift & anomaly detector',
    keyMetric: '99.2% Precision',
    category: 'Machine Learning',
    year: '2025',
    orbitVariant: 'olive',
    yOffset: -18,
    artVariant: 'anomaly-waveform',
    problemStatement:
      'High-frequency sensor and transaction pipelines suffered silent covariate shifts and burst anomalies that degraded downstream scoring models hours before static threshold alerts ever fired.',
    methodology:
      'Designed a streaming statistical monitoring engine combining Robust Seasonal-Trend STL decomposition, Isolation Forest scoring, and rolling Wasserstein + PSI drift tests with adaptive conformal control bands.',
    architectureHighlights: [
      'Vectorized sliding-window z-score + EVT (Extreme Value Theory) tail thresholding',
      'Feature-level Population Stability Index (PSI) & KS distribution auditing',
      'Sub-15ms scoring endpoint suppressing transient noise spikes via EWMA hysteresis',
    ],
    metrics: [
      {
        label: 'ALERT PRECISION',
        value: '99.2%',
        context: 'False-positive rate cut by 79%',
      },
      {
        label: 'INFERENCE P99',
        value: '11.4 ms',
        context: 'At 4,500 events/sec throughput',
      },
      {
        label: 'MEAN LEAD TIME',
        value: '42 min',
        context: 'Earlier than static threshold rules',
      },
    ],
    stack: ['Python', 'Scikit-learn', 'NumPy', 'SciPy', 'FastAPI', 'PostgreSQL'],
    githubUrl: 'https://github.com/emiljoseph/signalvault-drift',
    demoUrl: 'https://signalvault.emiljoseph.dev',
  },
  {
    id: 'cropvision-ai',
    index: '05',
    title: 'CropVision AI',
    tagline: 'Lightweight CNN plant pathology diagnostics',
    keyMetric: '94.6% Top-1 Acc',
    category: 'CV & NLP',
    year: '2026',
    orbitVariant: 'cream',
    yOffset: -8,
    artVariant: 'vision-patch',
    problemStatement:
      'Field agronomists needed rapid foliar disease triage in low-connectivity rural areas where heavy cloud vision transformers failed to run on budget mobile hardware.',
    methodology:
      'Trained a compact ConvNeXt-Tiny / MobileNetV3 distillation pipeline in PyTorch across 38 crop pathology classes with illumination-invariant augmentations, Grad-CAM lesion localization, and INT8 quantization.',
    architectureHighlights: [
      'Knowledge distillation from ConvNeXt-Small teacher into 4.1 MB mobile student',
      'Grad-CAM spatial activation maps verifying lesion focus rather than background soil',
      'Confidence calibration with out-of-distribution entropy rejection gate',
    ],
    metrics: [
      {
        label: 'VALIDATION ACC',
        value: '94.6%',
        context: 'Across 38 foliar disease classes',
      },
      {
        label: 'MODEL FOOTPRINT',
        value: '4.1 MB',
        context: 'INT8 quantized ONNX export',
      },
      {
        label: 'EDGE INFERENCE',
        value: '28 ms',
        context: 'CPU execution without GPU fallback',
      },
    ],
    stack: ['PyTorch', 'TorchVision', 'ONNX', 'Python', 'OpenCV', 'FastAPI'],
    githubUrl: 'https://github.com/emiljoseph/cropvision-cnn',
    demoUrl: 'https://cropvision.emiljoseph.dev',
  },
  {
    id: 'sentimentflow',
    index: '06',
    title: 'SentimentFlow',
    tagline: 'Multi-source NLP macro market sentiment index',
    keyMetric: '120k+ Docs/Day',
    category: 'CV & NLP',
    year: '2025',
    orbitVariant: 'olive',
    yOffset: 20,
    artVariant: 'polar-cluster',
    problemStatement:
      'Macro research desks struggled to quantify narrative shifts across earnings transcripts, central bank releases, and financial news wires without noisy keyword heuristics or duplicate syndicate inflation.',
    methodology:
      'Implemented an asynchronous ingestion and embedding pipeline clustering deduplicated news streams via HDBSCAN + UMAP projections, scored by domain-tuned FinBERT polarity heads to produce sector-weighted sentiment indices.',
    architectureHighlights: [
      'MinHash LSH near-duplicate removal collapsing syndicated wire reprints by 61%',
      'Domain-calibrated FinBERT stance scoring (hawkish/dovish & bullish/bearish)',
      'Topic-clustered polar embedding map tracking emerging narrative velocity',
    ],
    metrics: [
      {
        label: 'DAILY VOLUME',
        value: '120k+ Docs',
        context: 'Deduplicated across 18 news feeds',
      },
      {
        label: 'MACRO F1 SCORE',
        value: '0.89',
        context: 'Benchmarked on Financial PhraseBank',
      },
      {
        label: 'REGIME LEAD',
        value: '+1.6 Days',
        context: 'Granger-causal volatility correlation',
      },
    ],
    stack: ['PyTorch', 'Transformers', 'Python', 'UMAP', 'PostgreSQL', 'SQL'],
    githubUrl: 'https://github.com/emiljoseph/sentimentflow-nlp',
    demoUrl: 'https://sentimentflow.emiljoseph.dev',
  },
];

export const RESUME_DATA = {
  headline: 'Data Scientist • Predictive Modeling, Statistical Optimization & ML Engineering',
  summary:
    'Data Scientist specializing in end-to-end machine learning, time-series forecasting, mathematical optimization, and explainable analytics. Proven track record translating noisy telemetry, transactional logs, and unstructured text into calibrated, production-grade systems.',
  education: [
    {
      degree: 'B.Sc. / Specialized Program in Data Science & Applied Statistics',
      institution: 'Institute of Data & Quantitative Sciences',
      period: '2022 — 2026',
      focus: 'Statistical Learning, Optimization Theory, Deep Learning, Database Systems',
    },
  ] as ResumeEducation[],
  competencies: [
    {
      group: 'Machine Learning & AI',
      items:
        'XGBoost, LightGBM, PyTorch, Scikit-learn, SHAP Explainability, Time-Series Forecasting, Anomaly Detection, CNN Distillation, FinBERT NLP',
    },
    {
      group: 'Statistics & Optimization',
      items:
        'Bayesian Inference, Hypothesis Testing, Survival & Uplift Modeling, MILP & VRP Solvers (OR-Tools), Drift Auditing (PSI/KS/Wasserstein)',
    },
    {
      group: 'Data Engineering & Delivery',
      items:
        'Python, SQL (PostgreSQL), Pandas, NumPy, SciPy, FastAPI, ONNX Runtime, Power BI, Git, Automated Validation Pipelines',
    },
  ],
  highlights: [
    {
      title: 'AgriPulse — Multi-Horizon Agricultural Price Forecasting',
      context: 'Analytics & Forecasting System',
      period: '2026',
      bullets: [
        'Reduced 14-day commodity price MAPE to 4.2% across 42 regional markets using quantile LightGBM and monsoon anomaly features.',
        'Delivered P10/P50/P90 uncertainty bounds and seasonal polar analytics consumed by cooperative procurement planners.',
      ],
    },
    {
      title: 'RouteOptima — Spatiotemporal Fleet Routing Engine',
      context: 'Operations Research & Optimization',
      period: '2026',
      bullets: [
        'Cut last-mile transit cost by 18.4% and boosted on-time SLA compliance to 97.6% via OR-Tools CVRPTW optimization.',
        'Built dynamic travel-time edge priors and sub-2-second re-routing for mid-shift dispatch changes.',
      ],
    },
    {
      title: 'ChurnLens & SignalVault — Risk Calibration & Drift Ops',
      context: 'Production ML & Reliability',
      period: '2025 — 2026',
      bullets: [
        'Engineered an explainable XGBoost + TreeSHAP retention engine achieving 0.91 ROC-AUC and 4.6x top-decile outreach lift.',
        'Built a real-time statistical drift detector sustaining 99.2% alert precision at 11.4 ms P99 scoring latency.',
      ],
    },
  ] as ResumeExperienceHighlight[],
};
