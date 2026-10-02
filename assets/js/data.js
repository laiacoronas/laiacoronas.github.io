window.PORTFOLIO_DATA = {
  site: {
    name: "Laia Coronas",
    fullName: "Laia Coronas Sala",
    tagline: "AI × Medicine × Translational Research",
    location: "San Francisco Bay Area",
    email: "lclaiacoronas@gmail.com",
    github: "https://github.com/laiacoronas",
    linkedin: "https://www.linkedin.com/in/laia-coronas/",
    scholar: "https://scholar.google.com/scholar?q=%22Laia+Coronas+Sala%22",
    intro: "Biomedical engineer and data scientist developing machine-learning methods and medical technologies for clinically meaningful problems.",
    subintro: "My work spans computational oncology, biomedical NLP, molecular modeling, physiological signal analysis and translational medical-device development."
  },

  nav: [
    {label: "Home", href: "/"},
    {label: "Research", href: "/research/"},
    {label: "Builds", href: "/builds/"},
    {label: "Publications", href: "/publications/"},
    {label: "Experience", href: "/experience/"},
    {label: "About", href: "/about/"},
    {label: "CV", href: "/cv/"}
  ],

  researchInterests: [
    {title: "Multimodal Clinical AI", text: "Models that combine imaging, text, physiological signals and molecular data."},
    {title: "Precision Oncology", text: "Patient stratification, treatment-response prediction and longitudinal disease modeling."},
    {title: "Robust & Interpretable ML", text: "External validation, generalization and clinically meaningful explanations."},
    {title: "Clinical Translation", text: "Moving algorithms and technologies from retrospective performance toward real-world evaluation."}
  ],

  highlights: [
    {kicker: "Fulbright", title: "Fulbright Scholar", text: "Graduate training in translational medicine at UC Berkeley–UCSF."},
    {kicker: "Research", title: "AI + Biomedical Engineering", text: "Projects across oncology, NLP, quantum molecular science and physiological sensing."},
    {kicker: "Open science", title: "Peer-reviewed work + datasets", text: "Published research and reusable computational resources for molecular modeling."},
    {kicker: "Translation", title: "Medical technology development", text: "Hands-on prototyping, benchtop validation, usability research and clinical-study preparation."}
  ],

  latest: [
    {date: "2026", text: "Completed the MSc in Health Data Science with a thesis on NLP for dementia detection."},
    {date: "2026", text: "Continued R&D work in the Bay Area across medical devices and physiological signal analysis."},
    {date: "2026", text: "Advanced SteamClave, a low-resource sterilization initiative, toward bench validation and field translation."},
    {date: "2025", text: "Published QMProt and a scalable quantum strategy for large proteins in Electronics."}
  ],

  research: [
    {
      id: "precision-oncology",
      title: "AI for Precision Oncology",
      subtitle: "Predicting immunotherapy response from CT-derived radiomic biomarkers",
      year: "2023–2024",
      institution: "Vall d’Hebron Institute of Oncology",
      image: "/assets/img/precision-oncology.svg",
      featured: true,
      categories: ["AI/ML", "Oncology", "Medical Imaging"],
      summary: "Developed and benchmarked machine-learning pipelines using CT-derived radiomic and clinical biomarkers to predict response to immune checkpoint inhibitors in solid tumors.",
      problem: "Immune checkpoint inhibitors can produce durable responses, but only a subset of patients benefit. Non-invasive imaging biomarkers could help identify response patterns before treatment decisions are made.",
      question: "Can quantitative features extracted from routine CT imaging improve prediction of immunotherapy response in patients with solid tumors?",
      approach: [
        "Curated and preprocessed radiomic and clinical features from a retrospective oncology cohort.",
        "Benchmarked feature-selection and classification strategies, including regularized linear models and nonlinear machine-learning methods.",
        "Used cross-validation and explainability analyses to evaluate model stability and identify predictive feature patterns.",
        "Framed the work around generalization limits and the need for external validation in clinical AI."
      ],
      result: "Best-performing radiomics pipeline achieved an internal AUC around 0.74 in the final study configuration.",
      contribution: "End-to-end ML workflow design, preprocessing, feature selection, model benchmarking, evaluation, interpretation and dissertation writing.",
      outputs: [
        {label: "GitHub", href: "https://github.com/laiacoronas/predicting_immunotherapy_response"},
        {label: "Thesis / add PDF", href: "#"}
      ]
    },
    {
      id: "dementia-nlp",
      title: "Detecting Dementia Through Dialogue",
      subtitle: "Natural-language representations for dementia screening from spontaneous speech",
      year: "2026",
      institution: "MSc Health Data Science",
      image: "/assets/img/dementia-nlp.svg",
      featured: true,
      categories: ["AI/ML", "NLP", "Clinical AI"],
      summary: "Compared handcrafted linguistic features, TF-IDF, word embeddings and transformer-based representations for dementia classification, with emphasis on interpretability and external validation.",
      problem: "Language changes can be detectable early in cognitive decline, but models that perform well on a single dataset may not generalize across cohorts and recording conditions.",
      question: "Which linguistic representations are most useful for discriminating dementia from healthy aging, and how robust are those signals outside the development dataset?",
      approach: [
        "Built reproducible transcript-processing pipelines for clinical dialogue data.",
        "Compared handcrafted linguistic features, TF-IDF, Word2Vec, transformer embeddings and modern embedding APIs.",
        "Benchmarked logistic regression, SVM, random forest and gradient-boosting classifiers.",
        "Used SHAP, UMAP/PCA and external validation to study interpretability and generalization."
      ],
      result: "Internal performance was strong, while external testing exposed substantial domain-shift limitations — a key result that shaped the thesis conclusions.",
      contribution: "Research question, data cleaning, representation pipelines, model benchmarking, external validation, interpretability analysis and dissertation writing.",
      outputs: [
        {label: "Add thesis PDF", href: "#"},
        {label: "Add code repository", href: "#"}
      ]
    },
    {
      id: "quantum-proteins",
      title: "Quantum Molecular Modeling for Proteins",
      subtitle: "Fragmentation, resource estimation and reusable molecular datasets",
      year: "2023–2025",
      institution: "Lighthouse Disruptive Innovation Group",
      image: "/assets/img/quantum-proteins.svg",
      featured: true,
      categories: ["Computational Biology", "Quantum", "AI/ML"],
      summary: "Developed a fragmentation-based strategy for scaling quantum molecular calculations toward larger biomolecules and released QMProt, a reusable dataset of quantum properties for protein fragments.",
      problem: "Direct quantum simulation of biologically relevant molecules rapidly becomes computationally intractable on current hardware.",
      question: "Can protein-level quantum properties be approximated through chemically informed fragmentation and reassembly while preserving useful accuracy and reducing computational requirements?",
      approach: [
        "Represented proteins as reusable molecular fragments aligned with amino-acid structure.",
        "Computed and organized quantum-mechanical and physicochemical properties for reusable molecular components.",
        "Evaluated fragmentation and reassembly strategies against whole-molecule calculations on tractable peptide systems.",
        "Modeled computational-resource scaling for larger biologically relevant systems."
      ],
      result: "The work produced peer-reviewed publications, an arXiv preprint and QMProt, a dataset covering 45 molecules and all 20 essential amino acids.",
      contribution: "Computational research, dataset construction, modeling, validation, code, figures and manuscript preparation.",
      outputs: [
        {label: "QMProt paper", href: "https://doi.org/10.3390/electronics14142825"},
        {label: "Large-protein paper", href: "https://doi.org/10.3390/electronics14132601"},
        {label: "Fragmentation preprint", href: "https://arxiv.org/abs/2501.03766"},
        {label: "Code", href: "https://github.com/laiacoronas/protein_fragmentation"}
      ]
    },
    {
      id: "hemodynamics",
      title: "Non-invasive Hemodynamic Modeling",
      subtitle: "Physiological signal processing and exploratory modeling for cardiac-output estimation",
      year: "2026–present",
      institution: "Theranova / Respirix",
      image: "/assets/img/hemodynamics.svg",
      featured: true,
      categories: ["Signal Processing", "Clinical AI", "Physiology"],
      summary: "Built analysis pipelines for airway-pressure oscillations, ECG and clinical reference measurements to explore non-invasive hemodynamic estimation under real-world physiological variability.",
      problem: "Hemodynamic monitoring often requires invasive or costly technologies. Physiological signals collected non-invasively may contain useful information, but their relationship with reference measurements is confounded by respiratory, temporal and patient-specific effects.",
      question: "What reproducible signal-processing and validation strategies are needed to test whether non-invasive oscillatory signals can contribute to hemodynamic estimation?",
      approach: [
        "Developed preprocessing pipelines for pressure and ECG signals.",
        "Explored amplitude, RMS, detrending, lag structure and heart-rate-adjusted associations.",
        "Built patient-level validation analyses rather than relying only on pooled correlations.",
        "Created lightweight dashboards and analysis notebooks for reproducible review."
      ],
      result: "Exploratory analyses highlighted strong patient-level heterogeneity and the importance of locked validation, lag sensitivity and confounder control.",
      contribution: "Signal preprocessing, exploratory statistics, validation design, visualization and internal analytical tooling.",
      outputs: [
        {label: "Confidential project — summary only", href: "#"}
      ]
    }
  ],

  builds: [
    {
      id: "steamclave",
      title: "SteamClave",
      subtitle: "Low-cost sterilization system for resource-limited settings",
      year: "2026–present",
      image: "/assets/img/steamclave.svg",
      featured: true,
      categories: ["Devices", "Global Health", "Prototyping"],
      summary: "A low-cost sterilization initiative focused on adapting accessible pressure-cooker hardware into a validated steam-sterilization workflow for low-resource environments.",
      details: [
        "System integration around accessible off-the-shelf hardware.",
        "Temperature/pressure monitoring and cycle-validation planning.",
        "Bench testing before a planned field pilot with clinical collaborators.",
        "Early nonprofit and implementation planning."
      ],
      note: "Public-facing summary only. Add photographs, validation plots and field-pilot updates as they become appropriate to share."
    },
    {
      id: "feeding-test-rig",
      title: "Automated Feeding Test Rig",
      subtitle: "Benchtop system for evaluating early-stage feeding-device prototypes",
      year: "2026",
      image: "/assets/img/feeding-rig.svg",
      featured: true,
      categories: ["Devices", "Arduino", "Experimental Design"],
      summary: "Designed a modular benchtop setup combining controlled mechanical motion, pressure sensing and force measurements to compare prototype behavior under repeatable conditions.",
      details: [
        "Arduino-controlled mechanical actuation for repeatable cyclic motion.",
        "Pressure, force and load sensing integrated into a MATLAB-based logging workflow.",
        "Designed around rapid iteration and comparison of prototype changes.",
        "Used to identify leakage, air-trapping and interface-design failure modes."
      ],
      note: "Keep proprietary geometry and unpublished IP out of the public version; use simplified diagrams or de-identified photos."
    },
    {
      id: "cad-iteration",
      title: "CAD & Design Iteration",
      subtitle: "From prototype observations to manufacturable geometry",
      year: "2026",
      image: "/assets/img/cad-iteration.svg",
      featured: true,
      categories: ["CAD", "Design", "Prototyping"],
      summary: "A place to show selected non-confidential CAD exercises, design iterations, fixtures, manufacturing drawings and prototype-to-test loops.",
      details: [
        "SolidWorks part and assembly modeling.",
        "Design-for-manufacture iteration with external vendors.",
        "2D drawing preparation and design-history documentation.",
        "Comparison of geometry variants against benchtop observations."
      ],
      note: "Use only designs you own or have permission to publish. Replace the placeholder visual with public or recreated geometry."
    },
    {
      id: "signal-dashboard",
      title: "Physiological Signal Analysis Dashboard",
      subtitle: "Rapid review of preprocessing, time alignment and patient-level trends",
      year: "2026",
      image: "/assets/img/signal-dashboard.svg",
      featured: false,
      categories: ["Software", "Signal Processing", "Visualization"],
      summary: "Exploratory visualization tooling for synchronized physiological signals and derived metrics, designed to make analysis assumptions easy to inspect.",
      details: [
        "Signal filtering and derived-metric visualization.",
        "Time alignment and lag exploration.",
        "Patient-level views rather than only cohort aggregates.",
        "Reusable plots for technical reviews and iteration."
      ],
      note: "Replace synthetic screenshots with de-identified or simulated data before publishing."
    },
    {
      id: "ml-benchmarks",
      title: "ML Benchmarking Templates",
      subtitle: "Reusable evaluation patterns for small biomedical datasets",
      year: "2024–2026",
      image: "/assets/img/ml-benchmarks.svg",
      featured: false,
      categories: ["Software", "AI/ML", "Coursework"],
      summary: "Reusable patterns for leakage-safe preprocessing, nested validation, baseline comparison, explainability and external-validation reporting.",
      details: [
        "Pipeline-based preprocessing to reduce information leakage.",
        "Model families ranging from regularized linear baselines to tree ensembles and embeddings.",
        "Calibration, class-imbalance and threshold-analysis hooks.",
        "Designed for reuse across radiomics, NLP and tabular biomedical datasets."
      ],
      note: "This is an ideal place to publish a clean standalone repo later."
    },
    {
      id: "side-projects",
      title: "Experiments & Side Projects",
      subtitle: "Small builds, paper reproductions and curiosity-driven experiments",
      year: "Ongoing",
      image: "/assets/img/side-projects.svg",
      featured: false,
      categories: ["Personal", "Coursework", "Experiments"],
      summary: "A flexible space for smaller projects that are worth showing but do not belong in the main research portfolio.",
      details: [
        "Weekend hardware or sensing experiments.",
        "Course projects with a tangible technical output.",
        "Paper reproductions and model re-implementations.",
        "Small visualizations, algorithms or data tools."
      ],
      note: "Keep this selective: the goal is to show curiosity and craft, not every assignment you have completed."
    }
  ],

  publications: {
    peerReviewed: [
      {
        year: "2025",
        title: "QMProt: A Comprehensive Dataset of Quantum Properties for Proteins",
        authors: "Laia Coronas Sala, Parfait Atchade-Adelomou",
        venue: "Electronics, 14(14), 2825",
        links: [
          {label: "Paper", href: "https://doi.org/10.3390/electronics14142825"},
          {label: "MIT Media Lab", href: "https://www.media.mit.edu/publications/qmprot-a-comprehensive-dataset-of-quantum-properties-for-proteins/"}
        ]
      },
      {
        year: "2025",
        title: "A Quantum Strategy for the Simulation of Large Proteins: From Fragmentation in Small Proteins to Scalability in Complex Systems",
        authors: "Parfait Atchade-Adelomou, Laia Coronas Sala",
        venue: "Electronics, 14(13), 2601",
        links: [
          {label: "Paper", href: "https://doi.org/10.3390/electronics14132601"}
        ]
      }
    ],
    preprints: [
      {
        year: "2025",
        title: "Efficient Protein Ground State Energy Computation via Fragmentation and Reassembly",
        authors: "Laia Coronas Sala, Parfait Atchade-Adelomou",
        venue: "arXiv:2501.03766",
        links: [
          {label: "arXiv", href: "https://arxiv.org/abs/2501.03766"},
          {label: "Code", href: "https://github.com/laiacoronas/protein_fragmentation"}
        ]
      }
    ],
    resources: [
      {
        year: "2025",
        title: "QMProt dataset",
        authors: "Quantum-mechanical and physicochemical data for protein fragments and amino-acid components",
        venue: "Open research resource",
        links: [
          {label: "Paper", href: "https://doi.org/10.3390/electronics14142825"},
          {label: "PennyLane profile", href: "https://pennylane.ai/profile/laiacoronas"}
        ]
      }
    ],
    theses: [
      {
        year: "2026",
        title: "Detecting Dementia Through Dialogue: A Natural Language Processing Approach",
        authors: "MSc Health Data Science thesis",
        venue: "Add institutional repository / PDF link",
        links: []
      },
      {
        year: "2024",
        title: "Prediction of Immune Checkpoint Inhibitors Response in Solid Tumors Using Radiomic Biomarkers",
        authors: "BSc Biomedical Engineering thesis",
        venue: "University of Barcelona",
        links: [
          {label: "Code", href: "https://github.com/laiacoronas/predicting_immunotherapy_response"}
        ]
      }
    ]
  },

  experience: [
    {
      period: "2026–present",
      role: "R&D Engineer",
      organization: "Theranova / Respirix",
      location: "San Francisco Bay Area",
      text: "Medical-device R&D, physiological signal analysis, benchtop testing, usability research and translational development across early-stage clinical technologies."
    },
    {
      period: "2025–2026",
      role: "Master of Translational Medicine",
      organization: "UC Berkeley–UCSF",
      location: "Berkeley / San Francisco",
      text: "Graduate training at the intersection of engineering, medicine and commercialization; Fulbright Scholar and participant in sponsored translational projects."
    },
    {
      period: "2023–2026",
      role: "Machine Learning Engineer & Researcher",
      organization: "Lighthouse Disruptive Innovation Group",
      location: "Boston / Remote",
      text: "Quantum molecular modeling, biomedical machine learning, scientific software and peer-reviewed research."
    },
    {
      period: "2024–2026",
      role: "MSc Health Data Science",
      organization: "URV / UPC / UAB / UB",
      location: "Spain · Remote",
      text: "Advanced training in machine learning, statistics and biomedical data science; thesis on NLP-based dementia detection."
    },
    {
      period: "2023–2024",
      role: "Research Intern — Computational Radiomics",
      organization: "Vall d’Hebron Institute of Oncology",
      location: "Barcelona",
      text: "CT radiomics and machine learning for immunotherapy-response prediction in solid tumors."
    },
    {
      period: "2019–2024",
      role: "BSc Biomedical Sciences + BSc Biomedical Engineering",
      organization: "University of Barcelona",
      location: "Barcelona",
      text: "Dual scientific and engineering foundation spanning human biology, disease mechanisms, signal/data analysis and medical technology."
    }
  ],

  awards: [
    {title: "Fulbright Scholarship", text: "Graduate study and research in the United States."},
    {title: "Big Ideas Finalist", text: "Recognition and seed funding for SteamClave, a low-resource sterilization initiative."},
    {title: "Academic distinctions", text: "Selected distinctions in biomedical-science coursework; replace with the exact official wording you want displayed."}
  ],

  skills: [
    {group: "Machine learning", items: ["Python", "scikit-learn", "PyTorch / transformers", "XGBoost", "SHAP", "embeddings", "model validation"]},
    {group: "Biomedical data", items: ["Medical imaging / radiomics", "NLP", "physiological signals", "clinical datasets", "statistics"]},
    {group: "Engineering", items: ["MATLAB", "SolidWorks", "Arduino", "sensor integration", "benchtop test systems", "design controls"]},
    {group: "Research", items: ["Study design", "scientific writing", "IRB documentation", "external validation", "literature review"]}
  ]
};
