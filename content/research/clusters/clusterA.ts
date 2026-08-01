/**
 * ============================================================
 * NICRG Research Module
 * Strategic Research Cluster A
 *
 * File: clusterA.ts
 * Version: 4.0.0
 *
 * Cluster:
 * Human Capital & Education
 *
 * Purpose:
 * Defines the master configuration and content for
 * Strategic Research Cluster A.
 *
 * This file serves as the reference implementation
 * for all remaining Strategic Research Clusters.
 * ============================================================
 */

import type {
  ResearchCluster,
  ClusterIdentity,
  Metadata,
  ThemeColor,
  IconName,
  ClusterNavigationItem,
} from "./types";

/* ============================================================
   Cluster Identity
============================================================ */

export const identity: ClusterIdentity = {

  id: "cluster-a",

  slug: "cluster-a",

  shortName: "Cluster A",

  name: "Human Capital & Education",

  description:
    "Advancing interdisciplinary research that strengthens education, learning systems, workforce development, and human capital for sustainable national transformation.",

  color: "emerald",

  icon: "graduation",

  established: "2026",

};

/* ============================================================
   Theme Configuration
============================================================ */

export const theme = {

  primary: "emerald" as ThemeColor,

  secondary: "blue" as ThemeColor,

  accent: "amber" as ThemeColor,

  neutral: "slate" as ThemeColor,

};

/* ============================================================
   Icon Configuration
============================================================ */

export const icons = {

  primary: "graduation" as IconName,

  overview: "book-open" as IconName,

  research: "microscope" as IconName,

  projects: "research" as IconName,

  publications: "file" as IconName,

  partnerships: "handshake" as IconName,

  resources: "download" as IconName,

  events: "calendar" as IconName,

  news: "newspaper" as IconName,

  dashboard: "chart-bar" as IconName,

  contact: "mail" as IconName,

};

/* ============================================================
   Cluster Navigation
============================================================ */

export const navigation: ClusterNavigationItem[] = [

  {
    id: "overview",
    label: "Overview",
    href: "#overview",
    icon: "book-open",
  },

  {
    id: "research",
    label: "Research Areas",
    href: "#research-areas",
    icon: "research",
  },

  {
    id: "projects",
    label: "Projects",
    href: "#projects",
    icon: "microscope",
  },

  {
    id: "publications",
    label: "Publications",
    href: "#publications",
    icon: "file",
  },

  {
    id: "partnerships",
    label: "Partnerships",
    href: "#partnerships",
    icon: "handshake",
  },

  {
    id: "resources",
    label: "Resources",
    href: "#resources",
    icon: "download",
  },

  {
    id: "news",
    label: "News",
    href: "#news",
    icon: "newspaper",
  },

  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    icon: "mail",
  },

];

/* ============================================================
   SEO Configuration
============================================================ */

export const seo = {

  title:
    "Cluster A | Human Capital & Education | NICRG",

  description:
    "Strategic Research Cluster A advances interdisciplinary research that strengthens education, learning systems, workforce development, and human capital for sustainable national development.",

  keywords: [

    "Education",

    "Human Capital",

    "Teacher Education",

    "Curriculum",

    "Educational Technology",

    "STEM Education",

    "Learning Sciences",

    "Education Policy",

    "Workforce Development",

    "Nigeria",

    "NICRG",

  ],

};

/* ============================================================
   Metadata
============================================================ */

export const metadata: Metadata = {

  version: "4.0.0",

  createdAt: "2026-07-29",

  updatedAt: "2026-07-29",

  createdBy: "NICRG",

  updatedBy: "NICRG",

};

/* ============================================================
   Placeholder
   Remaining sections are implemented in Parts 2–10.
============================================================ */

export const clusterA = {} as ResearchCluster;

export default clusterA;
/* ============================================================
   STRATEGY
   Cluster A
   Human Capital & Education
============================================================ */

/* ============================================================
   Hero
============================================================ */

export const hero: ClusterHeroProps = {

  badge: "Strategic Research Cluster",

  title: identity.name,

  description:
    "Advancing interdisciplinary research that strengthens education, develops human capital, promotes innovation, and informs evidence-based policies that improve learning outcomes and national development.",

  statistics: [

    {
      label: "Research Areas",
      value: 20,
    },

    {
      label: "Strategic Themes",
      value: 6,
    },

    {
      label: "Priority Programmes",
      value: 8,
    },

    {
      label: "SDGs Supported",
      value: 5,
    },

  ],

  primaryAction: {

    label: "Explore Research",

    href: "#research",

  },

  secondaryAction: {

    label: "Partner With Us",

    href: "#contact",

  },

};

/* ============================================================
   Overview
============================================================ */

export const overview: ClusterOverviewProps = {

  badge: "Overview",

  title: "Strengthening Human Capacity Through Research",

  description:
    "Cluster A serves as NICRG's flagship platform for interdisciplinary research on education, learning, workforce development, and human capital. The Cluster integrates expertise from education, psychology, technology, economics, health, and public policy to generate evidence that improves educational systems and supports sustainable national development.",

};

/* ============================================================
   Vision
============================================================ */

export const vision = {

  title: "Vision",

  statement:
    "To become Africa's leading interdisciplinary research cluster for education, learning, and human capital development, producing research that transforms policy, strengthens institutions, and improves lives.",

};

/* ============================================================
   Mission
============================================================ */

export const mission = {

  title: "Mission",

  statement:
    "To generate rigorous interdisciplinary research, foster innovation, strengthen partnerships, and translate evidence into policies and practices that improve education, workforce readiness, lifelong learning, and national development.",

};

/* ============================================================
   Philosophy
============================================================ */

export const philosophy = {

  title: "Research Philosophy",

  statement:
    "Excellent research should not remain within academic journals. It should influence policy, strengthen institutions, empower communities, and improve the quality of life for present and future generations.",

};

/* ============================================================
   Core Values
============================================================ */

export const values = [

  "Research Excellence",

  "Integrity",

  "Innovation",

  "Collaboration",

  "Inclusiveness",

  "Equity",

  "Evidence-Informed Policy",

  "National Development",

  "Global Relevance",

  "Societal Impact",

];

/* ============================================================
   Strategic Objectives
============================================================ */

export const objectives = [

  "Advance interdisciplinary educational research.",

  "Improve teaching and learning outcomes.",

  "Strengthen teacher preparation and professional development.",

  "Promote curriculum innovation.",

  "Advance educational technology and AI-enabled learning.",

  "Support lifelong learning and workforce development.",

  "Generate evidence that informs public policy.",

  "Strengthen national human capital development.",

  "Expand interdisciplinary research collaborations.",

  "Contribute to the achievement of the Sustainable Development Goals.",

];

/* ============================================================
   Strategic Priorities
============================================================ */

export const priorities = [

  "Early Childhood Education",

  "STEM Education",

  "Teacher Development",

  "Curriculum Innovation",

  "Educational Technology",

  "Learning Sciences",

  "Education Policy",

  "Human Capital Development",

];

/* ============================================================
   Sustainable Development Goals
============================================================ */

export const sdgs = [

  "SDG 4 — Quality Education",

  "SDG 8 — Decent Work and Economic Growth",

  "SDG 9 — Industry, Innovation and Infrastructure",

  "SDG 10 — Reduced Inequalities",

  "SDG 17 — Partnerships for the Goals",

];

/* ============================================================
   Strategy Domain
============================================================ */

export const strategy: ClusterStrategy = {

  hero,

  overview,

  vision,

  mission,

  philosophy,

  values,

  objectives,

  priorities,

  sdgs,

};
/* =====================================================================
   RESEARCH
===================================================================== */

/* ============================================================
   Research Areas
============================================================ */

export const researchAreas: T.ResearchArea[] = [

  {
    id: "early-childhood-education",
    title: "Early Childhood Education",
    description:
      "Advancing research on early learning, child development, school readiness, and foundational education that improves long-term educational outcomes.",

    icon: "baby",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Early Childhood",
      "Preschool",
      "Child Development",
      "Learning",
      "School Readiness",
    ],
  },

  {
    id: "basic-education",

    title: "Basic Education",

    description:
      "Strengthening foundational education through curriculum improvement, assessment, teaching quality, and educational reform.",

    icon: "school",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Primary Education",
      "Basic Education",
      "Learning",
      "Schools",
    ],
  },

  {
    id: "secondary-education",

    title: "Secondary Education",

    description:
      "Research supporting effective secondary education, learner achievement, educational transitions, and curriculum innovation.",

    icon: "graduation",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Secondary",
      "Curriculum",
      "Assessment",
      "Teaching",
    ],
  },

  {
    id: "higher-education",

    title: "Higher Education",

    description:
      "Improving universities and tertiary institutions through research, governance, innovation, and quality assurance.",

    icon: "university",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Universities",
      "Research",
      "Higher Education",
    ],
  },

  {
    id: "tvet",

    title: "Technical & Vocational Education",

    description:
      "Developing workforce-ready graduates through technical education, vocational skills, and industry partnerships.",

    icon: "tool",

    color: "amber",

    priority: "High",

    status: "Active",

    keywords: [
      "TVET",
      "Skills",
      "Workforce",
    ],
  },

  {
    id: "teacher-education",

    title: "Teacher Education",

    description:
      "Strengthening teacher preparation, instructional quality, professional learning, and educational leadership.",

    icon: "users",

    color: "blue",

    priority: "High",

    status: "Active",

    keywords: [
      "Teachers",
      "Professional Development",
      "Pedagogy",
    ],
  },

  {
    id: "curriculum",

    title: "Curriculum & Instruction",

    description:
      "Research on curriculum design, instructional innovation, learning progression, and educational effectiveness.",

    icon: "book-open",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Curriculum",
      "Instruction",
      "Teaching",
    ],
  },

  {
    id: "educational-technology",

    title: "Educational Technology",

    description:
      "Exploring digital learning, artificial intelligence, learning technologies, and technology-enabled instruction.",

    icon: "laptop",

    color: "purple",

    priority: "High",

    status: "Active",

    keywords: [
      "EdTech",
      "Digital Learning",
      "AI",
    ],
  },

  {
    id: "stem",

    title: "STEM Education",

    description:
      "Improving science, technology, engineering, and mathematics education through innovative interdisciplinary research.",

    icon: "atom",

    color: "blue",

    priority: "High",

    status: "Active",

    keywords: [
      "STEM",
      "Science",
      "Technology",
      "Engineering",
      "Mathematics",
    ],
  },

  {
    id: "mathematics",

    title: "Mathematics Education",

    description:
      "Advancing mathematical reasoning, numeracy, problem solving, teacher knowledge, and classroom practice.",

    icon: "calculator",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Mathematics",
      "Numeracy",
      "Reasoning",
    ],
  },

  {
    id: "science",

    title: "Science Education",

    description:
      "Strengthening science teaching, inquiry learning, laboratory education, and scientific literacy.",

    icon: "flask",

    color: "cyan",

    priority: "High",

    status: "Active",

    keywords: [
      "Science",
      "Inquiry",
      "Laboratory",
    ],
  },

  {
    id: "language-literacy",

    title: "Language & Literacy Education",

    description:
      "Supporting multilingual education, literacy development, reading, writing, and language policy.",

    icon: "languages",

    color: "rose",

    priority: "High",

    status: "Active",

    keywords: [
      "Literacy",
      "Language",
      "Reading",
    ],
  },

  {
    id: "inclusive-education",

    title: "Inclusive & Special Education",

    description:
      "Promoting equitable learning opportunities for learners with diverse educational needs.",

    icon: "accessibility",

    color: "blue",

    priority: "High",

    status: "Active",

    keywords: [
      "Inclusive Education",
      "Special Needs",
      "Accessibility",
    ],
  },

  {
    id: "educational-leadership",

    title: "Educational Leadership",

    description:
      "Research on school leadership, governance, educational management, and institutional improvement.",

    icon: "briefcase",

    color: "amber",

    priority: "High",

    status: "Active",

    keywords: [
      "Leadership",
      "Governance",
      "Management",
    ],
  },

  {
    id: "measurement",

    title: "Educational Measurement & Evaluation",

    description:
      "Improving assessment systems, educational measurement, psychometrics, and programme evaluation.",

    icon: "chart-bar",

    color: "indigo",

    priority: "High",

    status: "Active",

    keywords: [
      "Assessment",
      "Evaluation",
      "Psychometrics",
    ],
  },

  {
    id: "learning-sciences",

    title: "Learning Sciences",

    description:
      "Understanding how people learn through interdisciplinary research integrating education, psychology, neuroscience, and technology.",

    icon: "brain",

    color: "purple",

    priority: "High",

    status: "Active",

    keywords: [
      "Learning",
      "Cognition",
      "Neuroscience",
    ],
  },

  {
    id: "human-capital",

    title: "Human Capital Development",

    description:
      "Strengthening national capacity through education, workforce development, lifelong learning, and skills acquisition.",

    icon: "users",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Human Capital",
      "Skills",
      "Development",
    ],
  },

  {
    id: "workforce",

    title: "Workforce Development",

    description:
      "Preparing individuals for productive employment through education, innovation, entrepreneurship, and lifelong learning.",

    icon: "briefcase",

    color: "amber",

    priority: "High",

    status: "Active",

    keywords: [
      "Employment",
      "Skills",
      "Workforce",
    ],
  },

  {
    id: "education-policy",

    title: "Education Policy",

    description:
      "Generating evidence that informs educational policy, governance, financing, and institutional reform.",

    icon: "landmark",

    color: "blue",

    priority: "High",

    status: "Active",

    keywords: [
      "Policy",
      "Governance",
      "Education Reform",
    ],
  },

  {
    id: "lifelong-learning",

    title: "Lifelong Learning",

    description:
      "Promoting continuous learning across all stages of life through formal, informal, and non-formal education.",

    icon: "refresh",

    color: "emerald",

    priority: "High",

    status: "Active",

    keywords: [
      "Lifelong Learning",
      "Adult Education",
      "Skills",
    ],
  },

];
/* =====================================================================
   Research Themes
===================================================================== */

export const researchThemes: T.ResearchTheme[] = [

  {
    id: "learning-teaching-curriculum",

    title: "Learning, Teaching & Curriculum Innovation",

    description:
      "Advancing evidence-based teaching, curriculum design, learner engagement, assessment, instructional improvement, and educational innovation across all levels of education.",

    icon: "book-open",

    objectives: [

      "Improve teaching quality.",

      "Strengthen curriculum design.",

      "Promote evidence-informed instructional practice.",

      "Improve student learning outcomes.",

    ],

    researchAreas: [

      "Early Childhood Education",

      "Basic Education",

      "Secondary Education",

      "Curriculum & Instruction",

      "Mathematics Education",

      "Science Education",

      "Language & Literacy Education",

      "Educational Measurement & Evaluation",

    ],

    expectedOutputs: [

      "Curriculum Frameworks",

      "Teaching Models",

      "Instructional Toolkits",

      "Policy Briefs",

    ],

    sdgs: ["SDG 4"],

  },

  {

    id: "teacher-quality",

    title: "Teacher Quality & Professional Development",

    description:
      "Strengthening teacher preparation, instructional leadership, mentoring, professional learning, and educational leadership for sustainable educational improvement.",

    icon: "graduation-cap",

    objectives: [

      "Strengthen teacher education.",

      "Improve professional learning.",

      "Develop instructional leadership.",

    ],

    researchAreas: [

      "Teacher Education",

      "Educational Leadership",

      "Educational Measurement & Evaluation",

      "Curriculum & Instruction",

    ],

    expectedOutputs: [

      "Teacher Competency Frameworks",

      "Professional Development Models",

      "Leadership Guides",

    ],

    sdgs: ["SDG 4"],

  },

  {

    id: "digital-learning",

    title: "Educational Technology, AI & Digital Learning",

    description:
      "Exploring digital transformation, artificial intelligence, educational technologies, online learning, and learning analytics that enhance educational effectiveness.",

    icon: "laptop",

    objectives: [

      "Advance AI-enabled education.",

      "Promote digital learning.",

      "Support technology integration.",

    ],

    researchAreas: [

      "Educational Technology",

      "Learning Sciences",

      "Teacher Education",

      "STEM Education",

      "Curriculum & Instruction",

    ],

    expectedOutputs: [

      "Digital Learning Frameworks",

      "AI Teaching Models",

      "Technology Guidelines",

    ],

    sdgs: [

      "SDG 4",

      "SDG 9",

    ],

  },

  {

    id: "stem-innovation",

    title: "STEM Education & Innovation",

    description:
      "Advancing interdisciplinary STEM education through innovative pedagogies, scientific inquiry, mathematical reasoning, engineering education, and emerging technologies.",

    icon: "atom",

    objectives: [

      "Strengthen STEM learning.",

      "Promote innovation.",

      "Increase scientific literacy.",

    ],

    researchAreas: [

      "STEM Education",

      "Mathematics Education",

      "Science Education",

      "Educational Technology",

    ],

    expectedOutputs: [

      "STEM Curriculum",

      "Innovation Frameworks",

      "Teacher Resources",

    ],

    sdgs: [

      "SDG 4",

      "SDG 9",

    ],

  },

  {

    id: "inclusive-learning",

    title: "Inclusive Education & Lifelong Learning",

    description:
      "Promoting equitable access to quality education through inclusive educational practices, special education, adult learning, and lifelong learning opportunities.",

    icon: "heart-handshake",

    objectives: [

      "Improve inclusion.",

      "Support lifelong learning.",

      "Reduce educational inequalities.",

    ],

    researchAreas: [

      "Inclusive & Special Education",

      "Language & Literacy Education",

      "Lifelong Learning",

      "Early Childhood Education",

    ],

    expectedOutputs: [

      "Inclusive Education Models",

      "Adult Learning Frameworks",

      "Accessibility Guidelines",

    ],

    sdgs: [

      "SDG 4",

      "SDG 10",

    ],

  },

  {

    id: "human-capital",

    title: "Human Capital & Workforce Development",

    description:
      "Generating evidence that connects education with workforce readiness, entrepreneurship, skills development, employability, and national productivity.",

    icon: "briefcase",

    objectives: [

      "Strengthen workforce development.",

      "Improve employability.",

      "Support national productivity.",

    ],

    researchAreas: [

      "Technical & Vocational Education",

      "Human Capital Development",

      "Workforce Development",

      "Higher Education",

    ],

    expectedOutputs: [

      "Skills Frameworks",

      "TVET Models",

      "Employment Policy Briefs",

    ],

    sdgs: [

      "SDG 4",

      "SDG 8",

    ],

  },

  {

    id: "education-policy",

    title: "Education Policy, Governance & Leadership",

    description:
      "Producing evidence that informs educational governance, institutional leadership, financing, accountability, and policy reform.",

    icon: "landmark",

    objectives: [

      "Strengthen governance.",

      "Improve educational policy.",

      "Support institutional reform.",

    ],

    researchAreas: [

      "Education Policy",

      "Educational Leadership",

      "Higher Education",

      "Educational Measurement & Evaluation",

    ],

    expectedOutputs: [

      "Policy Briefs",

      "Governance Frameworks",

      "Leadership Models",

    ],

    sdgs: [

      "SDG 4",

      "SDG 16",

    ],

  },

  {

    id: "future-learning",

    title: "Learning Sciences & Future Education",

    description:
      "Understanding learning through interdisciplinary research integrating cognitive science, psychology, neuroscience, learning analytics, and emerging educational futures.",

    icon: "brain",

    objectives: [

      "Advance learning sciences.",

      "Improve learning analytics.",

      "Prepare future-ready education.",

    ],

    researchAreas: [

      "Learning Sciences",

      "Educational Technology",

      "Mathematics Education",

      "Science Education",

      "Teacher Education",

    ],

    expectedOutputs: [

      "Learning Models",

      "Research Frameworks",

      "Future Education Reports",

    ],

    sdgs: [

      "SDG 4",

      "SDG 9",

    ],

  },

];
/* =====================================================================
   Flagship Research Programmes
===================================================================== */

export const flagshipProgrammes: T.ResearchProgramme[] = [

  {

    id: "future-learning",

    title: "Future of Learning Initiative",

    description:
      "A multidisciplinary programme exploring how emerging pedagogies, educational technologies, artificial intelligence, and learning sciences are transforming education across the lifespan.",

    theme: "Learning Sciences & Future Education",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "Learning Sciences",

      "Educational Technology",

      "Curriculum & Instruction",

      "Teacher Education",

    ],

    expectedOutputs: [

      "Research Reports",

      "Policy Briefs",

      "Innovation Frameworks",

      "Digital Learning Models",

    ],

  },

  {

    id: "teacher-excellence",

    title: "Teacher Excellence Programme",

    description:
      "Improving teacher preparation, instructional leadership, mentoring, continuous professional development, and educational leadership through interdisciplinary research.",

    theme: "Teacher Quality & Professional Development",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "Teacher Education",

      "Educational Leadership",

      "Educational Measurement & Evaluation",

    ],

    expectedOutputs: [

      "Teacher Standards",

      "Leadership Models",

      "Professional Development Frameworks",

    ],

  },

  {

    id: "stem-africa",

    title: "STEM Education for National Development",

    description:
      "Promoting excellence in mathematics, science, engineering, and technology education through innovative interdisciplinary research and evidence-informed practice.",

    theme: "STEM Education & Innovation",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "STEM Education",

      "Mathematics Education",

      "Science Education",

      "Educational Technology",

    ],

    expectedOutputs: [

      "STEM Curriculum",

      "Innovation Toolkits",

      "Teacher Guides",

      "Research Reports",

    ],

  },

  {

    id: "inclusive-learning",

    title: "Inclusive Learning for All",

    description:
      "Advancing equitable education through research on inclusion, accessibility, lifelong learning, language, literacy, and educational equity.",

    theme: "Inclusive Education & Lifelong Learning",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "Inclusive & Special Education",

      "Language & Literacy Education",

      "Lifelong Learning",

    ],

    expectedOutputs: [

      "Inclusive Education Frameworks",

      "Accessibility Standards",

      "Policy Recommendations",

    ],

  },

  {

    id: "human-capital",

    title: "Human Capital Development Observatory",

    description:
      "A national research programme examining education, skills, workforce readiness, entrepreneurship, and lifelong learning to strengthen Nigeria's human capital.",

    theme: "Human Capital & Workforce Development",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "Human Capital Development",

      "Workforce Development",

      "Technical & Vocational Education",

      "Higher Education",

    ],

    expectedOutputs: [

      "National Reports",

      "Policy Briefs",

      "Labour Market Studies",

    ],

  },

  {

    id: "education-policy",

    title: "Education Policy & Governance Initiative",

    description:
      "Generating evidence that strengthens educational governance, financing, institutional leadership, accountability, and public policy.",

    theme: "Education Policy, Governance & Leadership",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "Education Policy",

      "Educational Leadership",

      "Higher Education",

    ],

    expectedOutputs: [

      "Policy Reports",

      "Governance Frameworks",

      "Legislative Briefs",

    ],

  },

  {

    id: "curriculum-africa",

    title: "Curriculum Innovation for Africa",

    description:
      "Designing future-ready curricula that integrate interdisciplinary knowledge, digital literacy, entrepreneurship, sustainability, and global competencies.",

    theme: "Learning, Teaching & Curriculum Innovation",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "Curriculum & Instruction",

      "Educational Technology",

      "Teacher Education",

    ],

    expectedOutputs: [

      "Curriculum Models",

      "Implementation Guides",

      "Research Reports",

    ],

  },

  {

    id: "assessment-innovation",

    title: "Assessment & Learning Analytics Programme",

    description:
      "Advancing innovative educational assessment, psychometrics, learning analytics, educational data science, and evidence-informed evaluation systems.",

    theme: "Learning Sciences & Future Education",

    duration: "Long-term",

    status: "Planned",

    priority: "High",

    leadResearchAreas: [

      "Educational Measurement & Evaluation",

      "Learning Sciences",

      "Educational Technology",

    ],

    expectedOutputs: [

      "Assessment Frameworks",

      "Analytics Dashboards",

      "Evaluation Models",

    ],

  },

];
/* =====================================================================
   Research Methodologies
===================================================================== */

export const researchMethodologies: T.ResearchMethodology[] = [

  {

    id: "quantitative",

    title: "Quantitative Research",

    description:
      "Employing statistical, mathematical, and computational techniques to investigate educational phenomena, evaluate interventions, and generate generalizable evidence.",

    approaches: [

      "Survey Research",

      "Experimental Research",

      "Quasi-Experimental Designs",

      "Correlational Studies",

      "Longitudinal Studies",

      "Secondary Data Analysis",

    ],

    applications: [

      "Learning Outcomes",

      "Educational Assessment",

      "Policy Evaluation",

      "Programme Evaluation",

      "Institutional Performance",

    ],

    icon: "chart-column",

  },

  {

    id: "qualitative",

    title: "Qualitative Research",

    description:
      "Exploring educational experiences, cultures, leadership, teaching practices, and human development through rich contextual inquiry.",

    approaches: [

      "Case Study",

      "Phenomenology",

      "Ethnography",

      "Grounded Theory",

      "Narrative Inquiry",

      "Content Analysis",

    ],

    applications: [

      "Teacher Practice",

      "School Leadership",

      "Curriculum Studies",

      "Community Engagement",

    ],

    icon: "messages-square",

  },

  {

    id: "mixed-methods",

    title: "Mixed Methods Research",

    description:
      "Integrating quantitative and qualitative evidence to provide comprehensive understanding of complex educational and social challenges.",

    approaches: [

      "Convergent Design",

      "Explanatory Sequential",

      "Exploratory Sequential",

      "Embedded Design",

      "Multiphase Design",

    ],

    applications: [

      "Programme Evaluation",

      "Educational Innovation",

      "Policy Research",

      "Implementation Studies",

    ],

    icon: "combine",

  },

  {

    id: "design-based",

    title: "Design-Based Research",

    description:
      "Developing, testing, refining, and evaluating innovative educational interventions within authentic learning environments.",

    approaches: [

      "Iterative Design",

      "Prototype Development",

      "Learning Design",

      "Intervention Studies",

    ],

    applications: [

      "Educational Technology",

      "Curriculum Innovation",

      "Teacher Development",

    ],

    icon: "pen-tool",

  },

  {

    id: "participatory",

    title: "Participatory Action Research",

    description:
      "Working collaboratively with educators, communities, policymakers, and stakeholders to solve real-world educational challenges.",

    approaches: [

      "Action Research",

      "Community-Based Research",

      "Participatory Evaluation",

      "Collaborative Inquiry",

    ],

    applications: [

      "School Improvement",

      "Community Development",

      "Inclusive Education",

    ],

    icon: "users",

  },

  {

    id: "systematic-review",

    title: "Systematic Reviews & Evidence Synthesis",

    description:
      "Synthesizing existing research to establish evidence-based recommendations for educational policy and practice.",

    approaches: [

      "Systematic Review",

      "Meta-analysis",

      "Scoping Review",

      "Rapid Review",

    ],

    applications: [

      "Evidence-Based Policy",

      "Curriculum Reform",

      "Professional Practice",

    ],

    icon: "library",

  },

  {

    id: "data-science",

    title: "Data Science, Artificial Intelligence & Learning Analytics",

    description:
      "Applying advanced analytics, artificial intelligence, machine learning, and educational data mining to improve learning and institutional decision-making.",

    approaches: [

      "Machine Learning",

      "Learning Analytics",

      "Educational Data Mining",

      "Predictive Analytics",

      "Artificial Intelligence",

    ],

    applications: [

      "Student Success",

      "Institutional Analytics",

      "Adaptive Learning",

      "Educational Forecasting",

    ],

    icon: "brain-circuit",

  },

  {

    id: "policy-analysis",

    title: "Policy Analysis & Programme Evaluation",

    description:
      "Evaluating educational policies, programmes, reforms, and institutional initiatives to strengthen evidence-informed decision-making.",

    approaches: [

      "Impact Evaluation",

      "Cost-Benefit Analysis",

      "Policy Analysis",

      "Implementation Evaluation",

    ],

    applications: [

      "Government Policy",

      "Educational Reform",

      "Institutional Effectiveness",

    ],

    icon: "scale",

  },

  {

    id: "implementation",

    title: "Implementation & Translational Research",

    description:
      "Bridging research, policy, and practice by translating evidence into sustainable educational innovations and institutional improvement.",

    approaches: [

      "Implementation Science",

      "Knowledge Translation",

      "Practice-Based Research",

      "Continuous Improvement",

    ],

    applications: [

      "Policy Implementation",

      "Educational Innovation",

      "National Development",

    ],

    icon: "arrow-right-left",

  },

];
/* =====================================================================
   Strategic Research Priorities
===================================================================== */

export const researchPriorities: T.ResearchPriority[] = [

  {

    id: "improve-learning",

    title: "Improve Learning Outcomes",

    description:
      "Advance evidence-informed research that strengthens teaching quality, learner achievement, curriculum effectiveness, and educational assessment across all levels of education.",

    level: "Critical",

    horizon: "2026–2035",

    relatedThemes: [

      "Learning, Teaching & Curriculum Innovation",

      "Teacher Quality & Professional Development",

    ],

    relatedSDGs: ["SDG 4"],

  },

  {

    id: "teacher-workforce",

    title: "Strengthen the Teaching Profession",

    description:
      "Develop innovative approaches to teacher preparation, professional learning, instructional leadership, and continuous capacity development.",

    level: "Critical",

    horizon: "2026–2035",

    relatedThemes: [

      "Teacher Quality & Professional Development",

    ],

    relatedSDGs: [

      "SDG 4",

      "SDG 8",

    ],

  },

  {

    id: "digital-transformation",

    title: "Digital Transformation of Education",

    description:
      "Promote artificial intelligence, educational technology, digital learning ecosystems, and learning analytics that improve educational quality and accessibility.",

    level: "Critical",

    horizon: "2026–2035",

    relatedThemes: [

      "Educational Technology, AI & Digital Learning",

      "Learning Sciences & Future Education",

    ],

    relatedSDGs: [

      "SDG 4",

      "SDG 9",

    ],

  },

  {

    id: "stem-capacity",

    title: "Strengthen STEM Capacity",

    description:
      "Advance innovative research that improves mathematics, science, engineering, and technology education while preparing future innovators and problem-solvers.",

    level: "High",

    horizon: "2026–2035",

    relatedThemes: [

      "STEM Education & Innovation",

    ],

    relatedSDGs: [

      "SDG 4",

      "SDG 9",

    ],

  },

  {

    id: "inclusive-education",

    title: "Inclusive & Equitable Education",

    description:
      "Expand equitable access to quality education for learners of all backgrounds, abilities, and life stages through inclusive policies and practices.",

    level: "High",

    horizon: "2026–2035",

    relatedThemes: [

      "Inclusive Education & Lifelong Learning",

    ],

    relatedSDGs: [

      "SDG 4",

      "SDG 10",

    ],

  },

  {

    id: "human-capital",

    title: "Human Capital Development",

    description:
      "Generate evidence that strengthens workforce readiness, technical skills, entrepreneurship, lifelong learning, and national productivity.",

    level: "Critical",

    horizon: "2026–2035",

    relatedThemes: [

      "Human Capital & Workforce Development",

    ],

    relatedSDGs: [

      "SDG 4",

      "SDG 8",

    ],

  },

  {

    id: "policy-impact",

    title: "Evidence-Informed Education Policy",

    description:
      "Support governments and institutions with rigorous research that improves educational governance, financing, accountability, and policy implementation.",

    level: "Critical",

    horizon: "2026–2035",

    relatedThemes: [

      "Education Policy, Governance & Leadership",

    ],

    relatedSDGs: [

      "SDG 4",

      "SDG 16",

    ],

  },

  {

    id: "future-learning",

    title: "Future Learning Systems",

    description:
      "Advance interdisciplinary research exploring learning sciences, neuroscience, cognitive development, educational psychology, and future-ready education systems.",

    level: "High",

    horizon: "2026–2035",

    relatedThemes: [

      "Learning Sciences & Future Education",

    ],

    relatedSDGs: [

      "SDG 4",

      "SDG 9",

    ],

  },

];
/* =====================================================================
   Research Portfolio
===================================================================== */

export const researchPortfolio: T.ResearchPortfolio = {

  researchAreas,

  researchThemes,

  flagshipProgrammes,

  researchMethodologies,

  researchPriorities,

};

/* =====================================================================
   Research Domain
===================================================================== */

export const research: T.ClusterResearch = {

  badge: "Research",

  title: "Research Portfolio",

  description:
    "Cluster A advances interdisciplinary research through integrated programmes, strategic themes, innovative methodologies, and evidence-informed priorities that strengthen education, human capital, and national development.",

  portfolio: researchPortfolio,

  statistics: {

    researchAreas: researchAreas.length,

    researchThemes: researchThemes.length,

    flagshipProgrammes: flagshipProgrammes.length,

    methodologies: researchMethodologies.length,

    strategicPriorities: researchPriorities.length,

  },

};
/* =====================================================================
   Leadership
===================================================================== */

export const leadership: T.ClusterLeadership = {

  badge: "Leadership",

  title: "Cluster Leadership",

  description:
    "Cluster A is guided by an interdisciplinary leadership team responsible for strategic direction, research excellence, partnerships, capacity building, and institutional impact.",

  executive: [

    {

      id: "cluster-director",

      name: "Vacant",

      position: "Cluster Director",

      category: "Executive Leadership",

      status: "Vacant",

      biography:
        "Provides strategic leadership for Cluster A, oversees research programmes, partnerships, governance, and institutional development.",

      responsibilities: [

        "Provide strategic leadership.",

        "Coordinate interdisciplinary research.",

        "Represent the cluster nationally and internationally.",

        "Strengthen partnerships and funding.",

        "Oversee research quality and impact.",

      ],

      expertise: [

        "Educational Research",

        "Research Leadership",

        "Human Capital Development",

      ],

      email: "clustera@nicrg.org",

    },

    {

      id: "deputy-director",

      name: "Vacant",

      position: "Deputy Cluster Director",

      category: "Executive Leadership",

      status: "Vacant",

      biography:
        "Supports the Cluster Director in coordinating programmes, operations, collaboration, and institutional initiatives.",

      responsibilities: [

        "Coordinate research activities.",

        "Support institutional partnerships.",

        "Monitor programme implementation.",

        "Oversee operational planning.",

      ],

      expertise: [

        "Programme Management",

        "Research Administration",

      ],

      email: "clustera@nicrg.org",

    },

  ],

  themeLeads: [

    {

      id: "theme-learning",

      theme: "Learning, Teaching & Curriculum Innovation",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

    {

      id: "theme-teacher",

      theme: "Teacher Quality & Professional Development",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

    {

      id: "theme-digital",

      theme: "Educational Technology, AI & Digital Learning",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

    {

      id: "theme-stem",

      theme: "STEM Education & Innovation",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

    {

      id: "theme-inclusive",

      theme: "Inclusive Education & Lifelong Learning",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

    {

      id: "theme-human-capital",

      theme: "Human Capital & Workforce Development",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

    {

      id: "theme-policy",

      theme: "Education Policy, Governance & Leadership",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

    {

      id: "theme-future",

      theme: "Learning Sciences & Future Education",

      lead: "Vacant",

      position: "Theme Lead",

      status: "Vacant",

    },

  ],

  statistics: {

    executivePositions: 2,

    themeLeadershipPositions: 8,

    totalLeadershipPositions: 10,

    filledPositions: 0,

    vacantPositions: 10,

  },

};
/* =====================================================================
   Governance Structure
===================================================================== */

export const governanceStructure: T.ClusterGovernanceStructure = {

  badge: "Governance",

  title: "Governance Structure",

  description:
    "Cluster A operates through a transparent governance framework that promotes research excellence, accountability, interdisciplinary collaboration, ethical conduct, and evidence-informed decision-making.",

  committees: [

    {

      id: "executive-committee",

      name: "Executive Committee",

      purpose:
        "Provides strategic leadership, approves annual priorities, oversees performance, and monitors implementation of the Cluster's strategic plan.",

      chair: "Cluster Director",

      members: [

        "Deputy Cluster Director",

        "Theme Leads",

        "NICRG Executive Representative",

      ],

      meetingFrequency: "Quarterly",

      responsibilities: [

        "Approve annual work plans",

        "Monitor strategic implementation",

        "Approve major collaborations",

        "Review annual performance",

      ],

    },

    {

      id: "scientific-advisory-board",

      name: "Scientific Advisory Board",

      purpose:
        "Provides independent scientific guidance, evaluates research quality, and advises on emerging research opportunities.",

      chair: "Independent Senior Scholar",

      members: [

        "National Experts",

        "International Scholars",

        "Industry Representatives",

      ],

      meetingFrequency: "Biannually",

      responsibilities: [

        "Review research quality",

        "Recommend strategic research directions",

        "Strengthen international visibility",

        "Support research excellence",

      ],

    },

    {

      id: "ethics-quality",

      name: "Research Ethics & Quality Committee",

      purpose:
        "Promotes ethical research conduct, research integrity, reproducibility, and quality assurance across all Cluster activities.",

      chair: "Research Ethics Coordinator",

      members: [

        "Ethics Specialists",

        "Methodology Experts",

        "Legal Representative",

      ],

      meetingFrequency: "Monthly",

      responsibilities: [

        "Review ethical compliance",

        "Monitor research quality",

        "Support responsible research",

        "Review data governance",

      ],

    },

    {

      id: "partnerships",

      name: "Partnerships & External Engagement Committee",

      purpose:
        "Develops strategic collaborations with universities, government agencies, industry, development partners, and international organizations.",

      chair: "Deputy Cluster Director",

      members: [

        "Theme Leads",

        "Partnership Coordinator",

      ],

      meetingFrequency: "Quarterly",

      responsibilities: [

        "Develop collaborations",

        "Coordinate stakeholder engagement",

        "Identify funding opportunities",

        "Support international partnerships",

      ],

    },

    {

      id: "capacity-building",

      name: "Capacity Building & Training Committee",

      purpose:
        "Strengthens researcher development, mentorship, training programmes, and professional learning across the Cluster.",

      chair: "Training Coordinator",

      members: [

        "Theme Leads",

        "Senior Fellows",

      ],

      meetingFrequency: "Quarterly",

      responsibilities: [

        "Coordinate training",

        "Support early-career researchers",

        "Develop mentoring programmes",

        "Promote research capacity",

      ],

    },

  ],

  principles: [

    "Academic Excellence",

    "Research Integrity",

    "Transparency",

    "Accountability",

    "Interdisciplinary Collaboration",

    "Equity, Diversity & Inclusion",

    "Innovation",

    "Evidence-Informed Decision Making",

  ],

  decisionMaking: {

    model: "Consensus-driven with majority voting where required",

    quorum: "Simple majority of committee members",

    conflictResolution:
      "Conflicts are resolved through mediation by the Executive Committee with final oversight from NICRG Executive Leadership.",

  },

};
/* =====================================================================
   Research Fellows & Associates
===================================================================== */

export const researchCommunity: T.ClusterResearchCommunity = {

  badge: "Research Community",

  title: "Research Fellows & Associates",

  description:
    "Cluster A brings together scholars, researchers, practitioners, policymakers, and industry experts through a structured research community that promotes collaboration, innovation, mentorship, and interdisciplinary excellence.",

  categories: [

    {

      id: "senior-fellows",

      title: "Senior Research Fellows",

      description:
        "Distinguished scholars providing intellectual leadership, mentoring researchers, leading flagship programmes, and strengthening international collaborations.",

      eligibility: [

        "Established research record",

        "Recognized national or international expertise",

        "Demonstrated research leadership",

      ],

      responsibilities: [

        "Lead interdisciplinary research",

        "Mentor early-career researchers",

        "Support grant development",

        "Represent NICRG internationally",

      ],

      status: "Open",

    },

    {

      id: "research-fellows",

      title: "Research Fellows",

      description:
        "Researchers actively contributing to thematic research, publications, collaborative projects, and institutional development.",

      eligibility: [

        "Relevant postgraduate qualification",

        "Demonstrated research experience",

      ],

      responsibilities: [

        "Conduct research",

        "Publish scholarly work",

        "Support collaborative projects",

      ],

      status: "Open",

    },

    {

      id: "associate-fellows",

      title: "Associate Research Fellows",

      description:
        "Professionals and academics collaborating with Cluster A while maintaining appointments at other institutions.",

      eligibility: [

        "Relevant professional experience",

        "Evidence of scholarly contribution",

      ],

      responsibilities: [

        "Collaborate on research",

        "Participate in seminars",

        "Support knowledge exchange",

      ],

      status: "Open",

    },

    {

      id: "visiting-scholars",

      title: "Visiting Scholars",

      description:
        "National and international scholars hosted for collaborative research, teaching, mentorship, and capacity-building initiatives.",

      eligibility: [

        "Institutional affiliation",

        "Research collaboration proposal",

      ],

      responsibilities: [

        "Deliver seminars",

        "Collaborate on publications",

        "Strengthen international partnerships",

      ],

      status: "Open",

    },

    {

      id: "doctoral-researchers",

      title: "Doctoral Researchers",

      description:
        "Doctoral candidates contributing to Cluster A research programmes while receiving mentorship and professional development.",

      eligibility: [

        "Active doctoral enrolment",

        "Research aligned with Cluster A",

      ],

      responsibilities: [

        "Conduct supervised research",

        "Participate in seminars",

        "Contribute to publications",

      ],

      status: "Open",

    },

    {

      id: "graduate-associates",

      title: "Graduate Research Associates",

      description:
        "Master's students and early-career researchers supporting research projects, data collection, analysis, and dissemination.",

      eligibility: [

        "Graduate enrolment",

        "Interest in interdisciplinary research",

      ],

      responsibilities: [

        "Research assistance",

        "Data analysis",

        "Knowledge dissemination",

      ],

      status: "Open",

    },

    {

      id: "policy-industry",

      title: "Policy & Industry Associates",

      description:
        "Professionals from government, NGOs, development organizations, and industry contributing practice-based expertise to Cluster A.",

      eligibility: [

        "Relevant professional expertise",

        "Commitment to collaborative research",

      ],

      responsibilities: [

        "Policy engagement",

        "Industry collaboration",

        "Knowledge translation",

      ],

      status: "Open",

    },

  ],

  membershipBenefits: [

    "Interdisciplinary research collaboration",

    "Access to research seminars",

    "Grant collaboration opportunities",

    "Professional mentoring",

    "Publication support",

    "Research networking",

    "International collaboration",

    "Capacity development",

  ],

  statistics: {

    seniorFellows: 0,

    researchFellows: 0,

    associateFellows: 0,

    visitingScholars: 0,

    doctoralResearchers: 0,

    graduateAssociates: 0,

    policyIndustryAssociates: 0,

    totalMembers: 0,

  },

};
/* =====================================================================
   Governance Policies
===================================================================== */

export const governancePolicies: T.ClusterGovernancePolicies = {

  badge: "Governance Policies",

  title: "Institutional Governance Framework",

  description:
    "Cluster A operates under a comprehensive governance framework that promotes research excellence, ethical conduct, transparency, accountability, responsible innovation, and sustainable institutional development.",

  policies: [

    {

      id: "research-integrity",

      title: "Research Integrity Policy",

      category: "Research",

      summary:
        "All research activities shall uphold honesty, transparency, accuracy, accountability, and professional responsibility throughout the research lifecycle.",

      principles: [

        "Honesty",

        "Transparency",

        "Reproducibility",

        "Responsible Conduct",

      ],

      status: "Active",

    },

    {

      id: "research-ethics",

      title: "Research Ethics Policy",

      category: "Ethics",

      summary:
        "Research involving human participants, communities, organizations, or sensitive information shall comply with internationally recognized ethical standards and institutional review requirements.",

      principles: [

        "Respect",

        "Beneficence",

        "Justice",

        "Confidentiality",

      ],

      status: "Active",

    },

    {

      id: "open-science",

      title: "Open Science & Knowledge Sharing Policy",

      category: "Knowledge",

      summary:
        "NICRG promotes responsible open science, encouraging knowledge sharing, open access publishing where appropriate, research transparency, and public engagement.",

      principles: [

        "Open Access",

        "Collaboration",

        "Knowledge Exchange",

      ],

      status: "Active",

    },

    {

      id: "data-governance",

      title: "Research Data Governance Policy",

      category: "Data",

      summary:
        "Research data shall be collected, stored, managed, protected, and shared according to institutional standards and applicable legal requirements.",

      principles: [

        "Data Security",

        "Privacy",

        "Responsible Sharing",

        "Long-term Preservation",

      ],

      status: "Active",

    },

    {

      id: "responsible-ai",

      title: "Responsible Artificial Intelligence Policy",

      category: "Innovation",

      summary:
        "Artificial intelligence shall be developed and applied responsibly, ensuring transparency, fairness, accountability, human oversight, and societal benefit.",

      principles: [

        "Human Oversight",

        "Fairness",

        "Explainability",

        "Accountability",

      ],

      status: "Active",

    },

    {

      id: "conflict-interest",

      title: "Conflict of Interest Policy",

      category: "Governance",

      summary:
        "Researchers and collaborators shall disclose any financial, professional, or personal interests that could influence research independence or integrity.",

      principles: [

        "Disclosure",

        "Independence",

        "Transparency",

      ],

      status: "Active",

    },

    {

      id: "intellectual-property",

      title: "Intellectual Property & Commercialization Policy",

      category: "Innovation",

      summary:
        "Research outputs shall be managed to encourage innovation, protect intellectual property, and maximize societal and economic impact.",

      principles: [

        "Innovation",

        "Commercialization",

        "Technology Transfer",

      ],

      status: "Active",

    },

    {

      id: "equity-diversity",

      title: "Equity, Diversity & Inclusion Policy",

      category: "People",

      summary:
        "Cluster A is committed to fostering an inclusive research environment that values diversity, equal opportunity, accessibility, and mutual respect.",

      principles: [

        "Equity",

        "Diversity",

        "Inclusion",

        "Accessibility",

      ],

      status: "Active",

    },

  ],

  compliance: {

    annualPolicyReview: true,

    ethicsApprovalRequired: true,

    conflictDisclosureRequired: true,

    dataManagementPlanRequired: true,

    openScienceEncouraged: true,

    aiGovernanceRequired: true,

  },

};
/* =====================================================================
   Governance Metrics
===================================================================== */

export const governanceMetrics: T.ClusterGovernanceMetrics = {

  badge: "Governance Performance",

  title: "Governance Metrics & Institutional Intelligence",

  description:
    "Key governance indicators used to monitor leadership capacity, committee effectiveness, institutional compliance, research community growth, and strategic performance.",

  overview: {

    leadershipPositions: 10,

    filledLeadershipPositions: 0,

    vacantLeadershipPositions: 10,

    governanceCommittees: 5,

    activePolicies: 8,

    governancePrinciples: 8,

  },

  researchCommunity: {

    seniorResearchFellows: 0,

    researchFellows: 0,

    associateResearchFellows: 0,

    visitingScholars: 0,

    doctoralResearchers: 0,

    graduateResearchAssociates: 0,

    policyIndustryAssociates: 0,

    totalMembers: 0,

  },

  governancePerformance: {

    committeeMeetingsHeld: 0,

    annualPolicyReviewsCompleted: 0,

    ethicsReviewsCompleted: 0,

    partnershipReviewsCompleted: 0,

    strategicDecisionsImplemented: 0,

    governanceReportsPublished: 0,

  },

  compliance: {

    ethicsComplianceRate: 100,

    conflictOfInterestCompliance: 100,

    dataGovernanceCompliance: 100,

    researchIntegrityCompliance: 100,

    policyAcknowledgementRate: 100,

  },

  maturityAssessment: {

    governanceFramework: "Established",

    policyFramework: "Established",

    leadershipCapacity: "Developing",

    researchCommunity: "Emerging",

    institutionalPartnerships: "Developing",

    operationalReadiness: "High",

  },

  dashboardCards: [

    {

      id: "leadership",

      title: "Leadership Positions",

      value: 10,

      subtitle: "Executive & Theme Leadership",

      trend: "neutral",

    },

    {

      id: "committees",

      title: "Governance Committees",

      value: 5,

      subtitle: "Active Institutional Committees",

      trend: "stable",

    },

    {

      id: "policies",

      title: "Institutional Policies",

      value: 8,

      subtitle: "Approved Governance Policies",

      trend: "stable",

    },

    {

      id: "community",

      title: "Research Community",

      value: 0,

      subtitle: "Registered Fellows & Associates",

      trend: "upcoming",

    },

  ],

};
/* =====================================================================
   Governance Domain
===================================================================== */

export const governance: T.ClusterGovernance = {

  badge: "Governance",

  title: "Governance & Leadership",

  description:
    "Cluster A is governed through a transparent institutional framework that promotes strategic leadership, research excellence, ethical conduct, interdisciplinary collaboration, accountability, and sustainable organizational development.",

  leadership,

  structure: governanceStructure,

  researchCommunity,

  policies: governancePolicies,

  metrics: governanceMetrics,

  statistics: {

    leadershipPositions:
      governanceMetrics.overview.leadershipPositions,

    governanceCommittees:
      governanceMetrics.overview.governanceCommittees,

    institutionalPolicies:
      governanceMetrics.overview.activePolicies,

    researchCommunityMembers:
      governanceMetrics.researchCommunity.totalMembers,

  },

};
/* =====================================================================
   Flagship Projects
===================================================================== */

export const flagshipProjects: T.ClusterProject[] = [

  {

    id: "future-basic-education",

    title: "Future of Basic Education in Nigeria",

    category: "Flagship",

    status: "Planned",

    priority: "Critical",

    duration: "2027–2032",

    description:
      "A national interdisciplinary research initiative investigating innovative strategies for improving teaching quality, curriculum implementation, learner achievement, and educational equity in basic education.",

    objectives: [

      "Improve learning outcomes.",

      "Strengthen evidence-informed curriculum reform.",

      "Support national education policy.",

      "Develop scalable instructional innovations.",

    ],

    researchThemes: [

      "Learning, Teaching & Curriculum Innovation",

      "Teacher Quality & Professional Development",

    ],

    expectedOutputs: [

      "National Research Report",

      "Policy Briefs",

      "Curriculum Framework",

      "Teacher Toolkit",

    ],

    sdgs: [

      "SDG 4",

      "SDG 10",

    ],

  },

  {

    id: "human-capital-observatory",

    title: "National Human Capital Observatory",

    category: "Flagship",

    status: "Planned",

    priority: "Critical",

    duration: "2027–2035",

    description:
      "Longitudinal research monitoring education, workforce development, employability, lifelong learning, and human capital trends across Nigeria.",

    objectives: [

      "Generate national evidence.",

      "Support workforce planning.",

      "Inform public policy.",

    ],

    researchThemes: [

      "Human Capital & Workforce Development",

    ],

    expectedOutputs: [

      "Annual Human Capital Report",

      "National Dashboard",

      "Policy Recommendations",

    ],

    sdgs: [

      "SDG 4",

      "SDG 8",

    ],

  },

  {

    id: "digital-learning-africa",

    title: "Digital Learning Africa Initiative",

    category: "Flagship",

    status: "Planned",

    priority: "High",

    duration: "2027–2031",

    description:
      "Research exploring artificial intelligence, educational technology, digital learning environments, and learning analytics for African education systems.",

    objectives: [

      "Advance AI-enabled learning.",

      "Promote digital inclusion.",

      "Strengthen technology integration.",

    ],

    researchThemes: [

      "Educational Technology, AI & Digital Learning",

    ],

    expectedOutputs: [

      "Digital Learning Framework",

      "Technology Guidelines",

      "Research Publications",

    ],

    sdgs: [

      "SDG 4",

      "SDG 9",

    ],

  },

  {

    id: "stem-innovation",

    title: "STEM Innovation for Sustainable Development",

    category: "Flagship",

    status: "Planned",

    priority: "High",

    duration: "2027–2032",

    description:
      "Interdisciplinary research supporting STEM education, innovation ecosystems, scientific literacy, and future workforce development.",

    objectives: [

      "Improve STEM participation.",

      "Promote innovation.",

      "Strengthen scientific capacity.",

    ],

    researchThemes: [

      "STEM Education & Innovation",

    ],

    expectedOutputs: [

      "Innovation Framework",

      "Teacher Resources",

      "Research Reports",

    ],

    sdgs: [

      "SDG 4",

      "SDG 8",

      "SDG 9",

    ],

  },

  {

    id: "inclusive-learning",

    title: "Inclusive Learning for Every Child",

    category: "Flagship",

    status: "Planned",

    priority: "High",

    duration: "2027–2033",

    description:
      "Advancing inclusive education, accessibility, equity, literacy, and lifelong learning through collaborative interdisciplinary research.",

    objectives: [

      "Improve inclusive education.",

      "Reduce educational inequality.",

      "Strengthen accessibility.",

    ],

    researchThemes: [

      "Inclusive Education & Lifelong Learning",

    ],

    expectedOutputs: [

      "Inclusive Education Framework",

      "Accessibility Toolkit",

      "Policy Guidance",

    ],

    sdgs: [

      "SDG 4",

      "SDG 10",

    ],

  },

];
/* =====================================================================
   Active Research Projects
===================================================================== */

export const activeProjects: T.ClusterProject[] = [

  {

    id: "teacher-professional-learning",

    title: "Teacher Professional Learning Communities",

    category: "Research Project",

    status: "Planned",

    priority: "High",

    duration: "24 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Investigating how collaborative professional learning communities improve instructional practice, teacher effectiveness, and learner achievement.",

    researchThemes: [

      "Teacher Quality & Professional Development",

    ],

    deliverables: [

      "Research Report",

      "Professional Development Toolkit",

      "Journal Publications",

    ],

  },

  {

    id: "numeracy-development",

    title: "Early Mathematics & Numeracy Development",

    category: "Research Project",

    status: "Planned",

    priority: "High",

    duration: "36 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Examining children's mathematical thinking, reasoning, instructional practices, and curriculum innovations that strengthen foundational numeracy.",

    researchThemes: [

      "Learning, Teaching & Curriculum Innovation",

      "STEM Education & Innovation",

    ],

    deliverables: [

      "Curriculum Resources",

      "Teacher Guides",

      "Research Articles",

    ],

  },

  {

    id: "digital-teaching",

    title: "Artificial Intelligence in Teaching & Learning",

    category: "Research Project",

    status: "Planned",

    priority: "High",

    duration: "30 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Exploring responsible applications of artificial intelligence to improve teaching quality, assessment, feedback, and learner engagement.",

    researchThemes: [

      "Educational Technology, AI & Digital Learning",

    ],

    deliverables: [

      "AI Framework",

      "Policy Brief",

      "Research Publications",

    ],

  },

  {

    id: "education-policy",

    title: "Education Policy Impact Evaluation",

    category: "Research Project",

    status: "Planned",

    priority: "Medium",

    duration: "18 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Evaluating educational reforms and policies to identify effective implementation strategies and evidence-informed recommendations.",

    researchThemes: [

      "Education Policy, Governance & Leadership",

    ],

    deliverables: [

      "Evaluation Report",

      "Policy Recommendations",

      "Conference Presentations",

    ],

  },

  {

    id: "inclusive-classrooms",

    title: "Inclusive Classrooms Research Initiative",

    category: "Research Project",

    status: "Planned",

    priority: "High",

    duration: "24 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Investigating strategies that improve equitable participation, accessibility, and learning outcomes for diverse learners.",

    researchThemes: [

      "Inclusive Education & Lifelong Learning",

    ],

    deliverables: [

      "Inclusive Education Toolkit",

      "Training Manual",

      "Research Articles",

    ],

  },

  {

    id: "graduate-employability",

    title: "Graduate Employability & Workforce Readiness",

    category: "Research Project",

    status: "Planned",

    priority: "Medium",

    duration: "24 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Studying graduate employability, workforce competencies, entrepreneurship, and lifelong learning pathways.",

    researchThemes: [

      "Human Capital & Workforce Development",

    ],

    deliverables: [

      "Labour Market Report",

      "Policy Brief",

      "Research Publications",

    ],

  },

];
/* =====================================================================
   Proposed Research Projects
===================================================================== */

export const proposedProjects: T.ClusterProject[] = [

  {

    id: "future-schools",

    title: "Future Schools Nigeria Initiative",

    category: "Proposed",

    status: "Concept Development",

    priority: "High",

    duration: "36 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "A national initiative exploring future-ready schools through digital transformation, innovative pedagogy, artificial intelligence, and learner-centered educational ecosystems.",

    researchThemes: [

      "Educational Technology, AI & Digital Learning",

      "Learning Sciences & Future Education",

    ],

    potentialPartners: [

      "Federal Ministry of Education",

      "Universities",

      "International Development Partners",

    ],

    expectedFundingSources: [

      "Government Grants",

      "International Development Agencies",

      "Research Foundations",

    ],

    expectedDeliverables: [

      "Future Schools Framework",

      "National Policy Report",

      "Pilot School Model",

    ],

  },

  {

    id: "national-learning-observatory",

    title: "National Learning Observatory",

    category: "Proposed",

    status: "Proposal Development",

    priority: "Critical",

    duration: "5 Years",

    principalInvestigator: "To Be Appointed",

    description:
      "Establishing a national research observatory that continuously monitors learning outcomes, educational quality, equity, and institutional performance across Nigeria.",

    researchThemes: [

      "Education Policy, Governance & Leadership",

      "Learning Sciences & Future Education",

    ],

    potentialPartners: [

      "Federal Government",

      "State Ministries of Education",

      "Development Partners",

    ],

    expectedFundingSources: [

      "National Research Grants",

      "International Organizations",

    ],

    expectedDeliverables: [

      "Annual Learning Report",

      "Education Dashboard",

      "Open Data Platform",

    ],

  },

  {

    id: "teacher-ai-lab",

    title: "AI for Teacher Development Laboratory",

    category: "Proposed",

    status: "Concept Development",

    priority: "High",

    duration: "30 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Developing and evaluating artificial intelligence solutions that support teacher professional development, instructional coaching, lesson planning, and classroom assessment.",

    researchThemes: [

      "Teacher Quality & Professional Development",

      "Educational Technology, AI & Digital Learning",

    ],

    potentialPartners: [

      "Technology Companies",

      "Teacher Education Institutions",

    ],

    expectedFundingSources: [

      "Innovation Grants",

      "Private Foundations",

    ],

    expectedDeliverables: [

      "AI Teaching Platform",

      "Teacher AI Toolkit",

      "Research Publications",

    ],

  },

  {

    id: "inclusive-africa",

    title: "Inclusive Education Across Africa",

    category: "Proposed",

    status: "Proposal Development",

    priority: "Medium",

    duration: "48 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "A collaborative multi-country research programme examining inclusive education policies, accessibility, and learner success across African education systems.",

    researchThemes: [

      "Inclusive Education & Lifelong Learning",

    ],

    potentialPartners: [

      "African Universities",

      "Regional Research Networks",

      "International NGOs",

    ],

    expectedFundingSources: [

      "International Research Consortia",

      "Development Agencies",

    ],

    expectedDeliverables: [

      "Comparative Research Reports",

      "Policy Framework",

      "Regional Conferences",

    ],

  },

  {

    id: "skills2035",

    title: "Skills for 2035",

    category: "Proposed",

    status: "Concept Development",

    priority: "High",

    duration: "36 Months",

    principalInvestigator: "To Be Appointed",

    description:
      "Investigating future workforce skills, lifelong learning pathways, entrepreneurship, and human capital development required for emerging economies.",

    researchThemes: [

      "Human Capital & Workforce Development",

    ],

    potentialPartners: [

      "Industry Associations",

      "Government Agencies",

      "Universities",

    ],

    expectedFundingSources: [

      "Economic Development Grants",

      "Private Sector Partnerships",

    ],

    expectedDeliverables: [

      "Future Skills Framework",

      "National Skills Report",

      "Policy Recommendations",

    ],

  },

];
/* =====================================================================
   Innovation Pipeline
===================================================================== */

export const innovationPipeline: T.ClusterInnovationPipeline = {

  badge: "Innovation Pipeline",

  title: "Research & Innovation Lifecycle",

  description:
    "Cluster A manages innovation through a structured pipeline that transforms research ideas into funded projects, evidence-informed policies, scalable educational innovations, and societal impact.",

  stages: [

    {

      id: "idea-generation",

      order: 1,

      title: "Research Idea Generation",

      description:
        "Identification of emerging educational challenges, research opportunities, and innovative concepts through stakeholder engagement and environmental scanning.",

      objectives: [

        "Identify priority challenges",

        "Generate innovative concepts",

        "Engage researchers and stakeholders",

      ],

      status: "Continuous",

      icon: "lightbulb",

    },

    {

      id: "concept-validation",

      order: 2,

      title: "Concept Validation",

      description:
        "Assessing feasibility, relevance, novelty, and alignment with Cluster A's strategic priorities before proposal development.",

      objectives: [

        "Validate research significance",

        "Assess feasibility",

        "Identify collaborators",

      ],

      status: "Continuous",

      icon: "clipboard-check",

    },

    {

      id: "proposal-development",

      order: 3,

      title: "Proposal Development",

      description:
        "Preparing competitive research proposals, partnership agreements, budgets, implementation plans, and funding applications.",

      objectives: [

        "Develop grant proposals",

        "Strengthen partnerships",

        "Secure institutional approval",

      ],

      status: "Continuous",

      icon: "file-text",

    },

    {

      id: "funding",

      order: 4,

      title: "Funding & Resource Mobilization",

      description:
        "Obtaining financial support through research grants, philanthropic organizations, government agencies, industry partnerships, and international funding programmes.",

      objectives: [

        "Secure funding",

        "Diversify funding sources",

        "Establish partnerships",

      ],

      status: "Continuous",

      icon: "wallet",

    },

    {

      id: "implementation",

      order: 5,

      title: "Research Implementation",

      description:
        "Executing funded research using rigorous methodologies, effective project management, ethical practices, and collaborative interdisciplinary teams.",

      objectives: [

        "Deliver research activities",

        "Maintain quality assurance",

        "Monitor project performance",

      ],

      status: "Continuous",

      icon: "flask-conical",

    },

    {

      id: "pilot-testing",

      order: 6,

      title: "Pilot Testing & Validation",

      description:
        "Testing innovations, educational interventions, technologies, and policy solutions within authentic educational environments before wider adoption.",

      objectives: [

        "Evaluate effectiveness",

        "Collect implementation evidence",

        "Improve intervention design",

      ],

      status: "Continuous",

      icon: "test-tube",

    },

    {

      id: "knowledge-translation",

      order: 7,

      title: "Knowledge Translation",

      description:
        "Transforming research findings into practical guidance, policy recommendations, educational resources, and decision-support tools.",

      objectives: [

        "Produce policy briefs",

        "Develop implementation guides",

        "Support practitioner adoption",

      ],

      status: "Continuous",

      icon: "book-open",

    },

    {

      id: "impact-scale",

      order: 8,

      title: "Impact, Scale-Up & Sustainability",

      description:
        "Scaling successful innovations through partnerships, institutional adoption, policy integration, and continuous evaluation of long-term outcomes.",

      objectives: [

        "Expand implementation",

        "Strengthen sustainability",

        "Measure societal impact",

      ],

      status: "Continuous",

      icon: "rocket",

    },

  ],

  metrics: {

    ideasGenerated: 0,

    conceptsValidated: 0,

    proposalsDeveloped: 0,

    grantsSubmitted: 0,

    grantsAwarded: 0,

    activeInnovations: 0,

    pilotProjects: 0,

    scaledInnovations: 0,

  },

};
/* =====================================================================
   Research Infrastructure
===================================================================== */

export const researchInfrastructure: T.ClusterResearchInfrastructure = {

  badge: "Research Infrastructure",

  title: "Research Infrastructure & Capacity",

  description:
    "Cluster A maintains a comprehensive research ecosystem that supports interdisciplinary scholarship through physical facilities, digital platforms, research technologies, collaborative environments, and knowledge management systems.",

  categories: [

    {

      id: "research-labs",

      title: "Research Laboratories",

      description:
        "Specialized laboratories supporting educational research, learning sciences, curriculum innovation, and interdisciplinary experimentation.",

      resources: [

        "Learning Sciences Laboratory",

        "Educational Technology Laboratory",

        "STEM Education Laboratory",

        "Teaching Innovation Studio",

      ],

      status: "Planned",

      icon: "flask-conical",

    },

    {

      id: "digital-platforms",

      title: "Digital Research Platforms",

      description:
        "Cloud-based platforms supporting collaborative research, virtual meetings, project management, and interdisciplinary communication.",

      resources: [

        "Research Management Platform",

        "Virtual Collaboration Hub",

        "Project Management Workspace",

        "Research Dashboard",

      ],

      status: "Planned",

      icon: "monitor",

    },

    {

      id: "data-repositories",

      title: "Research Data Repositories",

      description:
        "Secure repositories for research datasets, documentation, metadata, instruments, and reproducible research outputs.",

      resources: [

        "Educational Datasets",

        "Survey Repository",

        "Open Research Data",

        "Metadata Catalogue",

      ],

      status: "Planned",

      icon: "database",

    },

    {

      id: "software-tools",

      title: "Research Software & AI Tools",

      description:
        "Software ecosystem supporting quantitative, qualitative, mixed methods, GIS, artificial intelligence, and learning analytics research.",

      resources: [

        "Statistical Analysis Software",

        "Qualitative Analysis Software",

        "Machine Learning Platforms",

        "Learning Analytics Tools",

        "GIS Applications",

      ],

      status: "Planned",

      icon: "cpu",

    },

    {

      id: "knowledge-management",

      title: "Knowledge Management System",

      description:
        "Institutional systems supporting research documentation, publications, institutional memory, policy resources, and organizational learning.",

      resources: [

        "Institutional Repository",

        "Policy Library",

        "Publication Archive",

        "Research Knowledge Base",

      ],

      status: "Planned",

      icon: "library",

    },

    {

      id: "collaboration-spaces",

      title: "Collaboration & Innovation Spaces",

      description:
        "Dedicated environments for interdisciplinary teamwork, seminars, innovation workshops, research meetings, and stakeholder engagement.",

      resources: [

        "Innovation Hub",

        "Research Seminar Rooms",

        "Collaboration Workspace",

        "Hybrid Conference Facilities",

      ],

      status: "Planned",

      icon: "users",

    },

    {

      id: "field-research",

      title: "Field Research Infrastructure",

      description:
        "Infrastructure supporting school-based studies, community engagement, field data collection, and nationwide research implementation.",

      resources: [

        "Mobile Research Kits",

        "Digital Data Collection",

        "Field Coordination Network",

        "Community Research Centres",

      ],

      status: "Planned",

      icon: "map",

    },

    {

      id: "research-support",

      title: "Research Support Services",

      description:
        "Professional services that strengthen proposal development, grant management, ethics review, statistics, editing, and research dissemination.",

      resources: [

        "Grant Development Support",

        "Statistical Consulting",

        "Research Ethics Support",

        "Scientific Editing",

        "Publication Support",

      ],

      status: "Planned",

      icon: "briefcase",

    },

  ],

  capacityIndicators: {

    laboratoryFacilities: 4,

    digitalPlatforms: 4,

    dataRepositories: 4,

    softwareSystems: 5,

    collaborationSpaces: 4,

    researchSupportServices: 5,

  },

};
/* =====================================================================
   Funding Opportunities
===================================================================== */

export const fundingPortfolio: T.ClusterFundingPortfolio = {

  badge: "Funding Opportunities",

  title: "Research Funding Portfolio",

  description:
    "Cluster A actively pursues diverse funding opportunities through government agencies, international organizations, philanthropic foundations, industry partnerships, and institutional research programmes to sustain high-impact interdisciplinary research.",

  categories: [

    {

      id: "government-grants",

      title: "Government Research Grants",

      description:
        "Competitive funding opportunities provided by federal, state, and public-sector agencies supporting education, research, innovation, and human capital development.",

      examples: [

        "Federal Ministry of Education",

        "Tertiary Education Trust Fund (TETFund)",

        "National Research Fund",

        "State Government Research Initiatives",

      ],

      priority: "High",

      status: "Ongoing",

    },

    {

      id: "international-grants",

      title: "International Research Grants",

      description:
        "Funding from international organizations supporting collaborative research, education reform, innovation, and sustainable development.",

      examples: [

        "World Bank",

        "UNESCO",

        "UNICEF",

        "European Union",

        "African Development Bank",

      ],

      priority: "Critical",

      status: "Ongoing",

    },

    {

      id: "foundations",

      title: "Philanthropic Foundations",

      description:
        "Research and innovation funding provided by charitable foundations supporting education, technology, leadership, and community development.",

      examples: [

        "Bill & Melinda Gates Foundation",

        "Mastercard Foundation",

        "Carnegie Corporation",

        "Ford Foundation",

      ],

      priority: "High",

      status: "Ongoing",

    },

    {

      id: "industry",

      title: "Industry & Corporate Partnerships",

      description:
        "Collaborative funding with private-sector organizations focused on innovation, workforce development, educational technology, and research commercialization.",

      examples: [

        "Technology Companies",

        "Education Publishers",

        "Corporate Foundations",

        "Industry Associations",

      ],

      priority: "High",

      status: "Ongoing",

    },

    {

      id: "multilateral",

      title: "Multilateral Development Organizations",

      description:
        "Large-scale development funding supporting policy reform, education systems strengthening, capacity development, and sustainable growth.",

      examples: [

        "United Nations Agencies",

        "Commonwealth Secretariat",

        "African Union",

        "Development Banks",

      ],

      priority: "Critical",

      status: "Ongoing",

    },

    {

      id: "seed-grants",

      title: "Internal Seed Grants",

      description:
        "Institutional funding that supports pilot studies, innovative ideas, proof-of-concept research, and early-stage interdisciplinary collaborations.",

      examples: [

        "Pilot Research Grants",

        "Innovation Seed Fund",

        "Early Career Research Awards",

      ],

      priority: "Medium",

      status: "Planned",

    },

    {

      id: "fellowships",

      title: "Fellowships & Research Scholarships",

      description:
        "Funding opportunities that strengthen researcher development, doctoral training, postdoctoral research, visiting scholars, and professional mobility.",

      examples: [

        "Doctoral Fellowships",

        "Postdoctoral Fellowships",

        "Visiting Scholar Awards",

        "Research Mobility Grants",

      ],

      priority: "High",

      status: "Ongoing",

    },

    {

      id: "capacity-building",

      title: "Capacity Building Grants",

      description:
        "Funding dedicated to researcher training, institutional strengthening, professional development, and knowledge exchange initiatives.",

      examples: [

        "Research Training Grants",

        "Institutional Capacity Grants",

        "Professional Development Awards",

      ],

      priority: "High",

      status: "Ongoing",

    },

  ],

  fundingStrategy: {

    objectives: [

      "Diversify research funding sources.",

      "Increase international grant competitiveness.",

      "Strengthen collaborative funding partnerships.",

      "Support early-career researchers.",

      "Promote sustainable research financing.",

    ],

    priorities: [

      "Large interdisciplinary grants",

      "International collaborative funding",

      "Innovation funding",

      "Education research funding",

      "Capacity development",

    ],

  },

  metrics: {

    activeFundingCategories: 8,

    grantApplicationsSubmitted: 0,

    grantsAwarded: 0,

    collaborativeFundingPartners: 0,

    totalFundingSecured: 0,

    fundingSuccessRate: 0,

  },

};
/* =====================================================================
   Project Performance Metrics
===================================================================== */

export const projectMetrics: T.ClusterProjectMetrics = {

  badge: "Project Performance",

  title: "Projects & Innovation Performance",

  description:
    "Key performance indicators used to monitor the planning, execution, funding, innovation, and impact of Cluster A's research portfolio.",

  portfolio: {

    flagshipProjects: flagshipProjects.length,

    activeProjects: activeProjects.length,

    proposedProjects: proposedProjects.length,

    totalProjects:
      flagshipProjects.length +
      activeProjects.length +
      proposedProjects.length,

  },

  implementation: {

    plannedProjects:
      flagshipProjects.filter(
        project => project.status === "Planned"
      ).length +
      activeProjects.filter(
        project => project.status === "Planned"
      ).length,

    activeProjects: 0,

    completedProjects: 0,

    suspendedProjects: 0,

    cancelledProjects: 0,

  },

  funding: {

    fundingCategories:
      fundingPortfolio.categories.length,

    grantApplicationsSubmitted: 0,

    grantsAwarded: 0,

    fundingSuccessRate: 0,

    collaborativeFunders: 0,

    totalFundingSecured: 0,

  },

  outputs: {

    journalPublications: 0,

    conferencePresentations: 0,

    policyBriefs: 0,

    technicalReports: 0,

    educationalResources: 0,

    innovationProducts: 0,

  },

  partnerships: {

    institutionalPartners: 0,

    internationalPartners: 0,

    governmentPartners: 0,

    industryPartners: 0,

    communityPartners: 0,

  },

  capacityBuilding: {

    researchersSupported: 0,

    doctoralResearchers: 0,

    graduateResearchers: 0,

    professionalTrainingEvents: 0,

    mentorshipProgrammes: 0,

  },

  impact: {

    policyInfluenceScore: 0,

    societalImpactScore: 0,

    innovationReadinessIndex: 0,

    knowledgeTranslationIndex: 0,

    sustainabilityScore: 0,

  },

  dashboardCards: [

    {

      id: "projects",

      title: "Research Portfolio",

      value:
        flagshipProjects.length +
        activeProjects.length +
        proposedProjects.length,

      subtitle: "Total Projects",

      trend: "stable",

    },

    {

      id: "flagship",

      title: "Flagship Projects",

      value: flagshipProjects.length,

      subtitle: "Strategic Initiatives",

      trend: "stable",

    },

    {

      id: "funding",

      title: "Funding Portfolio",

      value:
        fundingPortfolio.categories.length,

      subtitle: "Funding Categories",

      trend: "up",

    },

    {

      id: "innovation",

      title: "Innovation Pipeline",

      value:
        innovationPipeline.stages.length,

      subtitle: "Innovation Stages",

      trend: "stable",

    },

  ],

};
/* =====================================================================
   Projects & Innovation Domain
===================================================================== */

export const projectsAndInnovation: T.ClusterProjectsAndInnovation = {

  badge: "Projects & Innovation",

  title: "Projects, Innovation & Research Delivery",

  description:
    "Cluster A advances educational transformation through a diverse portfolio of flagship initiatives, interdisciplinary research projects, innovation programmes, research infrastructure, strategic funding, and performance-driven project management.",

  flagshipProjects,

  activeProjects,

  proposedProjects,

  innovationPipeline,

  researchInfrastructure,

  fundingPortfolio,

  metrics: projectMetrics,

  statistics: {

    flagshipProjects: flagshipProjects.length,

    activeProjects: activeProjects.length,

    proposedProjects: proposedProjects.length,

    totalProjects:
      flagshipProjects.length +
      activeProjects.length +
      proposedProjects.length,

    innovationStages:
      innovationPipeline.stages.length,

    infrastructureCategories:
      researchInfrastructure.categories.length,

    fundingCategories:
      fundingPortfolio.categories.length,

  },

  strategicObjectives: [

    "Deliver high-impact interdisciplinary research.",

    "Develop innovative educational solutions.",

    "Strengthen national and international collaborations.",

    "Increase competitive research funding.",

    "Translate research into policy and practice.",

    "Build sustainable research capacity.",

  ],

  expectedOutcomes: [

    "Evidence-informed policy development.",

    "Improved educational systems.",

    "Enhanced human capital development.",

    "Innovative teaching and learning solutions.",

    "International research visibility.",

    "Sustainable societal impact.",

  ],

};
/* =====================================================================
   Journal Publications
===================================================================== */

export const journalPublications: T.ClusterJournalPublications = {

  badge: "Journal Publications",

  title: "Peer-Reviewed Journal Publications",

  description:
    "Cluster A disseminates high-quality interdisciplinary research through peer-reviewed journals, contributing evidence that informs educational practice, policy development, innovation, and sustainable human capital development.",

  publications: [

    {

      id: "journal-template-001",

      title: "Future Publication Title",

      authors: [

        "Lead Author",

        "Co-author",

      ],

      year: 2027,

      journal: "Target Journal",

      volume: "",

      issue: "",

      pages: "",

      doi: "",

      url: "",

      abstract:
        "Publication details will be added after acceptance and publication.",

      keywords: [

        "Education",

        "Research",

        "Human Capital",

      ],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      sdgs: [

        "SDG 4",

      ],

      publicationType: "Peer Reviewed Journal",

      indexing: [

        "Scopus",

        "Web of Science",

      ],

      openAccess: false,

      status: "Planned",

    },

  ],

  publicationPolicy: {

    peerReviewRequired: true,

    openScienceSupported: true,

    dataAvailabilityEncouraged: true,

    internationalCollaborationEncouraged: true,

    preferredIndexing: [

      "Scopus",

      "Web of Science",

      "DOAJ",

    ],

  },

  metrics: {

    totalPublications: 0,

    peerReviewed: 0,

    openAccess: 0,

    scopusIndexed: 0,

    webOfScienceIndexed: 0,

    citations: 0,

    hIndexContribution: 0,

  },

};
/* =====================================================================
   Books & Monographs
===================================================================== */

export const books: T.ClusterBooks = {

  badge: "Books & Monographs",

  title: "Scholarly Books",

  description:
    "Cluster A contributes to knowledge creation through scholarly books, research monographs, edited volumes, and educational publications that advance research, policy, and professional practice.",

  books: [

    {

      id: "book-template-001",

      title: "Future Book Title",

      subtitle: "Optional Subtitle",

      authors: [

        "Lead Author",

      ],

      editors: [],

      publisher: "Publisher Name",

      publicationYear: 2027,

      edition: "1st Edition",

      isbn: "",

      doi: "",

      url: "",

      abstract:
        "Book information will be updated upon publication.",

      keywords: [

        "Education",

        "Human Capital",

        "Research",

      ],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      sdgs: [

        "SDG 4",

      ],

      bookType: "Research Monograph",

      language: "English",

      pages: 0,

      openAccess: false,

      status: "Planned",

    },

  ],

  publicationPolicy: {

    scholarlyPeerReview: true,

    internationalPublishersPreferred: true,

    isbnRequired: true,

    digitalEditionEncouraged: true,

    openAccessSupported: true,

  },

  metrics: {

    totalBooks: 0,

    authoredBooks: 0,

    editedBooks: 0,

    openAccessBooks: 0,

    internationalPublishers: 0,

    totalDownloads: 0,

    citations: 0,

  },

};
/* =====================================================================
   Book Chapters
===================================================================== */

export const bookChapters: T.ClusterBookChapters = {

  badge: "Book Chapters",

  title: "Scholarly Book Chapters",

  description:
    "Cluster A contributes to edited books, academic handbooks, encyclopedias, and international reference works through high-quality scholarly chapters that advance research, policy, and professional practice.",

  chapters: [

    {

      id: "chapter-template-001",

      title: "Future Book Chapter Title",

      bookTitle: "Future Edited Book",

      authors: [

        "Lead Author",

      ],

      editors: [

        "Editor Name",

      ],

      publisher: "Publisher Name",

      publicationYear: 2027,

      chapterNumber: "",

      pages: "",

      isbn: "",

      doi: "",

      url: "",

      abstract:
        "Chapter information will be updated upon publication.",

      keywords: [

        "Education",

        "Research",

        "Innovation",

      ],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      sdgs: [

        "SDG 4",

      ],

      chapterType: "Peer-Reviewed Book Chapter",

      language: "English",

      openAccess: false,

      status: "Planned",

    },

  ],

  publicationPolicy: {

    peerReviewedPreferred: true,

    internationalPublishersPreferred: true,

    isbnRequired: true,

    citationStandardsRequired: true,

    digitalAvailabilityEncouraged: true,

  },

  metrics: {

    totalChapters: 0,

    peerReviewedChapters: 0,

    editedVolumes: 0,

    internationalPublishers: 0,

    openAccessChapters: 0,

    citations: 0,

    downloads: 0,

  },

};
/* =====================================================================
   Conference Proceedings
===================================================================== */

export const conferenceProceedings: T.ClusterConferenceProceedings = {

  badge: "Conference Proceedings",

  title: "Conference Proceedings & Scholarly Presentations",

  description:
    "Cluster A disseminates research through international and national conferences, symposia, workshops, and scholarly meetings, promoting knowledge exchange, interdisciplinary collaboration, and research visibility.",

  proceedings: [

    {

      id: "conference-template-001",

      title: "Future Conference Paper Title",

      authors: [

        "Lead Author",

      ],

      conference: "Conference Name",

      organizer: "Conference Organizer",

      location: "Conference Location",

      country: "Country",

      presentationDate: "2027-01-01",

      publicationYear: 2027,

      proceedingsTitle: "Conference Proceedings",

      publisher: "Publisher",

      isbn: "",

      doi: "",

      url: "",

      abstract:
        "Conference paper details will be updated following acceptance and publication.",

      keywords: [

        "Education",

        "Innovation",

        "Research",

      ],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      sdgs: [

        "SDG 4",

      ],

      presentationType: "Peer-Reviewed Conference Paper",

      indexing: [

        "Scopus",

      ],

      status: "Planned",

    },

  ],

  presentationCategories: [

    {

      id: "conference-paper",

      title: "Peer-Reviewed Conference Papers",

      description:
        "Full research papers published in official conference proceedings.",

    },

    {

      id: "keynote",

      title: "Keynote Addresses",

      description:
        "Invited keynote lectures delivered at national and international conferences.",

    },

    {

      id: "symposium",

      title: "Symposium Presentations",

      description:
        "Invited presentations within organized academic symposia.",

    },

    {

      id: "poster",

      title: "Poster Presentations",

      description:
        "Research posters presented during academic conferences and research exhibitions.",

    },

    {

      id: "workshop",

      title: "Workshops & Professional Development",

      description:
        "Interactive workshops focused on research methods, innovation, policy, and professional practice.",

    },

  ],

  publicationPolicy: {

    peerReviewPreferred: true,

    internationalParticipationEncouraged: true,

    proceedingsPublicationSupported: true,

    interdisciplinaryCollaborationPromoted: true,

    openDisseminationEncouraged: true,

  },

  metrics: {

    totalPresentations: 0,

    conferencePapers: 0,

    keynoteAddresses: 0,

    symposiumPresentations: 0,

    posterPresentations: 0,

    workshopsDelivered: 0,

    internationalConferences: 0,

    nationalConferences: 0,

    proceedingsPublications: 0,

  },

};
/* =====================================================================
   Technical Reports
===================================================================== */

export const technicalReports: T.ClusterTechnicalReports = {

  badge: "Technical Reports",

  title: "Technical Reports & Research Reports",

  description:
    "Cluster A produces high-quality technical reports that communicate research findings, programme evaluations, implementation studies, and evidence-informed recommendations for governments, development partners, educational institutions, and professional organizations.",

  reports: [

    {

      id: "report-template-001",

      title: "Future Technical Report",

      reportNumber: "NICRG-TR-2027-001",

      authors: [

        "Lead Author",

      ],

      publicationYear: 2027,

      organization: "National Interdisciplinary Collaborative Research Group (NICRG)",

      reportType: "Research Report",

      status: "Planned",

      pages: 0,

      doi: "",

      isbn: "",

      url: "",

      executiveSummary:
        "This report will provide comprehensive evidence, analysis, findings, and recommendations following project completion.",

      keywords: [

        "Education",

        "Research",

        "Policy",

      ],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      sdgs: [

        "SDG 4",

      ],

      audience: [

        "Government",

        "Researchers",

        "Educational Institutions",

        "Development Partners",

      ],

      downloadable: false,

      openAccess: true,

    },

  ],

  reportCategories: [

    {

      id: "research-report",

      title: "Research Reports",

      description:
        "Comprehensive reports presenting research methodologies, findings, and recommendations.",

    },

    {

      id: "evaluation-report",

      title: "Programme Evaluation Reports",

      description:
        "Independent evaluations of educational programmes, interventions, and projects.",

    },

    {

      id: "implementation-report",

      title: "Implementation Reports",

      description:
        "Reports documenting implementation processes, lessons learned, challenges, and outcomes.",

    },

    {

      id: "baseline-study",

      title: "Baseline & Situational Analysis",

      description:
        "Evidence establishing baseline conditions before programme implementation.",

    },

    {

      id: "impact-assessment",

      title: "Impact Assessment Reports",

      description:
        "Reports measuring long-term programme outcomes and societal impact.",

    },

    {

      id: "consultancy-report",

      title: "Consultancy Reports",

      description:
        "Technical reports prepared for clients, partners, governments, and organizations.",

    },

  ],

  publicationPolicy: {

    qualityAssuranceRequired: true,

    peerReviewEncouraged: true,

    executiveSummaryRequired: true,

    institutionalApprovalRequired: true,

    openAccessPreferred: true,

  },

  metrics: {

    totalReports: 0,

    researchReports: 0,

    evaluationReports: 0,

    implementationReports: 0,

    impactAssessments: 0,

    consultancyReports: 0,

    downloads: 0,

    citations: 0,

  },

};
/* =====================================================================
   Policy Briefs
===================================================================== */

export const policyBriefs: T.ClusterPolicyBriefs = {

  badge: "Policy Briefs",

  title: "Evidence-Informed Policy Briefs",

  description:
    "Cluster A develops concise, evidence-informed policy briefs that translate research findings into practical recommendations for governments, educational institutions, development partners, civil society organizations, and industry stakeholders.",

  briefs: [

    {

      id: "policy-template-001",

      title: "Future Policy Brief",

      briefNumber: "NICRG-PB-2027-001",

      publicationYear: 2027,

      status: "Planned",

      authors: [

        "Lead Author",

      ],

      executiveSummary:
        "A concise summary of the research evidence, policy challenge, and recommended actions will be provided after publication.",

      policyIssue:
        "Educational quality and human capital development.",

      evidenceBase: [

        "Research findings",

        "Systematic literature review",

        "Programme evaluation",

      ],

      recommendations: [

        "Recommendation 1",

        "Recommendation 2",

        "Recommendation 3",

      ],

      targetAudience: [

        "Federal Government",

        "State Governments",

        "Educational Institutions",

        "Development Partners",

      ],

      relatedProjects: [

        "Future of Basic Education in Nigeria",

      ],

      relatedResearchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      relatedPublications: [],

      sdgs: [

        "SDG 4",

        "SDG 8",

      ],

      implementationStatus: "Proposed",

      downloadable: false,

      openAccess: true,

      doi: "",

      url: "",

    },

  ],

  policyCategories: [

    {

      id: "education-policy",

      title: "Education Policy",

      description:
        "Evidence supporting educational reform, curriculum improvement, teaching quality, and learner success.",

    },

    {

      id: "teacher-policy",

      title: "Teacher Development",

      description:
        "Recommendations for teacher education, professional learning, leadership, and workforce development.",

    },

    {

      id: "digital-policy",

      title: "Digital Learning & AI",

      description:
        "Evidence guiding responsible adoption of educational technology, artificial intelligence, and digital transformation.",

    },

    {

      id: "human-capital",

      title: "Human Capital Development",

      description:
        "Policy recommendations supporting workforce readiness, lifelong learning, and national productivity.",

    },

    {

      id: "inclusive-education",

      title: "Inclusive Education",

      description:
        "Policies promoting equitable access, accessibility, participation, and learning opportunities for all learners.",

    },

    {

      id: "research-policy",

      title: "Research & Innovation",

      description:
        "Recommendations that strengthen research systems, innovation ecosystems, and evidence-informed decision-making.",

    },

  ],

  publicationPolicy: {

    evidenceBased: true,

    peerReviewed: true,

    executiveSummaryRequired: true,

    actionableRecommendationsRequired: true,

    stakeholderValidationEncouraged: true,

    openAccessPreferred: true,

  },

  metrics: {

    totalPolicyBriefs: 0,

    educationPolicyBriefs: 0,

    governmentAdoptions: 0,

    institutionalAdoptions: 0,

    implementationPartnerships: 0,

    downloads: 0,

    citations: 0,

    policyInfluenceScore: 0,

  },

};
/* =====================================================================
   Working Papers
===================================================================== */

export const workingPapers: T.ClusterWorkingPapers = {

  badge: "Working Papers",

  title: "Working Paper Series",

  description:
    "Cluster A publishes working papers to disseminate emerging research findings, stimulate scholarly discussion, encourage collaboration, and accelerate knowledge sharing before formal peer-reviewed publication.",

  papers: [

    {

      id: "wp-template-001",

      paperNumber: "NICRG-WP-2027-001",

      title: "Future Working Paper",

      authors: [

        "Lead Author",

      ],

      publicationYear: 2027,

      version: "1.0",

      versionDate: "2027-01-01",

      status: "Draft",

      publicationStage: "Working Paper",

      abstract:
        "This working paper presents preliminary findings that will undergo further review, refinement, and possible journal submission.",

      keywords: [

        "Education",

        "Research",

        "Innovation",

      ],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      relatedProjects: [

        "Future of Basic Education in Nigeria",

      ],

      relatedDatasets: [],

      relatedPublications: [],

      sdgs: [

        "SDG 4",

      ],

      doi: "",

      url: "",

      citationRecommendation:
        "Author(s). (2027). Future Working Paper. NICRG Working Paper Series.",

      downloadable: false,

      openAccess: true,

    },

  ],

  publicationStages: [

    {

      id: "draft",

      title: "Draft",

      description:
        "Early-stage manuscript under internal development.",

    },

    {

      id: "internal-review",

      title: "Internal Review",

      description:
        "Under review within the research cluster.",

    },

    {

      id: "external-review",

      title: "External Review",

      description:
        "Shared with collaborators or invited reviewers for feedback.",

    },

    {

      id: "journal-submission",

      title: "Journal Submission",

      description:
        "Submitted to an academic journal for peer review.",

    },

    {

      id: "accepted",

      title: "Accepted",

      description:
        "Accepted for publication by a scholarly journal.",

    },

    {

      id: "published",

      title: "Published",

      description:
        "Final version published as a journal article, book chapter, or conference paper.",

    },

  ],

  publicationPolicy: {

    internalReviewRequired: true,

    versionControlRequired: true,

    citationGuidanceRequired: true,

    openAccessPreferred: true,

    journalSubmissionEncouraged: true,

    doiSupported: true,

  },

  metrics: {

    totalWorkingPapers: 0,

    drafts: 0,

    underReview: 0,

    journalSubmissions: 0,

    accepted: 0,

    published: 0,

    downloads: 0,

    citations: 0,

  },

};
/* =====================================================================
   White Papers
===================================================================== */

export const whitePapers: T.ClusterWhitePapers = {

  badge: "White Papers",

  title: "Strategic White Papers",

  description:
    "Cluster A publishes strategic white papers that provide comprehensive evidence, policy analysis, implementation frameworks, and long-term recommendations to support national development, institutional transformation, and evidence-informed decision-making.",

  papers: [

    {

      id: "whitepaper-template-001",

      paperNumber: "NICRG-WP-2027-001",

      title: "Future Strategic White Paper",

      authors: [

        "Lead Author",

      ],

      publicationYear: 2027,

      version: "1.0",

      publicationStatus: "Planned",

      executiveSummary:
        "A strategic overview of the issue, supporting evidence, implementation options, and long-term recommendations will be published here.",

      strategicIssue:
        "Transforming education and human capital development for sustainable national growth.",

      background:
        "Provides context, challenges, opportunities, and justification for the proposed strategic interventions.",

      evidenceBase: [

        "Institutional Research",

        "National Statistics",

        "International Evidence",

        "Systematic Reviews",

      ],

      strategicObjectives: [

        "Strengthen education systems.",

        "Improve human capital development.",

        "Support evidence-informed policy.",

      ],

      recommendations: [

        "Recommendation 1",

        "Recommendation 2",

        "Recommendation 3",

      ],

      implementationRoadmap: [

        "Short-term actions",

        "Medium-term priorities",

        "Long-term transformation",

      ],

      riskConsiderations: [

        "Funding sustainability",

        "Institutional capacity",

        "Policy alignment",

      ],

      stakeholders: [

        "Federal Government",

        "State Governments",

        "Universities",

        "Development Partners",

        "Private Sector",

      ],

      relatedProjects: [

        "Future of Basic Education in Nigeria",

      ],

      relatedPublications: [],

      relatedPolicyBriefs: [],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      sdgs: [

        "SDG 4",

        "SDG 8",

        "SDG 17",

      ],

      doi: "",

      url: "",

      downloadable: false,

      openAccess: true,

    },

  ],

  categories: [

    {

      id: "education",

      title: "Education Transformation",

      description:
        "Long-term strategies for improving education systems, teaching, curriculum, and learner outcomes.",

    },

    {

      id: "human-capital",

      title: "Human Capital Development",

      description:
        "Strategic recommendations supporting workforce development, lifelong learning, and national productivity.",

    },

    {

      id: "innovation",

      title: "Research & Innovation",

      description:
        "Evidence supporting innovation ecosystems, research capacity, and knowledge economies.",

    },

    {

      id: "digital",

      title: "Digital Transformation",

      description:
        "Strategic guidance for educational technology, artificial intelligence, and digital learning.",

    },

    {

      id: "governance",

      title: "Governance & Institutional Development",

      description:
        "Strengthening institutional leadership, governance, accountability, and organizational effectiveness.",

    },

  ],

  publicationPolicy: {

    evidenceBased: true,

    executiveReviewRequired: true,

    stakeholderConsultationEncouraged: true,

    implementationFrameworkRequired: true,

    periodicUpdatesSupported: true,

    openAccessPreferred: true,

  },

  metrics: {

    totalWhitePapers: 0,

    strategicWhitePapers: 0,

    governmentDownloads: 0,

    institutionalAdoptions: 0,

    implementationPartnerships: 0,

    citations: 0,

    policyInfluenceScore: 0,

  },

};
/* =====================================================================
   Educational Resources
===================================================================== */

export const educationalResources: T.ClusterEducationalResources = {

  badge: "Educational Resources",

  title: "Educational Resources & Learning Materials",

  description:
    "Cluster A develops evidence-informed educational resources that support teaching, learning, curriculum implementation, professional development, and knowledge dissemination across diverse educational settings.",

  resources: [

    {

      id: "resource-template-001",

      title: "Future Educational Resource",

      description:
        "Educational resource description will be added upon publication.",

      resourceType: "Teaching Guide",

      audience: [

        "Teachers",

        "School Leaders",

        "Researchers",

      ],

      publicationYear: 2027,

      status: "Planned",

      format: "PDF",

      language: "English",

      downloadable: false,

      openAccess: true,

      url: "",

      doi: "",

      keywords: [

        "Education",

        "Teaching",

        "Learning",

      ],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      relatedProjects: [

        "Future of Basic Education in Nigeria",

      ],

      relatedPublications: [],

      sdgs: [

        "SDG 4",

      ],

    },

  ],

  categories: [

    {

      id: "curriculum-frameworks",

      title: "Curriculum Frameworks",

      description:
        "Evidence-informed curriculum models, implementation frameworks, and curriculum design resources.",

    },

    {

      id: "teaching-guides",

      title: "Teaching Guides",

      description:
        "Practical instructional guides that support classroom teaching and effective pedagogy.",

    },

    {

      id: "lesson-plans",

      title: "Lesson Plans",

      description:
        "Ready-to-use lesson plans aligned with research-based instructional practices.",

    },

    {

      id: "assessment-tools",

      title: "Assessment Instruments",

      description:
        "Assessment frameworks, rubrics, diagnostic tools, and evaluation resources.",

    },

    {

      id: "professional-development",

      title: "Professional Development",

      description:
        "Training manuals, facilitator guides, workshop materials, and continuing professional learning resources.",

    },

    {

      id: "toolkits",

      title: "Implementation Toolkits",

      description:
        "Evidence-informed toolkits supporting programme implementation and institutional improvement.",

    },

    {

      id: "multimedia",

      title: "Multimedia Resources",

      description:
        "Videos, presentations, infographics, animations, and digital learning materials.",

    },

    {

      id: "oer",

      title: "Open Educational Resources",

      description:
        "Openly licensed educational resources supporting equitable access to quality learning materials.",

    },

  ],

  publicationPolicy: {

    evidenceBased: true,

    accessibilityRequired: true,

    openAccessPreferred: true,

    periodicUpdatesSupported: true,

    multilingualSupportEncouraged: true,

    qualityReviewRequired: true,

  },

  metrics: {

    totalResources: 0,

    curriculumFrameworks: 0,

    teachingGuides: 0,

    lessonPlans: 0,

    assessmentTools: 0,

    professionalDevelopmentResources: 0,

    implementationToolkits: 0,

    multimediaResources: 0,

    openEducationalResources: 0,

    downloads: 0,

  },

};
/* =====================================================================
   Practice Guides
===================================================================== */

export const practiceGuides: T.ClusterPracticeGuides = {

  badge: "Practice Guides",

  title: "Practice Guides & Implementation Manuals",

  description:
    "Cluster A develops evidence-informed practice guides that translate research into actionable strategies for educators, school leaders, policymakers, researchers, community organizations, and development partners.",

  guides: [

    {

      id: "guide-template-001",

      guideNumber: "NICRG-PG-2027-001",

      title: "Future Practice Guide",

      description:
        "This guide provides practical, step-by-step recommendations for implementing research-informed practices.",

      guideType: "Implementation Guide",

      publicationYear: 2027,

      version: "1.0",

      status: "Planned",

      audience: [

        "Teachers",

        "School Leaders",

        "Policy Makers",

      ],

      objectives: [

        "Improve implementation quality",

        "Promote evidence-informed practice",

        "Support continuous improvement",

      ],

      implementationSteps: [

        "Assess local context",

        "Develop implementation plan",

        "Provide stakeholder training",

        "Monitor progress",

        "Evaluate outcomes",

      ],

      successIndicators: [

        "Improved implementation fidelity",

        "Enhanced stakeholder engagement",

        "Measurable learning outcomes",

      ],

      relatedProjects: [

        "Future of Basic Education in Nigeria",

      ],

      relatedResources: [],

      relatedPublications: [],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      sdgs: [

        "SDG 4",

      ],

      downloadable: false,

      openAccess: true,

      doi: "",

      url: "",

    },

  ],

  categories: [

    {

      id: "classroom",

      title: "Classroom Practice Guides",

      description:
        "Guides supporting effective classroom instruction, learner engagement, and evidence-based pedagogy.",

    },

    {

      id: "school-improvement",

      title: "School Improvement Guides",

      description:
        "Resources supporting institutional improvement, quality assurance, and school transformation.",

    },

    {

      id: "curriculum",

      title: "Curriculum Implementation Guides",

      description:
        "Guides that support successful implementation of curriculum reforms and instructional programmes.",

    },

    {

      id: "teacher-coaching",

      title: "Teacher Coaching Guides",

      description:
        "Professional coaching resources that strengthen instructional practice and continuous teacher development.",

    },

    {

      id: "leadership",

      title: "Leadership Practice Guides",

      description:
        "Guidance for educational leaders on governance, strategic planning, organizational leadership, and change management.",

    },

    {

      id: "monitoring",

      title: "Monitoring & Evaluation Guides",

      description:
        "Frameworks and tools supporting programme monitoring, evaluation, and evidence-based decision-making.",

    },

    {

      id: "community",

      title: "Community Engagement Guides",

      description:
        "Guides supporting partnerships with parents, communities, civil society, and local stakeholders.",

    },

    {

      id: "best-practices",

      title: "Best Practice Handbooks",

      description:
        "Collections of proven practices, case studies, lessons learned, and implementation models.",

    },

  ],

  publicationPolicy: {

    evidenceBased: true,

    fieldValidated: true,

    practitionerReviewed: true,

    implementationFocused: true,

    periodicallyUpdated: true,

    openAccessPreferred: true,

  },

  metrics: {

    totalGuides: 0,

    classroomGuides: 0,

    schoolImprovementGuides: 0,

    curriculumGuides: 0,

    coachingGuides: 0,

    leadershipGuides: 0,

    monitoringGuides: 0,

    communityGuides: 0,

    bestPracticeHandbooks: 0,

    downloads: 0,

  },

};
/* =====================================================================
   Research Datasets
===================================================================== */

export const researchDatasets: T.ClusterResearchDatasets = {

  badge: "Research Datasets",

  title: "Research Datasets & Open Data",

  description:
    "Cluster A promotes responsible open science by publishing well-documented research datasets that support transparency, reproducibility, collaboration, and evidence-informed decision-making.",

  datasets: [

    {

      id: "dataset-template-001",

      datasetNumber: "NICRG-DS-2027-001",

      title: "Future Research Dataset",

      description:
        "Dataset description will be provided following project completion and data curation.",

      version: "1.0",

      publicationYear: 2027,

      status: "Planned",

      principalInvestigator: "Lead Researcher",

      contributors: [

        "Research Team",

      ],

      relatedProjects: [

        "Future of Basic Education in Nigeria",

      ],

      relatedPublications: [],

      researchThemes: [

        "Learning, Teaching & Curriculum Innovation",

      ],

      methodology:
        "Detailed methodology describing data collection procedures, sampling, instruments, processing, and validation.",

      dataCollectionPeriod: {

        start: "2026-01-01",

        end: "2026-12-31",

      },

      geographicCoverage: [

        "Nigeria",

      ],

      variables: [

        "Variable 1",

        "Variable 2",

        "Variable 3",

      ],

      sampleSize: 0,

      fileFormats: [

        "CSV",

        "XLSX",

        "JSON",

      ],

      metadataStandard: "Dublin Core",

      license: "CC BY 4.0",

      accessLevel: "Open",

      doi: "",

      citation:

        "Lead Author. (2027). Future Research Dataset (Version 1.0). National Interdisciplinary Collaborative Research Group.",

      url: "",

      downloadable: false,

      keywords: [

        "Education",

        "Research",

        "Open Science",

      ],

      sdgs: [

        "SDG 4",

      ],

    },

  ],

  accessLevels: [

    {

      id: "open",

      title: "Open Access",

      description:
        "Freely available datasets that can be downloaded and reused under the specified license.",

    },

    {

      id: "restricted",

      title: "Restricted Access",

      description:
        "Datasets requiring registration or approval because of ethical or legal considerations.",

    },

    {

      id: "controlled",

      title: "Controlled Access",

      description:
        "Sensitive datasets requiring formal agreements and ethics approval before access is granted.",

    },

  ],

  publicationPolicy: {

    fairPrinciples: true,

    metadataRequired: true,

    documentationRequired: true,

    ethicsComplianceRequired: true,

    doiSupported: true,

    openSciencePreferred: true,

  },

  metrics: {

    totalDatasets: 0,

    openDatasets: 0,

    restrictedDatasets: 0,

    controlledDatasets: 0,

    downloads: 0,

    citations: 0,

    reuses: 0,

    externalRequests: 0,

  },

};

