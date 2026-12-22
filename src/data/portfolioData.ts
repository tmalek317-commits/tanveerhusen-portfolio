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
  title: "PHP / Laravel Backend Developer",
  location: "Kalol, Gujarat, India",
  email: "tanveermalek587@gmail.com",
  phone: "+91-7622060419",
  linkedin: "https://www.linkedin.com/in/tanveer-malek-86603b264",
  linkedinDisplay: "www.linkedin.com/in/tanveer-malek-86603b264",
  status: "Open to Opportunities",
  headline: "Building Reliable Web Applications with Laravel & PHP.",
  subHeadline: "Backend-focused developer building practical business applications, API integrations, database-driven systems, and secure application workflows.",
  aboutParagraph: "PHP and Laravel Developer with 2+ years of hands-on experience in developing, maintaining and enhancing web applications and business management platforms.",
  aboutDetailed: "PHP and Laravel Developer with 2+ years of hands-on experience in developing, maintaining and enhancing web applications and business management platforms. Skilled in Core PHP, Laravel, Symfony, CodeIgniter, MySQL, REST API development and third-party API integrations. Experienced in CRM/ERP applications, patient management systems, contractor management platforms and clinic management solutions. Hands-on experience with authentication, role-based access control, database management, AJAX, Firebase, AI API integrations and application debugging."
};

export const highlightsData = [
  { label: "2+ Years Hands-On Experience", icon: "Briefcase" },
  { label: "6-Month Internship Included", icon: "GraduationCap" },
  { label: "PHP / Laravel Focus", icon: "Code2" },
  { label: "9+ Business Projects", icon: "FolderCheck" }
];

export const servicesData: ServiceItem[] = [
  {
    title: "Backend Development",
    description: "Build backend modules and implement business logic using Core PHP, Laravel, Symfony and CodeIgniter.",
    iconName: "Server"
  },
  {
    title: "Business Platforms",
    description: "Develop and maintain CRM/ERP, patient, clinic and contractor management applications.",
    iconName: "Layers"
  },
  {
    title: "API Development & Integration",
    description: "Develop REST APIs and integrate third-party services such as Firebase, Zendesk, OpenAI, Whisper and SMS gateways.",
    iconName: "Webhook"
  },
  {
    title: "Database Management",
    description: "Design and manage MySQL databases, including database operations and query optimization.",
    iconName: "Database"
  },
  {
    title: "Authentication & Security",
    description: "Implement authentication, authorization, role-based access control and OTP verification.",
    iconName: "ShieldCheck"
  },
  {
    title: "Debugging & Maintenance",
    description: "Identify, troubleshoot and resolve application bugs to improve functionality and stability.",
    iconName: "Wrench"
  }
];

// Items with highlight: true are shown as the core stack
export const skillGroupsData: SkillGroup[] = [
  {
    category: "Backend & APIs",
    icon: "Server",
    items: [
      { name: "Core PHP", highlight: true },
      { name: "Laravel", highlight: true },
      { name: "REST API Development", highlight: true },
      { name: "PHP OOP" },
      { name: "Symfony" },
      { name: "CodeIgniter" },
      { name: "JSON" },
      { name: "Authentication" },
      { name: "Authorization" },
      { name: "Role-Based Access Control" },
      { name: "OTP Verification" }
    ]
  },
  {
    category: "Integrations & Tools",
    icon: "Plug",
    items: [
      { name: "Third-Party API Integration" },
      { name: "Firebase Notifications" },
      { name: "Zendesk API" },
      { name: "OpenAI API" },
      { name: "Whisper API" },
      { name: "SMS Gateway Integration" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Composer" },
      { name: "Postman" }
    ]
  },
  {
    category: "Frontend & Mobile",
    icon: "Monitor",
    items: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "jQuery" },
      { name: "AJAX" },
      { name: "Kotlin (Android)" }
    ]
  },
  {
    category: "Database",
    icon: "Database",
    items: [
      { name: "MySQL", highlight: true },
      { name: "Database Design" },
      { name: "Database Management" },
      { name: "Query Optimization" }
    ]
  }
];

export const experienceData: ExperienceItem = {
  position: "Laravel Developer",
  period: "September 2024 – Present",
  description: "Develop and maintain business web applications using Core PHP and Laravel.",
  responsibilities: [
    "Build backend modules and implement business logic based on project requirements.",
    "Develop and integrate REST APIs and third-party services.",
    "Implement authentication, user management and role-based access functionality.",
    "Work with MySQL databases, including database operations and query optimization.",
    "Develop and maintain modules for business management platforms.",
    "Identify, troubleshoot and resolve application bugs to improve functionality and stability.",
    "Work with PHP-based frameworks, including Laravel, Symfony and CodeIgniter."
  ],
  note: "Includes a six-month internship."
};

export const featuredProjects: Project[] = [
  {
    id: "smart-support",
    name: "Smart Support",
    category: "Contractor & Company Management Platform",
    technology: ["Laravel", "PHP", "MySQL", "JavaScript"],
    description: "A contractor and company management platform with separate Company, Contractor and Admin modules.",
    keyFeatures: [
      "Developed a platform with separate Company, Contractor and Admin modules.",
      "Implemented contractor registration and document upload functionality for licensing and verification.",
      "Developed contractor management and subscription plans based on contractor limits.",
      "Built administrative features for managing companies, subscription plans, limits and accounts.",
      "Worked on database operations, user management and business workflows."
    ],
    contribution: "Built contractor registration with licensing documents, subscription plans based on contractor limits, and the administrative features.",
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
    id: "patientcare",
    name: "PatientCare",
    category: "Smart Patient Registration & Management System",
    technology: ["Laravel", "PHP", "MySQL", "Kotlin (Android)", "SMS SIM Gateway"],
    description: "A patient management solution to simplify reception operations, reduce manual registration efforts, enable faster patient identification and streamline consultation visit management.",
    keyFeatures: [
      "Developed Admin and Staff login with role-based permissions for controlled access to system functionalities.",
      "Implemented quick patient registration with unique Patient IDs for easy identification and record management.",
      "Developed existing patient search using Patient ID, mobile number, name and village to avoid duplicate registration.",
      "Implemented consultation and visit management with doctor/specialist selection, illness details, visit history and previous visit reuse.",
      "Added optional patient referral details and historical patient data import functionality.",
      "Developed an Android SMS application using Kotlin with secure device pairing through an 8-digit verification code.",
      "Integrated SIM-based SMS automation with patient filtering, predefined/custom message templates and background message processing.",
      "Implemented SMS history tracking with message delivery status."
    ],
    contribution: "Developed patient registration, search and visit management, plus a Kotlin Android app for SIM-based SMS automation.",
    workflow: [
      "Patient Search",
      "Registration",
      "Patient ID",
      "Consultation",
      "Visit History"
    ],
    secondaryWorkflow: [
      "Patient Filter",
      "Message Template",
      "SIM SMS",
      "Delivery Status"
    ],
    featured: true
  },
  {
    id: "consentz",
    name: "Consentz",
    category: "Clinic Management Platform",
    technology: ["Symfony", "PHP", "MySQL", "JavaScript", "AJAX", "Firebase", "Zendesk API", "OpenAI API", "Whisper API"],
    description: "A clinic management platform covering patient management, referral programs, a patient portal, support tickets and AI-assisted features.",
    keyFeatures: [
      "Developed patient management, referral programs and patient portal functionality.",
      "Implemented permission-based Sub-Admin access and Firebase chat notifications.",
      "Enhanced the existing Treatment Notes feature by adding voice input and audio uploads with backend validation and OpenAI Whisper API transcription.",
      "Enhanced the existing website template editor with OpenAI API integration, enabling AI-based content and styling changes through natural-language prompts.",
      "Built centralized Admin Outbox Management for Email and SMS, with AJAX listings, filtering and pagination.",
      "Implemented environment-based Email and SMS logging to prevent actual notifications from staging environments.",
      "Integrated Zendesk API for ticket management, replies, internal notes, status updates, search and filtering.",
      "Resolved application bugs and improved overall system stability."
    ],
    contribution: "Added Whisper voice transcription to Treatment Notes, AI-based template editing, Zendesk ticket management and a centralized Email/SMS outbox.",
    workflow: [
      "Treatment Notes",
      "Voice / Audio Upload",
      "Validation",
      "Whisper Transcription"
    ],
    secondaryWorkflow: [
      "Chat",
      "Firebase Notifications"
    ],
    featured: true
  }
];

export const additionalProjects: AdditionalProject[] = [
  { name: "Scalitupse", category: "Core PHP Web Application" },
  { name: "Schoolhouse Grill", category: "Business Application" },
  { name: "Smart Support Bulk", category: "Business Application" },
  { name: "Birth Dairies", category: "Business Application" },
  { name: "FeelMeet", category: "Business Application" },
  { name: "Sobby", category: "Business Application" }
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
    description: "Strong focus on Core PHP, Laravel, Symfony, business logic, and server-side application development."
  },
  {
    title: "REAL-WORLD EXPERIENCE",
    description: "Hands-on experience with CRM/ERP, patient, clinic, and contractor management applications."
  },
  {
    title: "API INTEGRATION",
    description: "Experience integrating Firebase, Zendesk, OpenAI, Whisper, and SMS gateways into business applications."
  },
  {
    title: "PROBLEM SOLVING",
    description: "Experience debugging existing applications, resolving issues, and improving functionality."
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "MASTER OF COMPUTER APPLICATIONS (MCA)",
    institution: "LDRP Institute of Technology & Research",
    period: "2022 – 2024",
    cgpa: "7.76"
  },
  {
    degree: "BACHELOR OF COMMERCE (B.COM)",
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
