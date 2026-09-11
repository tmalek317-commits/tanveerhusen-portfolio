import type {
  Project,
  AdditionalProject,
  SkillGroup,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  ServiceItem,
  ValueCard,
  DevelopmentStep
} from '../types';

export const personalInfo = {
  name: "Tanveerhusen Malek",
  logoText: "TM",
  title: "Laravel / PHP Developer",
  location: "Kalol, Gujarat, India",
  email: "tanveermalek587@gmail.com",
  phone: "+91-7622060419",
  linkedin: "https://www.linkedin.com/in/tanveer-malek",
  linkedinDisplay: "www.linkedin.com/in/tanveer-malek",
  status: "Open to Opportunities",
  headline: "Building Reliable Web Applications with Laravel & PHP.",
  subHeadline: "Backend-focused developer building practical business applications, API integrations, database-driven systems, and secure application workflows.",
  aboutParagraph: "Laravel/PHP Developer with hands-on experience in Laravel, Core PHP, MySQL, API integration, authentication, role and permission management, debugging, and real-world business application development.",
  aboutDetailed: "Laravel/PHP Developer with hands-on experience building and maintaining real-world web applications using Laravel and Core PHP. Experienced in backend development, business logic, API integration, authentication, role and permission management, MySQL database operations, debugging, and application maintenance. Currently working as a Laravel Developer and continuously strengthening backend development, software problem-solving, and real-world application development skills.",
  whatIWorkWith: [
    "Laravel",
    "PHP",
    "MySQL",
    "REST APIs",
    "Authentication",
    "Permissions",
    "Firebase",
    "JavaScript"
  ]
};

export const highlightsData = [
  { label: "2+ Years Professional Experience", icon: "Briefcase" },
  { label: "6 Month Internship Experience", icon: "GraduationCap" },
  { label: "Laravel / PHP Focus", icon: "Code2" },
  { label: "7+ Business Projects", icon: "FolderCheck" }
];

export const servicesData: ServiceItem[] = [
  {
    title: "Backend Development",
    description: "Build and maintain backend functionality using Laravel and Core PHP.",
    iconName: "Server"
  },
  {
    title: "Laravel Development",
    description: "Develop business applications and backend workflows using Laravel.",
    iconName: "Layers"
  },
  {
    title: "API Integration",
    description: "Integrate third-party APIs and connect external services with application workflows.",
    iconName: "Webhook"
  },
  {
    title: "Database Management",
    description: "Work with MySQL databases, data operations, relationships, and application-driven workflows.",
    iconName: "Database"
  },
  {
    title: "Authentication & Permissions",
    description: "Implement authentication, role-based access, and permission-based functionality.",
    iconName: "ShieldCheck"
  },
  {
    title: "Debugging & Maintenance",
    description: "Identify application issues, resolve bugs, and improve overall application functionality.",
    iconName: "Wrench"
  }
];

export const skillGroupsData: SkillGroup[] = [
  {
    category: "PRIMARY TECHNOLOGIES",
    items: [
      { name: "Laravel", level: "Primary", highlight: true },
      { name: "Core PHP", level: "Primary", highlight: true },
      { name: "PHP", level: "Primary", highlight: true },
      { name: "MySQL", level: "Primary", highlight: true }
    ]
  },
  {
    category: "FRAMEWORKS",
    items: [
      { name: "Laravel", level: "Primary", highlight: true },
      { name: "CodeIgniter", level: "Basic" },
      { name: "Symfony", level: "Basic" }
    ]
  },
  {
    category: "FRONTEND",
    items: [
      { name: "HTML", level: "Working Knowledge" },
      { name: "CSS", level: "Working Knowledge" },
      { name: "JavaScript", level: "Working Knowledge" }
    ]
  },
  {
    category: "BACKEND & APPLICATION WORKFLOWS",
    items: [
      { name: "API Integration", level: "Primary" },
      { name: "Authentication", level: "Primary" },
      { name: "Role-Based Access (RBAC)", level: "Primary" },
      { name: "Permission-Based Access", level: "Primary" },
      { name: "OTP Verification Workflows", level: "Working Knowledge" },
      { name: "Session Management", level: "Working Knowledge" },
      { name: "Firebase Notifications", level: "Working Knowledge" },
      { name: "Business Workflow Development", level: "Primary" }
    ]
  },
  {
    category: "DATABASE",
    items: [
      { name: "MySQL", level: "Primary" },
      { name: "Database Management & Schema Relations", level: "Primary" }
    ]
  }
];

export const experienceData: ExperienceItem = {
  position: "Laravel / PHP Developer",
  period: "September 2024 – Present",
  description: "Working on real-world web applications using Laravel and Core PHP, contributing to backend development, business logic, API integrations, database operations, authentication, permissions, debugging, and application improvements.",
  responsibilities: [
    "Developed and maintained web applications using Laravel and Core PHP.",
    "Built backend features and business logic.",
    "Integrated third-party APIs.",
    "Worked with MySQL databases and database-driven workflows.",
    "Implemented authentication functionality.",
    "Implemented role-based and permission-based access.",
    "Worked on OTP and verification workflows.",
    "Integrated Firebase notifications.",
    "Identified and resolved application bugs.",
    "Contributed to multiple business applications.",
    "Improved application functionality through feature development and maintenance."
  ],
  timelineSteps: [
    "2024",
    "6-Month Internship Experience",
    "Laravel / PHP Development",
    "September 2024 – Present"
  ]
};

export const featuredProjects: Project[] = [
  {
    id: "smart-support",
    name: "Smart Support",
    category: "Contractor & Company Management Platform",
    technology: ["Laravel", "PHP", "MySQL"],
    description: "Contributed to the development of a Laravel-based platform designed to manage companies, contractors, subscriptions, licensing documents, and administrative workflows.",
    keyFeatures: [
      "Company management",
      "Contractor registration",
      "Contractor management",
      "Document uploads",
      "Licensing and verification workflow",
      "Subscription plans",
      "Contractor limits",
      "Admin management",
      "User management",
      "Database operations",
      "Business workflows"
    ],
    contribution: "Worked on application functionality, database operations, user management, and business workflows.",
    workflow: [
      "Company",
      "Contractors",
      "Documents",
      "Verification",
      "Subscription",
      "Administration"
    ],
    featured: true
  },
  {
    id: "consentz",
    name: "Consentz",
    category: "Clinic Management Platform",
    technology: ["Symfony", "PHP", "MySQL", "Firebase"],
    description: "Contributed to the development of a Symfony-based clinic management platform supporting patient management, referral workflows, patient document access, permission-based sub-admin functionality, and communication features.",
    keyFeatures: [
      "Patient management",
      "Referral program",
      "Patient panel",
      "Patient profiles",
      "Patient document access",
      "Sub-admin access",
      "Permission-based functionality",
      "Firebase notifications",
      "Chat functionality",
      "Bug fixing"
    ],
    contribution: "Implemented patient-related functionality, referral features, permission-based access, patient document functionality, Firebase notifications, and bug fixes.",
    workflow: [
      "Patient",
      "Login",
      "Profile",
      "Documents"
    ],
    secondaryWorkflow: [
      "Chat",
      "Firebase Notifications"
    ],
    featured: true
  },
  {
    id: "scalitupse",
    name: "Scalitupse",
    category: "Core PHP Web Application",
    technology: ["Core PHP", "JavaScript", "APIs", "MySQL"],
    description: "Developed a Core PHP web application involving responsive UI, mobile verification, OTP authentication, agent verification, API integration, and an automated call workflow.",
    keyFeatures: [
      "Responsive landing page",
      "Country-code selection",
      "Mobile number verification",
      "Agent verification API",
      "OTP generation",
      "Session-based OTP verification",
      "Automated call workflow",
      "API integration"
    ],
    contribution: "Developed the responsive interface and verification workflow, integrated APIs, implemented OTP handling, and worked on the automated call workflow.",
    workflow: [
      "User",
      "Mobile Number",
      "OTP Generation",
      "OTP Verification",
      "Agent Verification",
      "Automated Call"
    ],
    featured: true
  }
];

export const additionalProjects: AdditionalProject[] = [
  { name: "Schoolhouse Grill", category: "Business Application" },
  { name: "Smart Support Bulk", category: "Business Application" },
  { name: "Birth Dairies", category: "Business Application" },
  { name: "FeelMeet", category: "Business Application" },
  { name: "Sobby", category: "Business Application" },
  { name: "Other Business Applications", category: "Custom Backend Workflows" }
];

export const developmentSteps: DevelopmentStep[] = [
  {
    step: "01",
    title: "Understand",
    description: "Understand the business requirement and expected workflow."
  },
  {
    step: "02",
    title: "Plan",
    description: "Break the requirement into application functionality and data flow."
  },
  {
    step: "03",
    title: "Develop",
    description: "Build backend functionality using Laravel/PHP."
  },
  {
    step: "04",
    title: "Integrate",
    description: "Connect APIs, authentication, notifications, and external services where required."
  },
  {
    step: "05",
    title: "Test & Debug",
    description: "Identify issues and improve application behavior."
  },
  {
    step: "06",
    title: "Improve",
    description: "Maintain and enhance the application based on requirements."
  }
];

export const whatIBringCards: ValueCard[] = [
  {
    title: "BACKEND FOCUS",
    description: "Strong focus on Laravel, PHP, business logic, and server-side application development."
  },
  {
    title: "REAL-WORLD EXPERIENCE",
    description: "Hands-on experience contributing to practical business applications and application workflows."
  },
  {
    title: "API INTEGRATION",
    description: "Experience working with third-party APIs, OTP workflows, verification systems, and notifications."
  },
  {
    title: "PROBLEM SOLVING",
    description: "Experience debugging existing applications, resolving issues, and improving functionality."
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "MASTER OF COMPUTER APPLICATION",
    institution: "LDRP Institute of Technology & Research",
    period: "2022 – 2024",
    cgpa: "7.76"
  },
  {
    degree: "BACHELOR OF COMMERCE",
    institution: "Prin. M.C. Shah Commerce College",
    period: "2019 – 2022",
    cgpa: "6.97"
  }
];

export const certificationsData: CertificationItem[] = [
  {
    title: "DATABASE MANAGEMENT SYSTEM",
    issuer: "Great Learning"
  },
  {
    title: "JAVA DEVELOPMENT COURSE",
    issuer: "QSpiders"
  }
];

export const careerFocusText = "Continuously strengthening backend development, Laravel expertise, database management, API integration, application architecture, debugging, and problem-solving skills.";

export const careerFocusBadges = ["Laravel", "PHP", "MySQL", "REST APIs", "JavaScript"];
