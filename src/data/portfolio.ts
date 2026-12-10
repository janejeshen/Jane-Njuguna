import {
  ArrowRight,
  BarChart3,
  Brain,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  Database,
  DatabaseZap,
  FileBarChart,
  Folder,
  Home,
  LayoutDashboard,
  Lightbulb,
  Mail,
  Map,
  MapPin,
  Medal,
  Phone,
  PieChart,
  Star,
  Target,
  Trophy,
  User,
  Wrench,
} from "lucide-react";
import {
  SiGithub,
  SiLinkedin,
  SiPostgresql,
  SiPython,
  SiStreamlit,
} from "react-icons/si";
import { CV_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site-config";
import type { ComponentType } from "react";

export type IconType = ComponentType<{ size?: number | string; className?: string }>;

export const navItems = [
  { label: "Home", href: "#top", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Projects", href: "#projects", icon: Folder },
  { label: "Achievements", href: "#achievements", icon: Trophy },
  { label: "Skills", href: "#skills", icon: Brain },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Contact", href: "#contact", icon: Mail },
] as const;

export const hero = {
  statusBadge: "Open to opportunities",
  firstName: "Jane Njeri",
  lastName: "Njuguna",
  subheading: "Data Analytics, Machine Learning and AI with a growing focus on Data Engineering",
  roleLine: "Data Analyst | Data Science & Machine Learning | Aspiring Data Engineer",
  positioning:
    "I work with data to answer questions, solve problems and make information easier to understand.",
  deGrowth:
    "I'm building my data engineering skills through practical work with ETL, data pipelines, databases, Docker, dbt and cloud technologies.",
} as const;

export const brandTagline = "Data Analyst | Data Science & Machine Learning | Aspiring Data Engineer";

export const capabilities = [
  {
    key: "analyze",
    label: "Analyze",
    title: "Data Analytics",
    icon: BarChart3,
    description:
      "Analyzing data and building dashboards that help people understand results and make informed decisions.",
    tools: ["SQL", "Power BI", "BI", "Dashboards", "Business Insights"],
  },
  {
    key: "engineer",
    label: "Engineer",
    title: "Data Engineering",
    icon: Database,
    description:
      "Learning to build data pipelines, work with databases and manage data transformations as I grow my data engineering skills.",
    tools: ["Python", "Pipelines", "dbt", "Docker", "AWS", "Warehousing"],
  },
  {
    key: "model",
    label: "Model",
    title: "Data Science",
    icon: Brain,
    description:
      "Using statistics and machine learning to explore data, make predictions and work on AI applications.",
    tools: ["Machine Learning", "Statistics", "AI", "NLP", "Geospatial"],
  },
] as const;

export const skillBadges = [
  { label: "Python", icon: SiPython, color: "text-yellow-500" },
  { label: "SQL", icon: Database, color: "text-cyan-500" },
  { label: "Power BI", icon: BarChart3, color: "text-amber-500" },
  { label: "PostgreSQL", icon: SiPostgresql, color: "text-sky-500" },
  { label: "Machine Learning", icon: Brain, color: "text-fuchsia-500" },
  { label: "NLP", icon: Brain, color: "text-violet-500" },
  { label: "LLM Applications", icon: Brain, color: "text-amber-500" },
  { label: "Streamlit", icon: SiStreamlit, color: "text-rose-500" },
  { label: "AWS", icon: Cloud, color: "text-cyan-500" },
  { label: "GitHub", icon: SiGithub, color: "text-slate-700" },
] as const;

export const stats = [
  { value: "30+", label: "Dashboards Delivered", icon: BarChart3 },
  { value: "10+", label: "Projects Completed", icon: Folder },
  { value: "Top Female", label: "Competition Award", icon: Trophy },
  { value: "Top 10", label: "Competition Finish", icon: Medal },
] as const;

export type ProjectCategory =
  | "Geospatial AI"
  | "Business Intelligence"
  | "Data Engineering"
  | "NLP / LLM"
  | "Machine Learning";

export interface ProjectDetailBlock {
  label: string;
  text: string;
}

export type ProjectVisual = "geospatial" | "climate" | "dashboard" | "analytics";

export interface Project {
  title: string;
  category: ProjectCategory;
  description: string;
  image: string;
  tags: string[];
  accent: string;
  badge: string;
  icon: IconType;
  link: string;
  demo?: string;
  visual: ProjectVisual;
  details: {
    problem: string;
    approach: string;
    data: string;
    keyFindings: string;
    impact: string;
    more: ProjectDetailBlock[];
  };
  pipeline?: string[];
}

export const projects: Project[] = [
  {
    title: "Sentinel-2 Multi-Temporal Crop Classification",
    category: "Geospatial AI",
    description:
      "Used multi-date Sentinel-2 satellite images and machine learning to classify cocoa, rubber and oil palm plantations for the Zindi Côte d'Ivoire Byte-Sized Agriculture Challenge.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "LightGBM", "Rasterio", "GeoPandas", "Scikit-learn"],
    accent: "bg-teal-500",
    badge: "2nd Place - Top Female",
    icon: Trophy,
    link: "https://github.com/janejeshen/Sentinel2-MultiTemporal-Crop-Classification",
    visual: "geospatial",
    details: {
      problem:
        "Cocoa, rubber and oil palm can look similar in satellite images, which makes it difficult to tell the crops apart when mapping large areas.",
      approach:
        "Prepared features from Sentinel-2 images taken over time and trained a gradient-boosting model to classify the three crop types.",
      data: "Multi-temporal Sentinel-2 satellite imagery with pixel-level labels from the Zindi Cote d'Ivoire Byte-Sized Agriculture Challenge.",
      keyFindings:
        "Using images from different dates helped the model distinguish crops that can look similar in a single satellite image.",
      impact: "Earned 2nd Place - Top Female in the challenge.",
      more: [
        { label: "Category", text: "Geospatial AI" },
        { label: "Ranking", text: "2nd Place - Top Female (Zindi)" },
      ],
    },
    pipeline: [
      "Sentinel-2 Scene",
      "Preprocessing",
      "Feature Engineering",
      "Model Training",
      "Prediction",
    ],
  },
  {
    title: "Climate & Health Risk Prediction",
    category: "Machine Learning",
    description:
      "Built an ensemble machine learning model for the AI4EAC Health Challenge to predict climate-related deaths using demographic, climate and vegetation data.",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "LightGBM", "Scikit-learn", "Pandas", "Feature Engineering"],
    accent: "bg-emerald-500",
    badge: "AI4EAC Health Challenge",
    icon: Medal,
    link: "https://github.com/janejeshen/climate-health-risk-prediction",
    visual: "climate",
    details: {
      problem:
        "In low-resource settings, climate-related health risks can be difficult to track, making it harder to plan ahead.",
      approach:
        "Prepared demographic, climate and vegetation features and trained a group of gradient-boosting models to estimate climate-related health risks.",
      data: "Demographic, climate and vegetation features provided for the AI4EAC Health Challenge, covering low-resource geographies.",
      keyFindings:
        "Combining demographic, climate and vegetation data gave the models more information than using climate data alone.",
      impact: "Created a prediction workflow that can support planning and help identify possible areas of risk.",
      more: [
        { label: "Category", text: "Machine Learning" },
        { label: "Setting", text: "AI4EAC Health Challenge" },
      ],
    },
    pipeline: [
      "Raw Features",
      "Cleaning",
      "Feature Engineering",
      "Ensemble Model",
      "Risk Prediction",
    ],
  },
  {
    title: "Sales Performance Dashboard",
    category: "Business Intelligence",
    description:
      "Built an interactive dashboard to track sales, compare product performance and explore trends across customers, regions and time.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    tags: ["Power BI", "Streamlit", "Python", "Pandas"],
    accent: "bg-teal-500",
    badge: "Live Demo",
    icon: BarChart3,
    link: "https://janejeshen-sales-performance-dashboard-streamlit-app-ggstz8.streamlit.app/",
    demo: "https://janejeshen-sales-performance-dashboard-streamlit-app-ggstz8.streamlit.app/",
    visual: "dashboard",
    details: {
      problem:
        "Sales information can be spread across different records, making it harder to follow performance and spot changes over time.",
      approach:
        "Created dashboard views for sales KPIs, customer activity and seasonal trends so users can explore performance in one place.",
      data: "Sales transaction data covering products, customers, regions and time — prepared and cleaned with Python and Pandas.",
      keyFindings:
        "The dashboard makes it easier to compare sales over time and see which products, customers and regions stand out.",
      impact: "The dashboard gives users a simple way to explore sales performance and identify trends.",
      more: [
        { label: "Category", text: "Business Intelligence" },
        { label: "Status", text: "Live demo available" },
      ],
    },
    pipeline: [
      "Source Data",
      "Cleaning (Pandas)",
      "Structured Tables",
      "Dashboard",
      "Insights",
    ],
  },
  {
    title: "Medical Appointment No-Show Analysis",
    category: "Machine Learning",
    description:
      "Explored medical appointment data and used statistical tests to understand patterns linked to missed appointments and suggest ways to improve attendance.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "Pandas", "Seaborn", "Statistical Testing"],
    accent: "bg-teal-400",
    badge: "EDA & Hypothesis Testing",
    icon: Star,
    link: "https://github.com/janejeshen/Medical-Appointment-No-Show-Analysis-Using-EDA-Statistical-Testing",
    visual: "analytics",
    details: {
      problem:
        "Missed appointments affect how clinics plan their time and serve patients. Understanding why they happen can help improve attendance.",
      approach:
        "Cleaned and explored appointment records, then used statistical tests to check which factors were linked to missed visits.",
      data: "Patient appointment records with demographics, scheduling details and attendance outcomes.",
      keyFindings:
        "The analysis showed patterns in appointment timing, waiting periods and patient details that may help explain missed visits.",
      impact: "Shared recommendations based on the analysis to help improve appointment attendance.",
      more: [
        { label: "Category", text: "Statistical Analytics" },
        { label: "Method", text: "EDA & Hypothesis Testing" },
      ],
    },
    pipeline: [
      "Raw Records",
      "Cleaning",
      "EDA",
      "Statistical Testing",
      "Recommendations",
    ],
  },
];

export const achievements = [
  {
    icon: Trophy,
    title: "Top Female Competition Award",
    text: "Received recognition for my performance in a data science competition.",
  },
  {
    icon: Medal,
    title: "Top 10 Competition Finish",
    text: "Finished among the top participants in a data challenge.",
  },
  {
    icon: BarChart3,
    title: "30+ Dashboards Delivered",
    text: "Created interactive dashboards for reporting and business decisions.",
  },
  {
    icon: Folder,
    title: "10+ Projects Completed",
    text: "Completed projects in data analysis, business intelligence, machine learning and AI.",
  },
] as const;

export const skillCategories = [
  {
    title: "Programming & Databases",
    icon: Code2,
    items: ["Python", "SQL", "PostgreSQL", "SQL Server", "Git", "Bash"],
  },
  {
    title: "Analytics & Statistics",
    icon: BarChart3,
    items: ["EDA", "Statistics", "Data Cleaning", "Data Validation", "Feature Engineering", "Data Analysis"],
  },
  {
    title: "Business Intelligence",
    icon: PieChart,
    items: ["Power BI", "DAX", "Excel", "Data Storytelling", "Dashboard Design"],
  },
  {
    title: "Machine Learning & AI",
    icon: Brain,
    items: ["Scikit-learn", "NLP", "LLMs", "Machine Learning", "AI Applications", "Prompt Engineering"],
  },
  {
    title: "Geospatial AI",
    icon: Map,
    items: ["Google Earth Engine", "CHIRPS", "ERA5", "GeoPandas", "Rasterio", "Folium", "Spatial Analysis"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    items: ["AWS", "Docker", "Linux / WSL", "dbt", "Streamlit", "Databricks", "GitHub"],
  },
] as const;

export const dataEngineeringJourney = {
  eyebrow: "Currently Learning",
  title: "Data Engineering",
  nodes: ["SQL", "Python", "Docker", "dbt", "AWS", "Data Pipelines", "Warehousing"],
  text: "I'm building my data engineering skills through practical work with pipelines, data transformations and cloud platforms.",
} as const;

export interface ExperienceContribution {
  category: string;
  description: string;
  icon: IconType;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  employmentType?: string;
  period?: string;
  summary: string;
  contributions: ExperienceContribution[];
}

export const experience: ExperienceEntry[] = [
  {
    company: "Kiondo Market",
    role: "Data Analyst / BI Analyst",
    employmentType: "Professional Experience",
    period: "July 2023 — Dec 2023",
    summary:
      "Worked with sales and product data to prepare reports and dashboards that helped the team keep track of business performance.",
    contributions: [
      {
        category: "BI & Dashboards",
        description: "Built Power BI dashboards to help the team review business performance.",
        icon: LayoutDashboard,
      },
      {
        category: "Business Metrics",
        description: "Turned business questions into metrics the team could track.",
        icon: Target,
      },
      {
        category: "Reporting",
        description: "Helped make regular reporting easier to manage.",
        icon: FileBarChart,
      },
      {
        category: "Decision Support",
        description: "Used reports and analysis to support business decisions.",
        icon: Lightbulb,
      },
    ],
  },
  {
    company: "Kurasa Africa",
    role: "Data Analyst / Intern",
    employmentType: "Part-time",
    period: "June 2025 — Sep 2025",
    summary:
      "Analyzed operational data and prepared reports and dashboards to help the team understand performance.",
    contributions: [
      {
        category: "Data Analysis",
        description: "Analyzed operational datasets.",
        icon: Database,
      },
      {
        category: "Reporting & BI",
        description: "Created reports and dashboards.",
        icon: BarChart3,
      },
      {
        category: "Decision Support",
        description: "Helped the team use data when making decisions.",
        icon: Lightbulb,
      },
      {
        category: "Python & SQL",
        description: "Worked with Python and SQL.",
        icon: Code2,
      },
    ],
  },
] as const;

export interface CareerStage {
  title: string;
  description: string;
  icon: IconType;
}

export const careerTimeline: CareerStage[] = [
  {
    title: "Data Analytics",
    description: "Clean and explore data, answer questions and share findings through reports and dashboards.",
    icon: BarChart3,
  },
  {
    title: "Business Intelligence",
    description: "Build dashboards that help people follow key metrics and understand performance.",
    icon: LayoutDashboard,
  },
  {
    title: "Machine Learning & AI",
    description: "Explore data with machine learning and work on projects involving geospatial analysis, NLP and AI.",
    icon: BrainCircuit,
  },
  {
    title: "Data Engineering",
    description: "Currently learning more about data pipelines, transformations, databases and cloud platforms.",
    icon: DatabaseZap,
  },
];

export const contact = {
  eyebrow: "Get in Touch",
  heading: "Let's Talk Data.",
  text: "I'm always happy to connect, learn from others and talk about data projects. Feel free to get in touch.",
  items: [
    { icon: MapPin, title: "Location", text: "Nairobi, Kenya" },
    { icon: Phone, title: "Phone", text: "+254 740 903 846", href: "tel:+254740903846" },
    { icon: Mail, title: "Email", text: "janenjuguna550@gmail.com", href: "mailto:janenjuguna550@gmail.com" },
  ],
} as const;

export const socials = [
  { label: "GitHub", icon: SiGithub, href: GITHUB_URL },
  { label: "LinkedIn", icon: SiLinkedin, href: LINKEDIN_URL },
] as const;

export const heroButtons = {
  primary: { label: "View Projects", href: "#projects", icon: ArrowRight },
  secondary: [
    { label: "Download CV", href: CV_URL },
    { label: "GitHub", href: GITHUB_URL, external: true },
    { label: "LinkedIn", href: LINKEDIN_URL, external: true },
  ],
} as const;