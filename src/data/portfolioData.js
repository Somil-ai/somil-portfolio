export const personalInfo = {
  name: "Somil Jain",
  shortName: "Somil",
  roles: [
    "AI & Full-Stack Developer",
    "Machine Learning & Deep Learning Specialist",
    "Computer Vision & Speech AI Builder",
    "Space Tech & Open Source Explorer"
  ],
  tagline: "Engineering intelligent autonomous AI systems, deep transformer models, and next-generation 3D full-stack applications.",
  bio: "I am an AI/ML and backend developer and B.Tech CSE (Artificial Intelligence) scholar at Teerthanker Mahaveer University. I build machine learning applications, computer vision tools, APIs, and web experiences. My experience includes AI/ML internships with Edunet Foundation, EliteTech, and Acmegrade, alongside training with ISRO, IIT Bombay, and NPTEL.",
  location: "Moradabad, Uttar Pradesh, India",
  university: "Teerthanker Mahaveer University (TMU)",
  degree: "B.Tech in Computer Science & Engineering (Specialization in AI)",
  graduationYear: "2026",
  email: "somiljain1006@gmail.com",
  socials: {
    github: "https://github.com/Somil-ai",
    linkedin: "https://www.linkedin.com/in/somil-jain-064970294/",
    twitter: "https://x.com/SOMILLOL1006"
  },
  stats: [
    { label: "GitHub Repositories", value: "26+", icon: "Github" },
    { label: "Verified Certifications", value: "41+", icon: "Award" },
    { label: "Internships & Bootcamps", value: "4+", icon: "Briefcase" },
    { label: "Hackathons & Challenges", value: "6+", icon: "Trophy" }
  ]
};

export const projects = [
  {
    id: "optiguard",
    title: "OptiGuard: AI Eye Strain Risk Prediction",
    category: "AI & Machine Learning",
    description: "An AI-powered computer vision health monitoring system that tracks eye blinking frequency, screen proximity distance, and ambient luminance in real time to calculate ergonomic risk scores and prevent digital eye strain.",
    tags: ["Python", "OpenCV", "MediaPipe", "Machine Learning", "HealthTech", "Streamlit/React"],
    githubUrl: "https://github.com/Somil-ai/OptiGuard-AI-Powered-Eye-Strain-Risk-Prediction-System",
    featured: true,
    highlight: "Computer Vision & Ergonomics AI",
    stars: 5,
    metrics: "Real-time 60fps tracking"
  },
  {
    id: "agriconnect",
    title: "Agriconnect / FarmEasy AI Ecosystem",
    category: "AI & Machine Learning",
    description: "Comprehensive smart agriculture advisory platform integrating convolutional neural networks for crop disease detection, soil moisture optimization, weather-adaptive yield forecasting, and market intelligence.",
    tags: ["Deep Learning", "CNN", "Python", "Flask", "React", "Crop Analytics"],
    githubUrl: "https://github.com/Somil-ai/Agriconnect",
    featured: true,
    highlight: "Smart Agriculture & Vision",
    stars: 4,
    metrics: "95%+ Disease Detection Accuracy"
  },
  {
    id: "mindful-companion",
    title: "Mindful Companion AI",
    category: "AI & Machine Learning",
    description: "An empathetic conversational mental health assistant leveraging fine-tuned large language models and real-time sentiment analysis to deliver mindfulness strategies and emotional well-being check-ins.",
    tags: ["LLMs", "NLP", "PyTorch", "Sentiment Analysis", "Transformers", "FastAPI"],
    githubUrl: "https://github.com/Somil-ai/Mindful-companion-ai",
    featured: true,
    highlight: "Generative AI & Well-being",
    stars: 6,
    metrics: "Real-time Sentiment Evaluation"
  },
  {
    id: "wav2vec-speech",
    title: "Wav2Vec Speech-to-Text & Neural Style Transfer",
    category: "Computer Vision & Speech",
    description: "Production deep learning pipeline utilizing Meta's Wav2Vec 2.0 transformer for high-precision acoustic speech-to-text decoding, alongside a neural style transfer artistic synthesis engine developed at EliteTech.",
    tags: ["Wav2Vec 2.0", "Hugging Face", "PyTorch", "Audio Processing", "Neural Style Transfer"],
    githubUrl: "https://github.com/Somil-ai/wav2vec-speech-to-text",
    featured: true,
    highlight: "Transformers & Audio AI",
    stars: 3,
    metrics: "State-of-the-Art Transformer ASR"
  },
  {
    id: "smart-land-registry",
    title: "Smart Land Registry (SIH 2025 / Bhoomi Abhilekh)",
    category: "Web3 & Systems",
    description: "Decentralized and tamper-proof land registry system architected for the Smart India Hackathon (SIH 2025). Eliminates real-estate fraud through cryptographic deed verification, geo-tagging, and immutable ledgers.",
    tags: ["Blockchain", "Solidity", "Web3.js", "AI Verification", "Smart Contracts", "SIH 2025"],
    githubUrl: "https://github.com/Somil-ai/smart_land_registry",
    featured: true,
    highlight: "Smart India Hackathon 2025",
    stars: 7,
    metrics: "100% Tamper-Proof Audit Trail"
  },
  {
    id: "whatsapp-ai-bot",
    title: "Autonomous WhatsApp AI Bot & Tweet Analyzer",
    category: "AI & Machine Learning",
    description: "Automated multi-platform intelligence suite featuring a 24/7 WhatsApp AI conversational agent paired with a real-time Twitter/X sentiment classification and trend extraction pipeline.",
    tags: ["Node.js", "Python", "NLP", "Twitter API", "WhatsApp API", "Sentiment AI"],
    githubUrl: "https://github.com/Somil-ai/whatsapp-ai-bot",
    featured: false,
    highlight: "NLP Bot & Live Analytics",
    stars: 3,
    metrics: "Multi-threaded Stream Ingestion"
  },
  {
    id: "sql-query-env",
    title: "OpenEnv SQL Query Grader & Evaluation Sandbox",
    category: "Web3 & Systems",
    description: "An automated SQL query execution and benchmarking engine that tests relational query syntax, efficiency, execution plans, and grading criteria with sandboxed database environments.",
    tags: ["SQL", "Database Optimization", "Python", "Docker", "Grading Engine"],
    githubUrl: "https://github.com/Somil-ai/sql-query-env",
    featured: false,
    highlight: "DB Query Benchmarking",
    stars: 2,
    metrics: "Automated Execution Profiler"
  },
  {
    id: "employee-salary-prediction",
    title: "Employee Salary Prediction Engine",
    category: "AI & Machine Learning",
    description: "Supervised machine learning predictive model utilizing ensemble regressors, feature engineering, and statistical correlation matrices to forecast compensation tiers across tech roles.",
    tags: ["Scikit-learn", "Pandas", "Regression", "Data Science", "EDA"],
    githubUrl: "https://github.com/Somil-ai/employee-salary-prediction",
    featured: false,
    highlight: "Predictive Analytics",
    stars: 2,
    metrics: "R2 Score > 0.92"
  },
  {
    id: "women-safety-band",
    title: "IoT & AI Women Safety SOS System",
    category: "Web3 & Systems",
    description: "Embedded smart safety system integrating real-time GPS telemetry, rapid SOS alert triggers, distress acoustic classification, and automatic guardian dispatching.",
    tags: ["IoT", "Embedded C++", "Hardware AI", "GPS/GSM", "Safety Tech"],
    githubUrl: "https://github.com/Somil-ai/women-safety-band",
    featured: false,
    highlight: "IoT & Hardware Integration",
    stars: 4,
    metrics: "Sub-second Emergency Latency"
  },
  {
    id: "farmeasy",
    title: "FarmEasy: Smart Agriculture Platform",
    category: "AI & Machine Learning",
    description: "Agriculture platform for crop disease detection, weather alerts, irrigation management, marketplace access, and farm analytics.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Agriculture"],
    githubUrl: "https://github.com/Somil-ai/farmeasy",
    featured: true,
    highlight: "Smart Agriculture",
    stars: 0,
    metrics: "Crop, weather, irrigation, and farm analytics features"
  },
  {
    id: "tweet-analyzer",
    title: "Tweet Analyzer",
    category: "AI & Machine Learning",
    description: "A repository for analyzing tweets and exploring social media text insights.",
    tags: ["NLP", "Social Media", "Text Analysis"],
    githubUrl: "https://github.com/Somil-ai/tweet-analyzer",
    featured: false,
    highlight: "Social Text Analysis",
    stars: 0,
    metrics: "Explore the implementation in the repository"
  },
  {
    id: "trust-block-registry",
    title: "Trust Block Registry",
    category: "Web3 & Systems",
    description: "A web application project focused on a trust and registry concept. See the repository for implementation details.",
    tags: ["TypeScript", "Web Application", "Registry"],
    githubUrl: "https://github.com/Somil-ai/trust_block_registry",
    featured: false,
    highlight: "Registry System",
    stars: 0,
    metrics: "See repository for implementation details"
  }
];

export const certificates = [
  {
    id: "cert-isro",
    title: "Remote Sensing, GIS & Space Technology Training",
    issuer: "Indian Space Research Organisation (ISRO)",
    category: "Space Tech & Premier Institutes",
    image: "/certificates/isrotraining.jpg",
    date: "2024",
    badge: "ISRO Certified",
    highlight: "Advanced geospatial data analytics, satellite remote sensing & space technology."
  },
  {
    id: "cert-nptel-ml",
    title: "Introduction to Machine Learning (Elite)",
    issuer: "NPTEL / IIT Madras",
    category: "AI & Machine Learning",
    image: "/certificates/nptelintrotoml.jpg",
    date: "2024",
    badge: "Elite Certified",
    highlight: "Mathematical foundations of ML, gradient descent, SVMs, clustering & neural networks."
  },
  {
    id: "cert-iitb-python",
    title: "Python for AI & Data Science",
    issuer: "IIT Bombay (Spoken Tutorial)",
    category: "Space Tech & Premier Institutes",
    image: "/certificates/pythoniitbombay.jpg",
    date: "2024",
    badge: "IIT Bombay",
    highlight: "Object-oriented Python, scientific computation, data structures & algorithms."
  },
  {
    id: "cert-iitb-java",
    title: "Java Programming Mastery",
    issuer: "IIT Bombay (Spoken Tutorial)",
    category: "Space Tech & Premier Institutes",
    image: "/certificates/javaiitbombay.jpg",
    date: "2024",
    badge: "IIT Bombay",
    highlight: "Core Java, OOP principles, multi-threading, collections framework & JVM internals."
  },
  {
    id: "cert-iitb-git",
    title: "Git & GitHub Version Control",
    issuer: "IIT Bombay (Spoken Tutorial)",
    category: "Space Tech & Premier Institutes",
    image: "/certificates/gittrainingiitbombay.jpg",
    date: "2024",
    badge: "IIT Bombay",
    highlight: "Distributed version control, collaborative branching workflows, PRs & CI/CD."
  },
  {
    id: "cert-iitb-r",
    title: "R Programming & Statistical Analysis",
    issuer: "IIT Bombay (Spoken Tutorial)",
    category: "Space Tech & Premier Institutes",
    image: "/certificates/rtrainingiitbombay.png",
    date: "2024",
    badge: "IIT Bombay",
    highlight: "Statistical data modeling, exploratory data analysis & scientific visualization."
  },
  {
    id: "cert-iitr-ide",
    title: "Innovation, Design & Entrepreneurship (IDE) Bootcamp",
    issuer: "IIT Roorkee / MoE Innovation Cell",
    category: "Space Tech & Premier Institutes",
    image: "/certificates/idebootcampiitroorkee.jpg",
    date: "2024",
    badge: "IIT Roorkee",
    highlight: "Design thinking, rapid product prototyping & tech entrepreneurship at IIT Roorkee."
  },
  {
    id: "cert-tcs-genai",
    title: "Generative AI Fundamentals & Applications",
    issuer: "Tata Consultancy Services (TCS iON)",
    category: "AI & Machine Learning",
    image: "/certificates/genaitcs.jpg",
    date: "2024",
    badge: "TCS Certified",
    highlight: "Large Language Models, prompt engineering, diffusion models & enterprise GenAI."
  },
  {
    id: "cert-google-genai",
    title: "Introduction to Generative AI Studio",
    issuer: "Google Cloud",
    category: "AI & Machine Learning",
    image: "/certificates/introtogenaistudio.jpg",
    date: "2024",
    badge: "Google Cloud",
    highlight: "Vertex AI, Gemini APIs, prompt tuning, multimodal AI deployment."
  },
  {
    id: "cert-aws-summit",
    title: "AWS Summit Cloud & AI Architecture",
    issuer: "Amazon Web Services (AWS)",
    category: "Cloud & Data",
    image: "/certificates/awssummit.jpg",
    date: "2024",
    badge: "AWS Summit",
    highlight: "Serverless architectures, cloud infrastructure scaling & AWS AI services."
  },
  {
    id: "cert-ey-techathon",
    title: "EY Techathon 5.0 National Innovation",
    issuer: "Ernst & Young (EY)",
    category: "Hackathons & Challenges",
    image: "/certificates/eytechathon5.0.jpg",
    date: "2024",
    badge: "EY Finalist",
    highlight: "National hackathon solving complex industry problems using cutting-edge tech."
  },
  {
    id: "cert-elitetech-intern",
    title: "AI / Machine Learning Engineering Internship",
    issuer: "EliteTech Intern",
    category: "Internships & Industry",
    image: "/certificates/elitetechintern.jpg",
    date: "2024",
    badge: "Internship",
    highlight: "Engineered Wav2Vec Speech-to-Text, text summarizers & style transfer models."
  },
  {
    id: "cert-acmegrade-intern",
    title: "Machine Learning Internship Certification",
    issuer: "Acmegrade",
    category: "Internships & Industry",
    image: "/certificates/acmegradeinternship.jpg",
    date: "2024",
    badge: "Internship",
    highlight: "End-to-end ML model development, data preprocessing & feature selection pipelines."
  },
  {
    id: "cert-acmegrade-train",
    title: "Advanced Machine Learning Training",
    issuer: "Acmegrade",
    category: "AI & Machine Learning",
    image: "/certificates/acmegradetraining.jpg",
    date: "2024",
    badge: "Acmegrade",
    highlight: "Supervised and unsupervised learning, hyperparameter tuning & neural networks."
  },
  {
    id: "cert-edunet",
    title: "AI & Machine Learning Internship",
    issuer: "Edunet Foundation / AICTE / IBM",
    category: "Internships & Industry",
    image: "/certificates/edunetfoundation.jpg",
    date: "2024",
    badge: "Edunet / IBM",
    highlight: "AI and machine learning internship training delivered by Edunet Foundation with AICTE and IBM."
  },
  {
    id: "cert-tmu-hackathon",
    title: "TMU Internal Hackathon Recognition",
    issuer: "Teerthanker Mahaveer University",
    category: "Hackathons & Challenges",
    image: "/certificates/tmuinternalhackathon.jpg",
    date: "2024",
    badge: "TMU Winner",
    highlight: "Selected for innovative blockchain and AI system architecture."
  },
  {
    id: "cert-tmu-ctld",
    title: "Corporate Training & Leadership Development",
    issuer: "TMU CTLD Department",
    category: "Leadership & Development",
    image: "/certificates/tmuctldseminar.jpg",
    date: "2024",
    badge: "Leadership",
    highlight: "Advanced technical communication, team leadership & agile methodologies."
  },
  {
    id: "cert-forage-swe",
    title: "Software Engineering Simulation",
    issuer: "Forage / JPMorgan Chase",
    category: "Internships & Industry",
    image: "/certificates/softwareengineeringsimulation.jpg",
    date: "2024",
    badge: "Forage Simulation",
    highlight: "Interface development, financial data streaming & unit testing."
  },
  {
    id: "cert-forage-cyber",
    title: "Cybersecurity Job Simulation",
    issuer: "Forage / Mastercard",
    category: "Cloud & Data",
    image: "/certificates/cyberjobsimulation.jpg",
    date: "2024",
    badge: "Forage Simulation",
    highlight: "Threat modeling, vulnerability assessment & security compliance."
  },
  {
    id: "cert-forage-analytics1",
    title: "Data Analytics Job Simulation",
    issuer: "Forage / BCG",
    category: "Cloud & Data",
    image: "/certificates/dataanalyticsjobsimulation.jpg",
    date: "2024",
    badge: "Forage Simulation",
    highlight: "Business intelligence, exploratory analysis & executive data storytelling."
  },
  {
    id: "cert-forage-analytics2",
    title: "Data Analytics & Engineering Simulation",
    issuer: "Forage / Tata",
    category: "Cloud & Data",
    image: "/certificates/dataanalyticssimulation.jpg",
    date: "2024",
    badge: "Forage Simulation",
    highlight: "Data visualization dashboards & analytical metrics derivation."
  },
  {
    id: "cert-gdsc-solution",
    title: "Google Solution Challenge Innovation",
    issuer: "Google Developer Student Clubs",
    category: "Hackathons & Challenges",
    image: "/certificates/solutionchallange.jpg",
    date: "2024",
    badge: "Google DSC",
    highlight: "Solving UN Sustainable Development Goals using Google Cloud & AI."
  },
  {
    id: "cert-sharda-innovate",
    title: "Innovate Bharat National Hackathon",
    issuer: "Sharda University",
    category: "Hackathons & Challenges",
    image: "/certificates/innovatebharatsharda.jpg",
    date: "2024",
    badge: "National Finalist",
    highlight: "National hackathon building innovative AI tech solutions."
  },
  {
    id: "cert-india-innovates",
    title: "India Innovates Challenge",
    issuer: "MeitY / Govt of India",
    category: "Hackathons & Challenges",
    image: "/certificates/indiainnovates.jpg",
    date: "2024",
    badge: "National Challenge",
    highlight: "Civic-tech and public infrastructure AI applications."
  },
  {
    id: "cert-code-bharat",
    title: "Code For Bharat National Challenge",
    issuer: "Code For Bharat",
    category: "Hackathons & Challenges",
    image: "/certificates/codeforbharat.jpg",
    date: "2024",
    badge: "Hackathon",
    highlight: "Collaborative software engineering for high-impact social utilities."
  },
  {
    id: "cert-build-india",
    title: "Build With India Summit",
    issuer: "Build With India Tech Community",
    category: "Hackathons & Challenges",
    image: "/certificates/build with india.jpg",
    date: "2024",
    badge: "Tech Summit",
    highlight: "Next-gen tech stack implementation & startup ideation."
  },
  {
    id: "cert-isp",
    title: "Internshala Student Partner (ISP)",
    issuer: "Internshala",
    category: "Leadership & Development",
    image: "/certificates/internshalastudentpartner.jpg",
    date: "2024",
    badge: "Campus Leader",
    highlight: "Campus leadership, technical mentorship & student community building."
  },
  {
    id: "cert-wadhwani-ignite",
    title: "Ignite Entrepreneurship Bootcamp",
    issuer: "Wadhwani Foundation",
    category: "Leadership & Development",
    image: "/certificates/ignitebootcampwadhwani.jpg",
    date: "2024",
    badge: "Wadhwani Foundation",
    highlight: "Startup validation, scalable business modeling & venture building."
  },
  {
    id: "cert-its-samagra",
    title: "Samagra Tech Innovation Conclave",
    issuer: "ITS Ghaziabad",
    category: "Leadership & Development",
    image: "/certificates/itsghaziabadsamagra.jpg",
    date: "2024",
    badge: "ITS Conclave",
    highlight: "Future tech trends, AI scalability & cloud architectures."
  },
  {
    id: "cert-be10x-ai",
    title: "AI Tools & Prompt Engineering Mastery",
    issuer: "Be10X",
    category: "AI & Machine Learning",
    image: "/certificates/be10x.png",
    date: "2024",
    badge: "Be10X AI",
    highlight: "Generative AI workflow acceleration, prompt design & AI automation."
  },
  {
    id: "cert-ai-for-all",
    title: "AI For All Initiative",
    issuer: "Intel / Ministry of Education",
    category: "AI & Machine Learning",
    image: "/certificates/aiforall.jpg",
    date: "2024",
    badge: "Intel / MoE",
    highlight: "Responsible AI, ethics in artificial intelligence & machine intelligence."
  },
  {
    id: "cert-ai-beginners",
    title: "AI For Beginners Foundation",
    issuer: "Tech Skills Initiative",
    category: "AI & Machine Learning",
    image: "/certificates/aiforbeginners.jpg",
    date: "2024",
    badge: "AI Foundation",
    highlight: "Fundamental paradigms of machine learning & cognitive systems."
  },
  {
    id: "cert-cybersec-awareness",
    title: "Cyber Security Awareness & Defense",
    issuer: "CISCO Networking Academy",
    category: "Cloud & Data",
    image: "/certificates/introtocybersecawareness.jpg",
    date: "2024",
    badge: "CISCO Academy",
    highlight: "Network security fundamentals, cryptosystems & defensive protocols."
  },
  {
    id: "cert-data-analysis",
    title: "Exploratory Data Analysis & Statistics",
    issuer: "Data Science Academy",
    category: "Cloud & Data",
    image: "/certificates/dataanalysis.jpg",
    date: "2024",
    badge: "Data Science",
    highlight: "Data wrangling, hypothesis testing & multivariate statistical modeling."
  },
  {
    id: "cert-digital-productivity",
    title: "Digital Productivity & Cloud Workflow",
    issuer: "Google / Tech Community",
    category: "Leadership & Development",
    image: "/certificates/digitalproductivity.jpg",
    date: "2024",
    badge: "Productivity",
    highlight: "Optimized developer productivity and asynchronous project pipelines."
  },
  {
    id: "cert-google-play",
    title: "Google Play App Store Optimization & Publishing",
    issuer: "Google Play Academy",
    category: "Cloud & Data",
    image: "/certificates/googleplayacademy.jpg",
    date: "2024",
    badge: "Google Play",
    highlight: "App lifecycle management, Store Listings & Android distribution."
  },
  {
    id: "cert-dyizan",
    title: "Advanced Software Architecture & Development",
    issuer: "Dyizan Academy",
    category: "Internships & Industry",
    image: "/certificates/dyizanacademy.jpg",
    date: "2024",
    badge: "Software Dev",
    highlight: "Full-stack web architecture, API design & database optimization."
  },
  {
    id: "cert-leap-reverse",
    title: "LEAP Reverse Engineering & Automation",
    issuer: "LEAP Tech Systems",
    category: "Cloud & Data",
    image: "/certificates/leapreverseengineeringandautomation.jpg",
    date: "2024",
    badge: "Reverse Eng",
    highlight: "Binary analysis, memory debugging & autonomous script automation."
  },
  {
    id: "cert-ai-claude-workshop",
    title: "AI Tools & Claude Workshop",
    issuer: "Workshop Certificate",
    category: "AI & Machine Learning",
    image: "/certificates/ai-tools-claude-workshop.pdf",
    date: "2026",
    badge: "AI Workshop",
    highlight: "Workshop covering practical AI tools and Claude. Open the PDF to view the original certificate."
  },
  {
    id: "cert-icdtis-2026",
    title: "ICDTIS 2026",
    issuer: "ICDTIS 2026",
    category: "Leadership & Development",
    image: "/certificates/somil-jain-icdtis-2026.pdf",
    date: "2026",
    badge: "ICDTIS 2026",
    highlight: "ICDTIS 2026 certificate awarded to Somil Jain. Open the PDF to view the original certificate."
  },
  {
    id: "cert-niit-cyber-ai-prime",
    title: "Cyber Awareness & AI Prime",
    issuer: "NIIT Foundation",
    category: "Cloud & Data",
    image: "/certificates/niit-foundation-cyber-awareness-ai-prime.pdf",
    date: "2026",
    badge: "NIIT Foundation",
    highlight: "Cyber awareness and AI Prime learning certificate. Open the PDF to view the original certificate."
  }
];

export const experiences = [
  {
    id: "exp-backend",
    role: "Backend Developer",
    company: "The Correct Steps",
    location: "Remote",
    period: "September 2026 - Present",
    type: "Employment",
    description: "Working as a Backend Developer at The Correct Steps, building backend features and supporting API integration, application logic, and data handling.",
    skills: ["Node.js", "Express", "REST APIs", "SQL", "Git"]
  },
  {
    id: "exp-1",
    role: "Artificial Intelligence & Machine Learning Intern",
    company: "EliteTech Intern",
    location: "Remote",
    period: "2024",
    type: "Internship",
    description: "Developed and deployed state-of-the-art machine learning models across audio, NLP, and vision domains. Spearheaded the implementation of Wav2Vec 2.0 speech transcription, Transformer-based text summarization engines, text generation systems, and Neural Style Transfer algorithms with optimized GPU inference.",
    skills: ["Python", "PyTorch", "Wav2Vec 2.0", "Hugging Face", "Transformers", "Neural Style Transfer", "NLP"]
  },
  {
    id: "exp-edunet",
    role: "AI & Machine Learning Intern",
    company: "Edunet Foundation",
    location: "Remote",
    period: "2024",
    type: "Internship",
    description: "Completed AI and machine learning internship training with Edunet Foundation. Built practical experience applying AI/ML concepts through project-based work.",
    skills: ["Python", "Machine Learning", "Artificial Intelligence", "Data Analysis"]
  },
  {
    id: "exp-2",
    role: "Machine Learning Trainee & Intern",
    company: "Acmegrade",
    location: "Remote",
    period: "2024",
    type: "Internship",
    description: "Conducted intensive predictive modeling, feature engineering, and hyperparameter tuning on complex tabular and unstructured datasets. Built robust regression and classification pipelines with high cross-validation fidelity.",
    skills: ["Scikit-learn", "Pandas", "NumPy", "Data Preprocessing", "Supervised Learning", "Model Evaluation"]
  },
  {
    id: "exp-3",
    role: "Software Engineering & Data Analytics Virtual Experience",
    company: "Forage (JPMorgan Chase / BCG / Mastercard / Tata)",
    location: "Virtual",
    period: "2024",
    type: "Simulation",
    description: "Completed comprehensive enterprise simulation modules covering live data feed processing, cybersecurity threat analysis, business data intelligence, and full-stack software integration.",
    skills: ["Data Analytics", "Cybersecurity", "API Integration", "System Architecture", "Financial Data"]
  },
  {
    id: "exp-4",
    role: "Internshala Student Partner (ISP)",
    company: "Internshala",
    location: "Campus Leadership",
    period: "2023 - 2024",
    type: "Leadership",
    description: "Served as campus tech leader and brand evangelist at Teerthanker Mahaveer University. Guided hundreds of fellow engineering students in technical skill acquisition, hackathons, and internship preparation.",
    skills: ["Community Leadership", "Public Speaking", "Mentorship", "Tech Evangelism"]
  }
];

export const education = [
  {
    id: "edu-1",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    specialization: "Specialization in Artificial Intelligence (CSE - AI)",
    institution: "Teerthanker Mahaveer University (TMU)",
    location: "Moradabad, Uttar Pradesh, India",
    period: "2022 - 2026",
    status: "Final Year Scholar",
    highlights: [
      "Specialized coursework in Deep Learning, Computer Vision, Natural Language Processing, and Cloud Systems.",
      "Lead developer for university hackathon teams and Smart India Hackathon (SIH 2025).",
      "Multiple Spoken Tutorial certifications from IIT Bombay (Python, Java, R, Git).",
      "Completed prestigious Remote Sensing & Space Technology training with ISRO."
    ]
  }
];

export const skillsData = {
  ai_ml: [
    { name: "PyTorch & Deep Learning", level: 92, icon: "Cpu" },
    { name: "Computer Vision (OpenCV/MediaPipe)", level: 90, icon: "Eye" },
    { name: "Transformers & Hugging Face", level: 88, icon: "Zap" },
    { name: "Speech AI (Wav2Vec 2.0)", level: 85, icon: "Mic" },
    { name: "Generative AI & LLM Prompting", level: 90, icon: "Bot" },
    { name: "Scikit-Learn & ML Algorithms", level: 94, icon: "Brain" }
  ],
  languages: [
    { name: "Python", level: 95, icon: "Code" },
    { name: "Java", level: 88, icon: "Coffee" },
    { name: "JavaScript / TypeScript", level: 90, icon: "FileCode" },
    { name: "C++", level: 82, icon: "Terminal" },
    { name: "R Language", level: 80, icon: "BarChart" },
    { name: "SQL (PostgreSQL/MySQL)", level: 88, icon: "Database" }
  ],
  web_fullstack: [
    { name: "React.js & Vite", level: 92, icon: "Atom" },
    { name: "Node.js & Express", level: 86, icon: "Server" },
    { name: "Tailwind CSS & Glassmorphism", level: 96, icon: "Layout" },
    { name: "Three.js & 3D Web Canvas", level: 84, icon: "Box" },
    { name: "REST APIs & WebSockets", level: 88, icon: "Network" },
    { name: "HTML5 / Modern CSS", level: 95, icon: "Globe" }
  ],
  cloud_tools: [
    { name: "Git & GitHub Workflow", level: 95, icon: "GitBranch" },
    { name: "Google Cloud / GenAI Studio", level: 88, icon: "Cloud" },
    { name: "AWS Cloud Fundamentals", level: 82, icon: "CloudRain" },
    { name: "Docker & Containerization", level: 80, icon: "Container" },
    { name: "VS Code & Linux CLI", level: 92, icon: "TerminalSquare" },
    { name: "ISRO Geospatial & GIS Tools", level: 85, icon: "Satellite" }
  ]
};
