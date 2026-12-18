// Centralized portfolio data for Rajesh S.
// Update SITE_URL with your actual production domain after deployment (e.g. "https://rajeshs.dev").
// Leave as "" to use window.location.origin dynamically in the browser.
export const SITE_URL = "https://rajeshatdev.vercel.app";

export const PERSONAL_INFO = {
  brandName: "RAJESH.S",
  fullName: "Rajesh S",
  displayName: "Rajesh S.",
  title: "AI/ML Engineer | AI-Powered Software Developer",
  tagline: "Building Intelligent Solutions with AI and Modern Web Technologies.",
  heroHeadingLine1: "Engineering Intelligence.",
  heroHeadingLine2: "Building What's Next.",
  heroDescription:
    "I'm an aspiring AI/ML Engineer and software developer exploring the intersection of artificial intelligence, intelligent automation and modern software engineering.",
  location: "India",
  email: "contact@example.com", // Editable placeholder: replace with your actual email
  profileImage: "/images/rajesh-s-profile.jpg",
  profileImageAlt: "Rajesh S, AI/ML Engineer and AI-Powered Software Developer",
  resumeUrl: "/resume.pdf",
  education: {
    degree: "Bachelor of Engineering — Electronics and Communication Engineering",
    shortDegree: "B.E. Electronics and Communication Engineering",
    institution: "IFET College of Engineering",
    expectedGraduation: "2029",
  },
  currentRole: {
    company: "Airkrit India",
    position: "AI/ML Intern",
    period: "Present (Editable)",
    description:
      "Currently contributing as an AI/ML Intern at Airkrit India, gaining hands-on experience in artificial intelligence, machine learning workflows, and intelligent software development.",
    responsibilities: [
      "Exploring and implementing machine learning and AI-powered workflows",
      "Collaborating on practical software engineering and data-driven tasks",
      "Learning production AI/ML development practices",
    ],
    technologies: ["Python", "Machine Learning", "Data Analysis", "AI Workflows"],
  },
  social: {
    linkedin: "https://www.linkedin.com/in/rajeshatdev/",
    github: "https://github.com/rajeshs-dev",
  },
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Large Language Models",
    "AI Agents",
    "Agentic AI",
    "Intelligent Automation",
    "Full Stack Development",
    "AI-Powered Embedded Systems",
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    number: "01",
    title: "Artificial Intelligence",
    description: "Exploring machine learning, deep learning and generative AI.",
  },
  {
    number: "02",
    title: "Software Engineering",
    description: "Building modern applications and intelligent software solutions.",
  },
  {
    number: "03",
    title: "Intelligent Systems",
    description: "Exploring AI automation and AI-powered embedded systems.",
  },
];

export const SKILL_CATEGORIES = [
  {
    category: "PROGRAMMING",
    skills: ["Python", "JavaScript", "C"],
  },
  {
    category: "AI & MACHINE LEARNING",
    skills: [
      "Machine Learning",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Data Analysis",
      "Generative AI",
      "LLM Fundamentals",
    ],
  },
  {
    category: "WEB DEVELOPMENT",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    category: "DATABASE & BACKEND",
    skills: ["SQL", "Supabase"],
  },
  {
    category: "TOOLS & PLATFORMS",
    skills: ["Git", "GitHub", "VS Code", "Vercel", "Google Antigravity"],
  },
];

export const PROJECT_FILTERS = [
  "All Projects",
  "AI & Machine Learning",
  "Full Stack Development",
  "Automation",
  "Web Applications",
];

export const PROJECTS = [
  {
    slug: "ifet-indent-management-system",
    number: "01",
    name: "IFET Indent Management System",
    title: "Intelligent Indent, Inventory and Resource Allocation Management System",
    category: "Full Stack Development | Workflow Automation | Inventory Management",
    filterCategories: ["Full Stack Development", "Web Applications"],
    status: "Implemented",
    ownershipNote: "Personal software project (not an officially owned IFET College product).",
    shortDescription:
      "A personal software project designed to digitize and streamline institutional indent requests, approval workflows, inventory tracking and material allocation.",
    overview:
      "A personal software project designed to digitize and streamline institutional indent requests, approval workflows, inventory tracking and material allocation. The platform provides a structured workflow for submitting requests, reviewing approvals and issuing materials.",
    problem:
      "Manual indent and inventory tracking processes often lead to approval delays, lack of visibility across departments, and difficulty auditing material issues and receipts.",
    solution:
      "Built a structured, role-based web application with Supabase and PostgreSQL that connects Staff, Head Academics / Dean, and Store Admin in a unified approval and inventory pipeline.",
    workflow: [
      "Staff",
      "Head Academics / Dean",
      "Store Admin",
      "Material Issue",
      "Receipt",
    ],
    features: [
      "Indent Management: Staff create, submit, and track indent requests",
      "Approval Workflow: Head Academics / Dean review, approve, or reject requests",
      "Inventory Management: Maintain stock records with Excel inventory import",
      "Store Administration: Manage material issue workflow and track receipts",
      "Reporting: Generate and export inventory and indent reports",
      "Role-Based Access: Main Admin, Head Academics, Store Admin, and Staff users",
    ],
    technologies: ["React", "Supabase", "PostgreSQL", "Google Antigravity", "Vercel"],
    contribution:
      "Designed and developed the full-stack web application, role-based approval workflow, and database schema as a personal project.",
    challenges:
      "Designing clean role-based permissions and keeping multi-step approval states synchronized between staff requests and store inventory.",
    plannedFeatures: [
      "AI-based demand forecasting",
      "Smart inventory recommendations",
      "Duplicate indent detection",
      "Abnormal consumption detection",
      "AI purchase assistant",
    ],
    liveUrl: "https://ifetindentcollege.vercel.app/",
    githubUrl: "",
    image: "/images/ifet-indent-management-system.webp",
    imageAlt: "IFET Indent Management System — Inventory and Resource Allocation Web App by Rajesh S",
    seoTitle: "IFET Indent Management System | Project by Rajesh S",
    seoDescription:
      "Explore the IFET Indent Management System built by Rajesh S — a full-stack indent, inventory, and resource allocation platform with role-based approval workflows.",
    schemaType: "SoftwareApplication",
  },
  {
    slug: "talentiq-ai",
    number: "02",
    name: "TalentIQ AI",
    title: "TalentIQ AI — Intelligent Career Matching Platform",
    category: "Artificial Intelligence | Career Technology | Student Platform",
    filterCategories: ["AI & Machine Learning", "Web Applications"],
    status: "Implemented",
    shortDescription:
      "An AI-powered career platform designed to help students explore career opportunities, internships and relevant job recommendations through resume analysis and career insights.",
    overview:
      "An AI-powered career platform designed to help students explore career opportunities, internships and relevant job recommendations through resume analysis and career insights.",
    problem:
      "Students often struggle to navigate scattered job boards and understand how their current skills align with industry roles and internships.",
    solution:
      "Created a student-focused career platform combining authentication, resume upload and AI-assisted skill extraction, job/internship discovery, and career recommendations.",
    workflow: [
      "Student Auth",
      "Resume Upload",
      "AI Skill Extraction",
      "Career Insights",
      "Job & Internship Discovery",
    ],
    features: [
      "Student Authentication: Google OAuth login and email/password authentication",
      "Resume Analysis: Resume upload and AI-assisted skill & career extraction",
      "Career Discovery: Relevant job suggestions, internships, and user-added opportunities",
      "Career Insights: AI-assisted career recommendations and resume-focused feedback",
      "Platform Expansion: Events and hackathon discovery portal for students",
    ],
    technologies: ["React", "JavaScript", "AI APIs", "OAuth"],
    contribution:
      "Designed and implemented the student opportunity portal, authentication flow, and AI-assisted resume analysis experience.",
    challenges:
      "Structuring resume feedback so that extracted skills map clearly to actionable internship and career recommendations.",
    plannedFeatures: [
      "Deeper personalized learning roadmaps based on skill gaps",
      "Expanded hackathon and campus event filtering",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "/images/talentiq-ai-project.webp",
    imageAlt: "TalentIQ AI — Intelligent Career Matching Platform by Rajesh S",
    seoTitle: "TalentIQ AI — Intelligent Career Matching Platform | Rajesh S",
    seoDescription:
      "TalentIQ AI by Rajesh S: an AI-powered career matching platform for resume analysis, internship discovery, and personalized career insights.",
    schemaType: "SoftwareApplication",
  },
  {
    slug: "ai-browser-automation",
    number: "03",
    name: "AI-Powered Browser Automation",
    title: "AI-Powered Browser Automation and Code Assistant",
    category: "AI Automation | Python | Browser Automation",
    filterCategories: ["Automation", "AI & Machine Learning"],
    status: "Implemented (Local PC) + Experimental Research",
    shortDescription:
      "An automation project that combines Gemini API capabilities with Python and Playwright to automate browser-based workflows and generate AI-powered answers and code.",
    overview:
      "An automation project that combines Gemini API capabilities with Python and Playwright to automate browser-based workflows and generate AI-powered answers and code. Currently runs on my local Windows PC.",
    problem:
      "Repetitive browser-based tasks and manual multi-step research or coding workflows consume significant developer time.",
    solution:
      "Built a Python-based automation pipeline using Playwright for browser control and the Gemini API for generating answers and code within configurable workflows.",
    workflow: [
      "Python Script",
      "Playwright Browser",
      "Gemini API",
      "Answer / Code Generation",
      "Automated Action",
    ],
    features: [
      "Browser Automation: Navigate websites and perform configured repetitive tasks via Playwright",
      "AI Integration: Use Gemini API for generating answers and code within workflows",
      "Automation Architecture: Python-based configurable workflows running on local Windows PC",
    ],
    technologies: ["Python", "Playwright", "Gemini API", "Browser Automation"],
    contribution:
      "Built the local Python + Playwright automation scripts and integrated Gemini API responses into browser workflows.",
    challenges:
      "Handling dynamic web page states reliably in Playwright while keeping AI-generated responses aligned with the target task.",
    plannedFeatures: [
      "Qwen2.5-Coder-3B-Instruct exploration (Experimental)",
      "Hugging Face model integration (Experimental)",
      "Local LLM execution to reduce external API dependency",
      "Continuous automation architecture",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "/images/ai-automation-project.webp",
    imageAlt: "AI-Powered Browser Automation and Code Assistant by Rajesh S",
    seoTitle: "AI-Powered Browser Automation & Code Assistant | Rajesh S",
    seoDescription:
      "Explore AI-Powered Browser Automation by Rajesh S, combining Python, Playwright, and Gemini API for automated browser workflows and code generation.",
    schemaType: "SoftwareApplication",
  },
  {
    slug: "jello-ai-tools",
    number: "04",
    name: "Jello AI Tools",
    title: "Jello — AI Tools Discovery Platform",
    category: "Web Development | Artificial Intelligence",
    filterCategories: ["Web Applications", "AI & Machine Learning"],
    status: "Implemented",
    shortDescription:
      "A web platform focused on helping users discover and explore useful AI-powered tools.",
    overview:
      "A modern AI tools discovery experience focused on helping users find, browse, and explore useful AI-powered tools across different workflows.",
    problem:
      "With new AI tools launching daily, users need a clean, structured discovery interface to find relevant tools quickly.",
    solution:
      "Built and deployed a fast, responsive web application on Vercel for browsing and exploring AI-powered tools.",
    workflow: [
      "Browse Categories",
      "Explore AI Tools",
      "View Tool Details",
    ],
    features: [
      "Curated AI tools discovery experience",
      "Clean, responsive web interface",
      "Fast browsing and exploration",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vercel"],
    contribution:
      "Designed, built, and deployed the Jello AI Tools discovery web application.",
    challenges:
      "Organizing tool listings so users can scan and discover relevant AI tools without visual clutter.",
    plannedFeatures: [
      "Expanded category filtering and search",
    ],
    liveUrl: "https://jellocraft.vercel.app/",
    githubUrl: "",
    image: "/images/jello-ai-tools.webp",
    imageAlt: "Jello AI Tools — AI Tools Discovery Platform by Rajesh S",
    seoTitle: "Jello AI Tools — AI Tools Discovery Platform | Rajesh S",
    seoDescription:
      "Jello AI Tools by Rajesh S: a modern web platform for discovering and exploring useful AI-powered tools.",
    schemaType: "SoftwareApplication",
  },
  {
    slug: "ifet-maintenance-management",
    number: "05",
    name: "IFET Maintenance Management Portal",
    title: "IFET Maintenance Management Portal",
    category: "Workflow Management | Maintenance Operations",
    filterCategories: ["Full Stack Development", "Web Applications"],
    status: "Implemented",
    ownershipNote: "Separate portal within the broader institutional management website (personal project).",
    shortDescription:
      "A separate maintenance management portal designed around maintenance request handling and technician assignment.",
    overview:
      "A separate maintenance management portal within the broader institutional management website, designed specifically around maintenance request handling, technician assignment, and completion tracking—kept distinct from the Indent Management workflow.",
    problem:
      "Maintenance issues require a dedicated lifecycle—from reporting and review to technician assignment and completion—separate from material indent approvals.",
    solution:
      "Designed a dedicated maintenance operations workflow that tracks each request from creation through technician assignment to completion.",
    workflow: [
      "Create Request",
      "Review",
      "Assign Technician",
      "In Progress",
      "Completed",
    ],
    features: [
      "Maintenance request creation and submission",
      "Administrative review and technician assignment",
      "Status tracking: In Progress to Completed",
      "Separate portal architecture from Indent Management",
    ],
    technologies: ["React", "Supabase", "PostgreSQL", "Vercel"],
    contribution:
      "Designed the separate maintenance workflow and portal interface.",
    challenges:
      "Keeping maintenance operations cleanly separated from indent/inventory workflows while sharing a cohesive user experience.",
    plannedFeatures: [
      "Automated maintenance scheduling reminders",
    ],
    liveUrl: "",
    githubUrl: "",
    image: "/images/ifet-maintenance-management.webp",
    imageAlt: "IFET Maintenance Management Portal by Rajesh S",
    seoTitle: "IFET Maintenance Management Portal | Rajesh S",
    seoDescription:
      "IFET Maintenance Management Portal by Rajesh S: a dedicated workflow portal for maintenance requests, technician assignment, and completion tracking.",
    schemaType: "SoftwareApplication",
  },
  {
    slug: "machine-learning-projects",
    number: "06",
    name: "Machine Learning & Data Analysis Projects",
    title: "Machine Learning and Data Analysis Experiments",
    category: "Artificial Intelligence | Machine Learning | Data Science",
    filterCategories: ["AI & Machine Learning"],
    status: "Learning Projects & Experiments",
    shortDescription:
      "A collection of practical learning projects developed while building my AI and machine learning foundations.",
    overview:
      "A collection of practical learning projects and experiments developed while building strong foundations in Python, data analysis, statistical exploration, and predictive modeling.",
    problem:
      "Building genuine intuition in machine learning requires hands-on practice with real datasets, data cleaning, visualization, and regression modeling.",
    solution:
      "Implemented a series of focused experiments covering Student Marks Prediction, Electricity Bill Prediction, Student Performance Analysis, and NumPy/Pandas/Matplotlib data analysis.",
    workflow: [
      "Data Collection",
      "Pandas Cleaning",
      "EDA & Visualization",
      "Scikit-learn Modeling",
      "Evaluation",
    ],
    features: [
      "Student Marks Prediction: Linear regression exploration on student input data",
      "Electricity Bill Prediction: Pandas-based analysis and predictive modeling",
      "Student Performance Analysis: Marks & attendance cleaning, grade & group analysis",
      "Data Analysis Experiments: NumPy arrays, missing-value handling, Matplotlib, correlation & covariance",
    ],
    technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    contribution:
      "Implemented all data preparation, exploratory analysis, visualizations, and regression experiments.",
    challenges:
      "Handling missing values, understanding feature correlations, and interpreting model predictions accurately.",
    plannedFeatures: [
      "Classification and clustering experiments on larger datasets",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/rajeshs-dev",
    image: "/images/machine-learning-projects.webp",
    imageAlt: "Machine Learning and Data Analysis Experiments by Rajesh S",
    seoTitle: "Machine Learning & Data Analysis Experiments | Rajesh S",
    seoDescription:
      "Explore practical machine learning experiments by Rajesh S, including Student Marks Prediction, Electricity Bill Prediction, and Student Performance Analysis.",
    schemaType: "CreativeWork",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Python",
    issuer: "Cisco",
    issueDate: "Editable",
    credentialUrl: "",
  },
  {
    title: "Web Development",
    issuer: "IBM",
    issueDate: "Editable",
    credentialUrl: "",
  },
  {
    title: "Artificial Intelligence",
    issuer: "HP",
    issueDate: "Editable",
    credentialUrl: "",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];
